# G4 pilot — private ledger and provider boundary (2026-12-11)

Implemented SQLite append-only observation revisions, atomic batches, idempotency, controlled corrections, strict JSON parsing of existing EOD snapshots, source/date/scope checks and an in-memory integration probe. The public repository contains code and synthetic tests only, never the private ledger. Persistence is denied by default, forbidden in CI and Git worktrees, requires an explicitly approved local directory and approved source retention; local permissions are not a substitute for full access control or encryption. No new service, credential or provider account was created.

Real input for the pilot: the already published repository snapshot of 2026-12-10. It is read as data, not executed. Nine index observations and four provider-specific breadth observations are imported into RAM; these are archive observations, NOT independently verified new market records. No stock portfolio or personal data imported. Do not promote archive data to CROSSCHECKED or map VNDIRECT breadth to the whole HOSE stock universe. No liquidity is inferred from index data. The SQLite layer currently rejects all promotion claims until an independent verifier is implemented.

## Source onboarding
- Existing VNDIRECT EOD: use the current repository contract; direct API access could not be confirmed in this research turn. Provider rights for additional historical retention must be checked separately. https://datafeed.vndirect.com.vn/term-full and https://www.vndirect.com.vn/dieu-khoan-va-dieu-kien-su-dung-vndirect-mcp/ relate to named services, not proof of a Finfo license.
- SSI FastConnect **Data**, not Trading: official documentation lists DailyIndex and DailyOhlc, source fields Totalmatchval and Totaldealval separately. Requires approved access; do not infer index turnover equals whole-exchange turnover or counts equal stock-only universe. https://guide.ssi.com.vn/ssi-products/fastconnect-data/api-specs
- HOSE/HNX/VSDC: obtain direct official daily and event evidence plus exact universe/units; no snippet-based verification.
- SQLite transaction reference: https://www.sqlite.org/lang_transaction.html

## Run
From repository root:
python3 -B -m unittest discover -s scripts/vnindex-v4 -p test_ledger.py
python3 -B scripts/vnindex-v4/ledger_probe.py --session 2026-12-10

CI logs counts only, never raw values, and uploads no ledger artifacts. The current probe imports one real snapshot into memory; it does not establish historical continuity or provider permissions. No verified historical session count is claimed. Next: approved private persistent store, documented data rights, provider field-level adapter and live response validation, independent cross-check, approved official session calendar, 250-session backfill, then shadow 20 real sessions. Do not merge to main before acceptance.
