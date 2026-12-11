# VNINDEX V4.0 integration pilot — 2026-12-11

Scope: separate review branch; no production migration, schedule, secret, layout, price, recommendation or published brief changes. The supplied policy is preserved as docs/prompt-vnindex-v4.md. Existing V3.3.1 remains authoritative in production.

Implemented: pure metadata contract, explicit scope and provenance checks, research mode classification, date/rollback states, historical formulas on supplied verified session calendar, read-only adapter to existing EOD and archive guards, branch-only CI. A metadata assertion is NOT independent verification of provider truth. The historical calculator requires an independently verified calendar and source series; caller must enforce field-specific scope/units, event verification, and provider rights. Synthetic fixtures are tests only, not market data.

Run: node --test tests/vnindex-v4.test.mjs
Run: node scripts/vnindex-v4/audit.mjs audit 2026-12-10

Not implemented: provider adapters and verified source ingestion, private versioned ledger, 250 real sessions, 20 real shadow sessions, full 32 acceptance cases, editorial generation/number parity, publish/dispatch authorization and live deployment. No new AI services or credentials requested. Review branch CI does not publish. Do not merge or enable automation until the remaining acceptance gates are satisfied. Existing production watchdog remains unchanged.

References: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow and https://docs.github.com/en/actions/reference/security/secure-use

## G4 follow-up pilot
Added an append-only SQLite observation ledger, repository snapshot adapter, synthetic tests and ephemeral real-snapshot probe. See docs/vnindex-v4-ledger-pilot.md. Private persistent deployment, live provider access, independent verification and verified historical backfill remain blocked pending permissions and evidence.
