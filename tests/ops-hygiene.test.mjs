import { isTradingDay, expectedTradingDate } from "../qa/market-brief-watchdog.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

test("production deployment workflows share one serialized concurrency group", () => {
  const pages = read(".github/workflows/pages.yml");
  const eod = read(".github/workflows/eod-daily.yml");
  for (const workflow of [pages, eod]) {
    assert.match(workflow, /concurrency:\s*[\s\S]*group:\s*pages-production/);
    assert.match(workflow, /queue:\s*max/);
    assert.match(workflow, /cancel-in-progress:\s*false/);
  }
});

test("Pages deployment ignores non-runtime maintenance-only paths", () => {
  const pages = read(".github/workflows/pages.yml");
  for (const ignored of [
    "docs/**",
    "tests/**",
    "qa/**",
    "workers/**",
    "README.md",
    "XSMB_SYSTEM_HANDOFF.md",
    ".gitattributes",
    ".gitignore"
  ]) {
    assert.ok(pages.includes(`- "${ignored}"`), `Missing paths-ignore entry: ${ignored}`);
  }
});

test("Pages persistence handles maintenance races without stale or rejected deploys", () => {
  const pages = read(".github/workflows/pages.yml");
  assert.match(pages, /id:\s*persist/);
  assert.match(pages, /git status --porcelain --untracked-files=all/);
  assert.match(pages, /maintenance_only=/);
  assert.match(pages, /git rebase origin\/main/);
  assert.match(pages, /non-fast-forward/);
  assert.match(pages, /stale=true/);
  assert.match(pages, /id:\s*freshness/);
  assert.match(pages, /fresh=false/);
  assert.match(pages, /steps\.persist\.outputs\.stale != 'true' && steps\.freshness\.outputs\.fresh == 'true'/);
});

test("visual smoke QA covers data-only UI regressions and caches downloads", () => {
  const workflow = read(".github/workflows/visual-smoke.yml");
  assert.ok(workflow.includes('- "src/data/**"'));
  assert.match(workflow, /uses:\s*actions\/cache@v4/);
  assert.match(workflow, /~\/\.npm/);
  assert.match(workflow, /~\/\.cache\/ms-playwright/);
});

test("EOD persistence handles concurrent maintenance without stale deployment", () => {
  const eod = read(".github/workflows/eod-daily.yml");
  assert.match(eod, /id:\s*persist_eod/);
  assert.match(eod, /git status --porcelain --untracked-files=all/);
  assert.match(eod, /maintenance_only=/);
  assert.match(eod, /git rebase origin\/main/);
  assert.match(eod, /non-fast-forward/);
  assert.match(eod, /stale=true/);
  assert.match(eod, /id:\s*eod_freshness/);
  assert.match(eod, /fresh=false/);
  assert.match(eod, /steps\.persist_eod\.outputs\.stale != 'true' && steps\.eod_freshness\.outputs\.fresh == 'true'/);
});

test("EOD watchdog skips closed sessions and duplicate recovery dispatches", () => {
  const workflow = read(".github/workflows/eod-watchdog.yml");
  assert.match(workflow, /group:\s*eod-watchdog-\$\{\{ github\.ref \}\}/);
  assert.ok(workflow.includes("const target = expectedTradingDate(now)"));
  assert.match(workflow, /market_open=/);
  assert.match(workflow, /Market closed - watchdog no-op/);
  assert.match(workflow, /Verified EOD workflow already active; skip duplicate recovery dispatch/);
  assert.match(workflow, /gh run list/);
});

