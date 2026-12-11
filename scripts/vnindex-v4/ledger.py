"""Private, append-only observation ledger. No network, no trading, no publication."""
import datetime as dt
import hashlib
import json
import math
import os
from pathlib import Path
import sqlite3
from urllib.parse import urlsplit

def canonical(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False)

def digest(obj):
    return hashlib.sha256(canonical(obj).encode()).hexdigest()

def day(value):
    if not isinstance(value, str) or dt.date.fromisoformat(value).isoformat() != value:
        raise ValueError("INVALID_SESSION")
    return value

def text(value):
    return isinstance(value, str) and bool(value.strip())

def number(value):
    return type(value) in (int, float) and math.isfinite(value)

def utc_now():
    return dt.datetime.now(dt.timezone.utc).isoformat()

SCHEMA = """
CREATE TABLE IF NOT EXISTS observations(
 session_date TEXT NOT NULL, metric_id TEXT NOT NULL, scope TEXT NOT NULL,
 basis TEXT NOT NULL, revision INTEGER NOT NULL CHECK(revision>0),
 payload TEXT NOT NULL, content_hash TEXT NOT NULL,
 recorded_at TEXT NOT NULL, reason TEXT NOT NULL, approval TEXT NOT NULL,
 PRIMARY KEY(session_date,metric_id,scope,basis,revision)
);
CREATE TRIGGER IF NOT EXISTS obs_no_update BEFORE UPDATE ON observations
 BEGIN SELECT RAISE(ABORT,'APPEND_ONLY'); END;
CREATE TRIGGER IF NOT EXISTS obs_no_delete BEFORE DELETE ON observations
 BEGIN SELECT RAISE(ABORT,'APPEND_ONLY'); END;
"""

def open_ledger(filename=":memory:", *, repo_root=None, storage_approved=False):
    if filename != ":memory:":
        if not storage_approved or os.environ.get("CI") or os.environ.get("GITHUB_ACTIONS"):
            raise ValueError("PRIVATE_STORAGE_NOT_APPROVED")
        p = Path(filename).expanduser().resolve()
        root = Path(repo_root or Path(__file__).resolve().parents[2]).resolve()
        if p == root or root in p.parents or any((q / ".git").exists() for q in p.parents):
            raise ValueError("REPOSITORY_STORAGE_FORBIDDEN")
        if not p.parent.is_dir():
            raise ValueError("PRIVATE_DIRECTORY_REQUIRED")
        # The caller must provision a genuinely private local directory.
        if os.name == "posix" and p.parent.stat().st_mode & 0o077:
            raise ValueError("PRIVATE_DIRECTORY_PERMISSIONS")
        if p.exists() and os.name == "posix" and p.stat().st_mode & 0o077:
            raise ValueError("PRIVATE_FILE_PERMISSIONS")
        if not p.exists():
            fd = os.open(p, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600)
            os.close(fd)
        filename = str(p)
    db = sqlite3.connect(filename, isolation_level=None, timeout=5)
    db.executescript(SCHEMA)
    return db

def validate(row):
    if not isinstance(row, dict):
        raise ValueError("OBSERVATION_OBJECT")
    day(row.get("session_date"))
    for key in ("metric_id", "scope", "basis", "unit", "origin"):
        if not text(row.get(key)):
            raise ValueError("OBSERVATION_METADATA")
    value = row.get("value")
    if value is not None and not number(value):
        raise ValueError("OBSERVATION_VALUE")
    if row.get("verification") not in ("UNVERIFIED", "CONFLICT", "ONE_SOURCE", "CROSSCHECKED"):
        raise ValueError("OBSERVATION_STATUS")
    # This initial ledger accepts observations, not promotion claims.
    if row["verification"] not in ("UNVERIFIED", "CONFLICT"):
        raise ValueError("PROMOTION_REQUIRES_INDEPENDENT_VERIFIER")
    if row.get("timing") not in ("FINAL", "PROVISIONAL", "UNKNOWN"):
        raise ValueError("OBSERVATION_TIMING")
    source = row.get("source")
    if not isinstance(source, dict) or not all(text(source.get(k)) for k in ("publisher","url","access","evidence","retrieved_at","scope","retention")):
        raise ValueError("SOURCE_METADATA")
    u = urlsplit(source["url"])
    if u.scheme != "https" or not u.hostname or u.username or u.password or u.fragment:
        raise ValueError("SOURCE_URL")
    if source["retention"] not in ("EPHEMERAL_ONLY","APPROVED_LOCAL"):
        raise ValueError("SOURCE_RETENTION")
    if source.get("session_date") != row["session_date"]:
        raise ValueError("SOURCE_DATE")
    if source["scope"] != row["scope"]:
        raise ValueError("SOURCE_SCOPE")
    if row["unit"] == "count" and value is not None and (type(value) is not int or value < 0):
        raise ValueError("COUNT_RANGE")
    return row

def append_batch(db, rows, *, correction_reason="", approval=""):
    if not rows:
        raise ValueError("EMPTY_BATCH")
    keys=set()
    result={"inserted":0,"unchanged":0,"revised":0}
    persistent = bool(db.execute("PRAGMA database_list").fetchone()[2])
    db.execute("BEGIN IMMEDIATE")
    try:
        for row in rows:
            validate(row)
            if persistent and row["source"]["retention"] != "APPROVED_LOCAL":
                raise ValueError("RETENTION_NOT_APPROVED")
            key=tuple(row[k] for k in ("session_date","metric_id","scope","basis"))
            if key in keys:
                raise ValueError("DUPLICATE_BATCH_KEY")
            keys.add(key)
            payload=canonical(row)
            # Retrieval time changes alone must not create an observation revision.
            stable=dict(row)
            stable["source"]={k:v for k,v in row["source"].items() if k!="retrieved_at"}
            checksum=digest(stable)
            prev=db.execute("SELECT revision,content_hash FROM observations WHERE session_date=? AND metric_id=? AND scope=? AND basis=? ORDER BY revision DESC LIMIT 1",key).fetchone()
            if prev and prev[1]==checksum:
                result["unchanged"]+=1
                continue
            if prev and not (text(correction_reason) and text(approval)):
                raise ValueError("CORRECTION_APPROVAL_REQUIRED")
            revision=prev[0]+1 if prev else 1
            db.execute("INSERT INTO observations VALUES (?,?,?,?,?,?,?,?,?,?)",(*key,revision,payload,checksum,utc_now(),correction_reason if prev else "initial observation",approval if prev else "initial import"))
            result["revised" if prev else "inserted"]+=1
        db.execute("COMMIT")
    except BaseException:
        db.execute("ROLLBACK")
        raise
    return result

def summary(db):
    count,sessions=db.execute("SELECT COUNT(*),COUNT(DISTINCT session_date) FROM observations").fetchone()
    latest=db.execute("SELECT MAX(session_date) FROM observations").fetchone()[0]
    return {"observation_revisions":count,"observed_sessions":sessions,"latest_observed_session":latest,
            "independently_verified_sessions":0}
