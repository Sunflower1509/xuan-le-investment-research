"""CI integration on real repo data. No persistent database, no secrets, no public data dump."""
import argparse
import json
import subprocess
from pathlib import Path
from ledger import open_ledger, append_batch, summary
from snapshot_adapter import read_snapshot

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--session",required=True)
    args=p.parse_args()
    root=Path(__file__).resolve().parents[2]
    commit=subprocess.check_output(["git","rev-parse","HEAD"],cwd=root,text=True).strip()
    rows,coverage=read_snapshot(root/"src/data/research-data.js",args.session,commit)
    db=open_ledger()
    try:
        first=append_batch(db,rows)
        second=append_batch(db,rows)
        if first["inserted"]!=len(rows) or second["unchanged"]!=len(rows):
            raise RuntimeError("IDEMPOTENCY_FAILURE")
        print(json.dumps({"session":args.session,"snapshot_commit":commit,"coverage_rows":coverage,
                          "first_import":first,"repeat_import":second,"ledger":summary(db),
                          "storage":"memory_only","direct_provider_verified":False,"publication":"disabled"}))
    finally:
        db.close()

if __name__=="__main__":
    main()