test("site audit follows the exact daily runtime import chain and verifies first-paint dates", () => {
  const audit = read("scripts/audit-site.mjs");
  const loader = read("qa/market-brief-watchdog.mjs");
  assert.match(audit, /const loadDailyRuntimeData = \(\) => loadDailyArchive\(root\)/);
  assert.match(audit, /validatePublishedBriefs\(daily\)/);
  assert.match(loader, /export function loadDailyArchive\(/);
  assert.match(loader, /src\/index\.js/);
  assert.match(loader, /daily-insights/);
  assert.match(loader, /BRIEF_UNIMPORTED_MODULE/);
  assert.match(loader, /BRIEF_MODULE_OVERWRITE/);
  assert.match(audit, /latestEntryDate/);
  assert.match(audit, /validateMarketDecisionBrief/);
  assert.match(audit, /coverage-eod-label/);
  assert.match(audit, /coverage-lock-label/);
  assert.match(audit, /ledger-asof/);
});

test("obsolete one-time Pages trigger marker is removed", () => {
  assert.equal(fs.existsSync(path.join(root, "deploy/last-pages-trigger.txt")), false);
});

test("maintenance does not change the public section architecture", () => {
  const html = read("index.html");
  const order = [...html.matchAll(/<section\b[^>]*\bid=(['"])([^'"]+)\1[^>]*>/g)].map((match) => match[2]);
  assert.deepEqual(order, ["overview", "daily-market", "reference-portfolio", "position-ledger", "action-radar", "research"]);
});

test("Automatic EOD push respects last completed trading session before 15:15", () => {
  const workflow = read(".github/workflows/eod-daily.yml");
  assert.ok(workflow.includes('if [[ "${GITHUB_EVENT_NAME:-}" != "workflow_dispatch" ]]; then'),
    "Date resolution must cover push and schedule, not only schedule.");
  assert.ok(workflow.includes('if (( 10#$local_hm < 1515 )); then'));
  assert.ok(workflow.includes("date -d 'yesterday' +%F"));
  assert.ok(workflow.includes('while (( $(TZ=Asia/Ho_Chi_Minh date -d "$RESOLVED_DATE" +%u) >= 6 )); do'));
});

 test("2026 Vietnam Culture Day closure is recognized by both EOD and watchdog", () => {
  const daily = read(".github/workflows/eod-daily.yml");
  const watchdog = read(".github/workflows/eod-watchdog.yml");
  for (const workflow of [daily,watchdog]) {
    assert.ok(workflow.includes("qa/market-brief-watchdog.mjs"));
    assert.ok(workflow.includes("isTradingDay("));
  }
  assert.equal(isTradingDay("2026-11-24"),false);
  assert.equal(isTradingDay("2027-11-24"),false);
  assert.equal(expectedTradingDate(new Date("2026-11-24T10:00:00Z")),"2026-11-23");
  assert.equal(expectedTradingDate(new Date("2027-11-24T10:00:00Z")),"2027-11-23");
});


test("Pages deploy waits for a unique visible artifact scoped to the current attempt", () => {
  for (const path of [".github/workflows/pages.yml", ".github/workflows/eod-daily.yml"]) {
    const workflow = read(path);
    const upload = workflow.indexOf("- name: Upload website artifact");
    const visibility = workflow.indexOf("- name: Wait for Pages artifact visibility");
    const deploy = workflow.indexOf("- name: Deploy to GitHub Pages");
    assert.ok(upload >= 0 && upload < visibility && visibility < deploy);
    assert.ok(workflow.includes("actions: read"));
    assert.ok(workflow.includes('name: github-pages-${{ github.run_attempt }}'));
    assert.ok(workflow.includes('artifact_name: github-pages-${{ github.run_attempt }}'));
    assert.ok(workflow.includes("Multiple active Pages artifacts"));
    assert.ok(workflow.includes("deployment stopped safely"));
  }
});


test("EOD schedules and fail-closed branch use the declared Vietnam first-pass cron",()=>{
  const eod=read(".github/workflows/eod-daily.yml");
  assert.ok(eod.includes('cron: "27 15 * * 1-5"'));
  assert.ok(eod.includes('cron: "7 16 * * 1-5"'));
  assert.ok(eod.includes("github.event.schedule == '27 15 * * 1-5'"));
  assert.ok(eod.includes("github.event.schedule != '27 15 * * 1-5'"));
  assert.ok(!eod.includes("github.event.schedule == '27 8 * * 1-5'"));
  assert.ok(eod.includes('cron: "17 17 * * 1-5"'));
  assert.ok(eod.includes('cron: "17 19 * * 1-5"'));
  assert.equal((eod.match(/timezone: "Asia\/Ho_Chi_Minh"/g) || []).length, 4);
});
test("production workflows cannot execute on feature branches",()=>{
  for(const file of ["pages.yml","eod-daily.yml","eod-watchdog.yml"]){
    assert.ok(read(".github/workflows/"+file).includes("if: github.ref == 'refs/heads/main'"));
  }
});
test("watchdog checks live date before a Pages-only recovery and avoids active production jobs",()=>{
  const w=read(".github/workflows/eod-watchdog.yml");
  assert.ok(w.includes("inspectRepositorySession"));
  assert.ok(w.includes("comparePublicSession"));
  assert.ok(w.includes("for workflow in eod-daily.yml pages.yml"));
  assert.ok(w.includes("gh workflow run pages.yml --ref main"));
  assert.ok(w.indexOf("Check published EOD freshness")<w.indexOf("Recover stale published Pages"));
});
