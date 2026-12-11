"""Strict read-only import of the existing locked website snapshot.
The repository is evidence of what was published, NOT a fresh provider response.
Do not map a provider-specific breadth count to all HOSE stocks.
"""
import hashlib
import json
import re
from pathlib import Path
from ledger import day, number, utc_now

REPO="https://github.com/Sunflower1509/xuan-le-investment-research"

def parse_snapshot(raw, expected_date, commit):
    day(expected_date)
    if not isinstance(commit,str) or not re.fullmatch(r"[0-9a-f]{40}",commit):
        raise ValueError("COMMIT_REQUIRED")
    if len(raw)>25_000_000:
        raise ValueError("SNAPSHOT_SIZE")
    match=re.fullmatch(r"\s*window\.RESEARCH_DATA\s*=\s*(\{.*\})\s*;\s*",raw,re.S)
    if not match:
        raise ValueError("SNAPSHOT_FORMAT")
    def pairs(items):
        obj={}
        for k,v in items:
            if k in obj:
                raise ValueError("DUPLICATE_JSON_KEY")
            obj[k]=v
        return obj
    def reject_constant(value):
        raise ValueError("INVALID_JSON_NUMBER")
    obj=json.loads(match.group(1),object_pairs_hook=pairs,parse_constant=reject_constant)
    session=obj["marketSession"]
    if obj["meta"]["updated"]!=expected_date or session["date"]!=expected_date:
        raise ValueError("SNAPSHOT_DATE_MISMATCH")
    if not session["status"].startswith("Đã khóa EOD"):
        raise ValueError("SNAPSHOT_NOT_LOCKED")
    coverage=obj["coverage"]
    if not coverage or any(q.get("priceDate")!=expected_date for q in coverage) or len({q.get("ticker") for q in coverage})!=len(coverage):
        raise ValueError("SNAPSHOT_COVERAGE")
    indices=session["indices"]
    if len({q["code"] for q in indices})!=len(indices):
        raise ValueError("DUPLICATE_INDEX")
    index={q["code"]:q for q in indices}
    out=[]
    retrieved=utc_now()
    checksum=hashlib.sha256(raw.encode()).hexdigest()
    for code,metric in [("VN-INDEX","vnindex"),("VN30","vn30"),("HNX-INDEX","hnxindex")]:
        item=index[code]
        for field,suffix,unit,basis in [("close","close","point","close"),("change","change","point","close_change"),("changePct","change_pct","percent","close_change")]:
            value=item[field]
            if not number(value) or (field=="close" and value<=0):
                raise ValueError("INDEX_VALUE")
            out.append(make_row(expected_date,commit,checksum,retrieved,metric+"_"+suffix,code.replace("-",""),basis,unit,value,"marketSession.indices."+code+"."+field))
    for field in ("advance","decline","unchanged","floor"):
        value=session["breadth"][field]
        if type(value) is not int or value<0:
            raise ValueError("BREADTH_VALUE")
        out.append(make_row(expected_date,commit,checksum,retrieved,"vnd_breadth_"+field,"VNDIRECT_COUNTER_UNIVERSE_UNCONFIRMED","breadth","count",value,"marketSession.breadth."+field))
    return out,len(coverage)

def make_row(date,commit,checksum,retrieved,metric,scope,basis,unit,value,evidence):
    return {"session_date":date,"metric_id":metric,"scope":scope,"basis":basis,"unit":unit,
            "value":value,"origin":"repository_locked_eod","verification":"UNVERIFIED","timing":"UNKNOWN",
            "source":{"publisher":"Xuân Lê Investment Research (repository snapshot)","url":REPO+"/blob/"+commit+"/src/data/research-data.js",
                      "session_date":date,"retrieved_at":retrieved,"scope":scope,"access":"ARCHIVE",
                      "evidence":evidence,"snapshot_sha256":checksum,"retention":"EPHEMERAL_ONLY"}}

def read_snapshot(path,date,commit):
    with Path(path).open(encoding="utf-8",newline="") as f:
        return parse_snapshot(f.read(25_000_001),date,commit)
