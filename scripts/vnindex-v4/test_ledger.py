import copy
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
from ledger import open_ledger, append_batch, summary
from snapshot_adapter import parse_snapshot

DATE="2026-12-10"
SHA="a"*40

def fixture():
    return {"meta":{"updated":DATE},"marketSession":{"date":DATE,"status":"Đã khóa EOD",
      "indices":[{"code":c,"close":100,"change":1,"changePct":1} for c in ("VN-INDEX","VN30","HNX-INDEX")],
      "breadth":{"advance":1,"decline":2,"unchanged":3,"floor":0}},
      "coverage":[{"ticker":"TEST","priceDate":DATE}]}

def raw(obj=None):
    return "window.RESEARCH_DATA = "+json.dumps(obj or fixture())+";"

def obs():
    return parse_snapshot(raw(),DATE,SHA)[0]

class LedgerTests(unittest.TestCase):
    def setUp(self):
        self.db=open_ledger()
    def tearDown(self):
        self.db.close()
    def test_actual_contract_mapping(self):
        rows,count=parse_snapshot(raw(),DATE,SHA)
        self.assertEqual((len(rows),count),(13,1))
        self.assertTrue(all(r["verification"]=="UNVERIFIED" for r in rows))
        self.assertFalse(any(r["metric_id"].startswith("hose_") for r in rows))
    def test_idempotent(self):
        self.assertEqual(append_batch(self.db,obs())["inserted"],13)
        self.assertEqual(append_batch(self.db,obs())["unchanged"],13)
        self.assertEqual(summary(self.db)["observation_revisions"],13)
    def test_retrieved_timestamp_not_revision(self):
        rows=obs()
        append_batch(self.db,rows)
        rows[0]["source"]["retrieved_at"]="later"
        self.assertEqual(append_batch(self.db,rows)["unchanged"],13)
    def test_correction_requires_approval(self):
        rows=obs()
        append_batch(self.db,rows)
        rows[0]["value"]=101
        with self.assertRaisesRegex(ValueError,"CORRECTION_APPROVAL"):
            append_batch(self.db,rows)
        self.assertEqual(summary(self.db)["observation_revisions"],13)
        self.assertEqual(append_batch(self.db,rows,correction_reason="fixture correction",approval="fixture reviewer")["revised"],1)
        self.assertEqual(summary(self.db)["observation_revisions"],14)
    def test_batch_atomic_rollback(self):
        rows=obs()
        rows[-1]["value"]=-1
        with self.assertRaises(ValueError):
            append_batch(self.db,rows)
        self.assertEqual(summary(self.db)["observation_revisions"],0)
    def test_append_only(self):
        append_batch(self.db,obs())
        with self.assertRaisesRegex(Exception,"APPEND_ONLY"):
            self.db.execute("DELETE FROM observations")
        with self.assertRaisesRegex(Exception,"APPEND_ONLY"):
            self.db.execute("UPDATE observations SET reason='changed'")
    def test_duplicate_rejected(self):
        rows=obs()
        with self.assertRaisesRegex(ValueError,"DUPLICATE_BATCH"):
            append_batch(self.db,rows+[rows[0]])
    def test_promotion_blocked(self):
        rows=obs()
        rows[0]["verification"]="CROSSCHECKED"
        with self.assertRaisesRegex(ValueError,"PROMOTION"):
            append_batch(self.db,rows)
    def test_wrong_date(self):
        with self.assertRaisesRegex(ValueError,"DATE_MISMATCH"):
            parse_snapshot(raw(),"2026-12-09",SHA)
    def test_wrong_coverage_date(self):
        data=fixture()
        data["coverage"][0]["priceDate"]="2026-12-09"
        with self.assertRaisesRegex(ValueError,"COVERAGE"):
            parse_snapshot(raw(data),DATE,SHA)
    def test_js_not_executed(self):
        with self.assertRaisesRegex(ValueError,"FORMAT"):
            parse_snapshot(raw()+"alert(1);",DATE,SHA)
    def test_duplicate_json(self):
        with self.assertRaisesRegex(ValueError,"DUPLICATE_JSON"):
            parse_snapshot('window.RESEARCH_DATA = {"x":1,"x":2};',DATE,SHA)
    def test_source_scope_rejected(self):
        rows=obs()
        rows[0]["source"]["scope"]="HOSE_ALL"
        with self.assertRaisesRegex(ValueError,"SOURCE_SCOPE"):
            append_batch(self.db,rows)
    def test_persistent_storage_default_denied(self):
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaisesRegex(ValueError,"PRIVATE_STORAGE"):
                open_ledger(str(Path(d)/"ledger.db"))
    def test_repo_storage_denied(self):
        with patch.dict(os.environ,{"CI":"","GITHUB_ACTIONS":""}):
            with tempfile.TemporaryDirectory() as d:
                with self.assertRaisesRegex(ValueError,"REPOSITORY_STORAGE"):
                    open_ledger(str(Path(d)/"ledger.db"),repo_root=d,storage_approved=True)
    def test_persistent_retention_denied(self):
        with patch.dict(os.environ,{"CI":"","GITHUB_ACTIONS":""}):
            with tempfile.TemporaryDirectory() as d:
                db=open_ledger(str(Path(d)/"ledger.db"),repo_root=Path(d)/"unrelated",storage_approved=True)
                try:
                    with self.assertRaisesRegex(ValueError,"RETENTION_NOT_APPROVED"):
                        append_batch(db,obs())
                finally:
                    db.close()

if __name__=="__main__":
    unittest.main()
