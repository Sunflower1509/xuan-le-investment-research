# Daily market brief recovery — 03/12/2026
- Existing automated archive last entry 10/11; later dated imports were manual. Five scheduled research tasks were disabled; only one restored, avoiding duplicates.
- Existing site audit checks archive structure, not latest locked EOD parity. Separate watchdog reports failure if latest locked EOD has no matching dated entry or public JS marker.
- GitHub Pages run 46556466533 failed to find github-pages-1; subsequent run 47055224228 succeeded with post-deploy hashes. Do not relax artifact integrity or deploy protections.
- New watchdog read-only: 18:37 and 20:17 Vietnam weekdays; independent of price watchdog. The price watchdog retains responsibility for checking session freshness versus calendar.
- On BRIEF_MISSING: repair research task and verify source gate; do not fabricate a placeholder. On BRIEF_LIVE_MARKER_MISSING: check Pages runs and recover using existing deploy procedure; verify live hashes. Marker presence is not proof of editorial accuracy or browser rendering.
- Review task results and watchdog status. No changes to layout, price data, ledger, or existing workflow logic.
