# Daily market brief recovery — 03/12/2026
- Existing automated archive last entry 10/11; later dated imports were manual. Five scheduled research tasks were disabled; only one restored, avoiding duplicates.
- Existing site audit checks archive structure, not latest locked EOD parity. Separate watchdog reports failure if latest locked EOD has no matching dated entry or public JS marker.
- GitHub Pages run 46556466533 failed to find github-pages-1; subsequent run 47055224228 succeeded with post-deploy hashes. Do not relax artifact integrity or deploy protections.
- New watchdog read-only: 18:37 and 20:17 Vietnam weekdays; independent of price watchdog. The price watchdog retains responsibility for checking session freshness versus calendar.
- On BRIEF_MISSING: repair research task and verify source gate; do not fabricate a placeholder. On BRIEF_LIVE_MARKER_MISSING: check Pages runs and recover using existing deploy procedure; verify live hashes. Marker presence is not proof of editorial accuracy or browser rendering.
- Review task results and watchdog status. No changes to layout, price data, ledger, or existing workflow logic.

## Second audit — hardened freshness checks
- Compare against the last completed Vietnam trading date, not only the locked date. Calendar is the existing 2026 exchange closure list; unverified years fail explicitly and require an official calendar update before 2027.
- Detect archive gaps from 2026-12-01 recovery baseline, including historical holes even when latest exists. No claim of completeness before that baseline.
- Reuse verified EOD coverage/index/breadth health check, including secondary price source.
- Build expected JS independently using pinned production esbuild; check public EOD date, staged HTML fingerprint and exact SHA-256 of the actual referenced JS. This does not verify editorial quality or browser rendering; transient races may require a fresh run.
- Read-only watchdog; no production layout, data, deployment logic, or schedule changes. Do not republish unverified market information to satisfy freshness.

## Third audit — renderer contract and live interaction
- Add strict renderer-shape checks for each entry since 2026-12-01, including exact semantic text reconstruction for breadth, required metrics, playbook, backdrop, levels and sources. Existing archive before the recovery baseline is not retroactively judged by this schema.
- Restore missing breadth semantic-part metadata in the 01/12 and 02/12 entries; no editorial text, numerical values or layout changed.
- Read-only Chrome public-page smoke at desktop 1366 and mobile 390; verify selected latest date and headline, archive order, previous entry navigation and return, sources panel, semantic spans and runtime JS errors. Does not replace full cross-browser layout QA or source verification.

- Run 47060198141 passed all 22 unit tests but failed the live fingerprint gate while Pages run 47060084858 was still deploying. Pages later succeeded. Replace the short three-attempt retry with a bounded twelve-attempt check at ten-second intervals; log every mismatch, never mark a persistent mismatch successful. Two tests cover propagation and persistent failure. No production edits in this commit.

## Fourth audit — pre-publication safety
- Use the same archive loader in the production audit and the freshness watchdog. Reject unimported daily modules, duplicate imports and cross-module changes/removals of entries since 2026-12-01. Legacy historical overrides are intentionally retained.
- Run strict renderer-shape validation on present recent entries before publication; an absent current brief alone does not block verified EOD price updates. The scheduled watchdog continues to detect missing dates.
- Require safe HTTPS source URLs without embedded credentials or a site-relative reports PDF path. URL validity does not certify source accuracy or availability.
- Add eight regression cases; no layout, price or editorial content changes.

- Initial production test run 47061864968 detected a stale static assertion in ops-hygiene.test.mjs after extracting the loader. The assertion now checks the production hook and shared loader together, preserving and extending the original checks. No validation was disabled.
