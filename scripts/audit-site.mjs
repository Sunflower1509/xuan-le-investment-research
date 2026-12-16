#!/usr/bin/env node

import { preflight, historyGuard, logWarnings } from "./sop-preflight.mjs";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { projectTradeLedger } from "../src/scripts/trade-ledger.mjs";
import { parseActionTrigger } from "../src/scripts/action-trigger.mjs";
import { validateDailyPlaybookPolicy } from "../src/scripts/daily-market-policy.mjs";
import { validateMarketDecisionBrief } from "../src/scripts/market-decision-brief.mjs";
import { loadDailyArchive, validatePublishedBriefs } from "../qa/market-brief-watchdog.mjs";
import { REFERENCE_PORTFOLIO } from "../src/data/reference-portfolio.mjs";
import { planReferencePortfolioExits } from "../src/scripts/reference-portfolio-core.mjs";
import { INDIVIDUAL_RECOMMENDATIONS } from "../src/data/individual-recommendations.mjs";
import { planIndividualExits, validateNt2Snapshot } from "../src/scripts/individual-recommendations-core.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://sunflower1509.github.io/xuan-le-investment-research/";
const errors = [];

const fail = (scope, message) => errors.push(`${scope}: ${message}`);
const readText = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const localPath = (reference) => String(reference || "").split(/[?#]/, 1)[0];
const exists = (relativePath) => fs.existsSync(path.join(root, localPath(relativePath)));
const isPositive = (value) => Number.isFinite(value) && value > 0;
const isHttps = (value) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};
const isIsoDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return false;
  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year
    && parsed.getUTCMonth() === month - 1
    && parsed.getUTCDate() === day;
};
const loadWindowData = (relativePath, key) => {
  const context = { window: {} };
  vm.runInNewContext(readText(relativePath), context, { filename: relativePath });
  return context.window[key];
};
// Shared loader follows src/index.js imports, rejects missing daily modules and protects recent archive history.
const loadDailyRuntimeData = () => loadDailyArchive(root);
const assertUnique = (values, scope) => {
  const seen = new Set();
  values.forEach((value) => {
    if (!value || seen.has(value)) fail(scope, `giá trị trống hoặc trùng lặp: ${String(value)}`);
    seen.add(value);
  });
};
const listFiles = (relativeDir, extension) => fs.readdirSync(path.join(root, relativeDir), { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(extension))
  .map((entry) => path.posix.join(relativeDir, entry.name));
const validatePdf = (relativePath, scope) => {
  if (!exists(relativePath)) {
    fail(scope, `thiếu PDF ${relativePath}`);
    return;
  }
  const signature = fs.readFileSync(path.join(root, localPath(relativePath))).subarray(0, 5).toString("ascii");
  if (signature !== "%PDF-") fail(scope, `tệp không có chữ ký PDF hợp lệ: ${relativePath}`);
};
const validateWebp = (relativePath, scope) => {
  if (!exists(relativePath)) {
    fail(scope, `thiếu ảnh ${relativePath}`);
    return;
  }
  const data = fs.readFileSync(path.join(root, localPath(relativePath)));
  if (data.length < 12 || data.subarray(0, 4).toString("ascii") !== "RIFF" || data.subarray(8, 12).toString("ascii") !== "WEBP") {
    fail(scope, `tệp không có chữ ký WebP hợp lệ: ${relativePath}`);
  }
};

let research;
let daily;
let ledger;
try {
  research = loadWindowData("src/data/research-data.js", "RESEARCH_DATA");
  daily = loadDailyRuntimeData();
  ledger = JSON.parse(readText("src/data/trade-ledger.json"));
} catch (error) {
  fail("Dữ liệu", error.message);
}

// Shared blocking SOP gate runs before persistence and deployment on both paths.
if (research && daily && ledger) {
  try {
    const nt2 = JSON.parse(readText("src/data/individual-nt2-eod.json"));
    const result = preflight({research,daily,ledger,nt2});
    logWarnings(result.warnings);
    if (process.env.GITHUB_ACTIONS === "true") result.errors.push(...historyGuard(ledger,research));
    result.errors.forEach(message => fail("SOP BLOCK", message));
    console.log("SOP preflight: "+result.errors.length+" blocking, "+result.warnings.length+" warnings");
  } catch (error) {
    fail("SOP preflight", error.message);
  }
}

// Public reference portfolio must remain separate from valuation actions and the trade ledger.
if (research && typeof research === "object") {
  try {
    const exclusionState = JSON.parse(readText("src/data/reference-portfolio-exits.json"));
    const { rows, added } = planReferencePortfolioExits(REFERENCE_PORTFOLIO, research, exclusionState);
    if (added.length) fail("Reference portfolio", `có ${added.length} mã chạm ngưỡng −5% nhưng chưa ghi lịch sử loại: ${added.map((item) => item.ticker).join(", ")}`);
    const expected = ["BSR", "VPB", "HDB", "DGW", "GMD", "GVR"];
    if (rows.map((row) => row.ticker).join(",") !== expected.join(",")) {
      fail("Reference portfolio", "danh mục phải đúng sáu mã được duyệt, không bao gồm NVB");
    }
    for (const row of rows) {
      if (!Number.isFinite(row.midpoint) || !Number.isFinite(row.stopReference)) {
        fail("Reference portfolio", `không tính được giá TB hoặc ngưỡng −5% của ${row.ticker}`);
      }
      if (!row.close || !Number.isFinite(row.differencePct)) {
        fail("Reference portfolio", `thiếu EOD đã xác minh: ${row.ticker}`);
      }
    }
    const archived = rows.filter((row) => row.exclusion);
    const active = rows.filter((row) => !row.exclusion);
    if (archived.length + active.length !== REFERENCE_PORTFOLIO.entries.length) fail("Reference portfolio", "danh sách đang theo dõi và đã loại không khớp cấu hình gốc");
    for (const row of archived) {
      if (row.exclusion.date > research.meta.updated) fail("Reference portfolio", `ngày loại ${row.ticker} vượt ngày dữ liệu EOD`);
      if (row.exclusion.close > row.exclusion.stopReference) fail("Reference portfolio", `mốc loại của ${row.ticker} không đạt ngưỡng stop`);
    }
    const bsrCoverage = research.coverage.find((item) => item.ticker === "BSR");
    if (bsrCoverage?.action?.eligibility === "veto"
      && rows.find((row) => row.ticker === "BSR")?.reportVeto !== true) {
      fail("Reference portfolio", "đã mất cảnh báo chặn mua mới BSR hiện hành");
    }
  } catch (error) {
    fail("Reference portfolio", error.message);
  }
}

// Independent public research scenarios: no fictitious report for NT2, no changes to valuation zones.
if (research && typeof research === "object") {
  try {
    const nt2 = JSON.parse(readText("src/data/individual-nt2-eod.json"));
    const individualExits = JSON.parse(readText("src/data/individual-recommendations-exits.json"));
    if (!validateNt2Snapshot(nt2)) fail("Individual recommendations", "snapshot NT2 chưa được xác minh.");
    if (nt2.priceDate > research.meta.updated) fail("Individual recommendations", "giá NT2 vượt ngày EOD Research Terminal.");
    const { rows, added } = planIndividualExits(INDIVIDUAL_RECOMMENDATIONS, research, nt2, individualExits);
    if (added.length) fail("Individual recommendations", "mã đã chạm −5% nhưng chưa lưu lịch sử: " + added.map(item => item.ticker).join(", "));
    if (rows.map(item => item.ticker).join(",") !== "POW,NT2,VIX,SHS") fail("Individual recommendations", "danh sách riêng không đúng bốn mã.");
    for (const row of rows) {
      if (!Number.isFinite(row.midpoint) || row.rr1 < 2 || row.rr2 < 3) fail("Individual recommendations", "mục tiêu mô hình/RR không hợp lệ: " + row.ticker);
      if (row.priceDate > research.meta.updated) fail("Individual recommendations", "ngày giá tương lai: " + row.ticker);
      if (row.exclusion && row.exclusion.date > research.meta.updated) fail("Individual recommendations", "ngày loại trong tương lai: " + row.ticker);
    }
    const unifiedHtml = readText("index.html");
    const unifiedRuntime = readText("src/scripts/reference-portfolio.mjs");
    if (!unifiedHtml.includes('id="reference-portfolio"') || !unifiedHtml.includes('id="individual-recommendations"')) fail("Individual recommendations", "không tìm thấy danh mục tham khảo hoặc anchor tương thích.");
    if (unifiedHtml.includes('data-role="individual-recommendations-root"')) fail("Individual recommendations", "không được tạo bảng khuyến nghị riêng thứ hai.");
    if (!unifiedRuntime.includes("buildIndividualRows") || !unifiedRuntime.includes("rows = [...original, ...added]")) fail("Individual recommendations", "bốn mã chưa được gộp vào bảng danh mục tham khảo.");
    if (readText("src/index.js").includes('import "./scripts/individual-recommendations.mjs";')) fail("Individual recommendations", "còn nạp module giao diện khuyến nghị riêng độc lập.");
  } catch (error) {
    fail("Individual recommendations", error.message);
  }
}

const referencedPdfs = new Set();
const referencedReportImages = new Set();

if (!research || typeof research !== "object") {
  fail("Research", "không đọc được RESEARCH_DATA");
} else {
  if (!isIsoDate(research.meta?.updated)) fail("Research meta", "updated phải là ngày ISO hợp lệ");
  if (!isIsoDate(research.meta?.release)) fail("Research meta", "release phải là ngày ISO hợp lệ");
  if (!Array.isArray(research.reports) || !research.reports.length) fail("Research", "danh sách báo cáo đang trống");
  if (!Array.isArray(research.coverage) || !research.coverage.length) fail("Research", "danh sách coverage đang trống");

  const reports = Array.isArray(research.reports) ? research.reports : [];
  const coverage = Array.isArray(research.coverage) ? research.coverage : [];
  assertUnique(reports.map((report) => report.id), "Report id");
  assertUnique(reports.map((report) => `${report.ticker}:${report.reportType || "valuation"}:${report.date}`), "Report edition");
  assertUnique(coverage.map((item) => item.ticker), "Coverage ticker");

  const valuationReports = reports.filter((report) => report.reportType !== "trading");
  const coverageByTickerAudit = new Map(coverage.map((item) => [item.ticker, item]));
  assertUnique(valuationReports.map((report) => report.ticker), "Valuation ticker");
  if (coverage.length !== valuationReports.length) fail("Valuation coverage sync", `coverage ${coverage.length} mã không bằng ${valuationReports.length} báo cáo định giá`);
  valuationReports.forEach((report) => {
    const item = coverageByTickerAudit.get(report.ticker);
    if (!item) { fail("Valuation coverage sync", `${report.ticker} có báo cáo định giá nhưng thiếu coverage`); return; }
    if (item.reportId !== report.id) fail("Valuation coverage sync", `${report.ticker} coverage đang trỏ ${item.reportId || "trống"} thay vì ${report.id}`);
    if (report.action && item.action?.basisDate !== report.date) fail("Valuation coverage sync", `${report.ticker} action basisDate ${item.action?.basisDate || "trống"} không trùng ngày báo cáo ${report.date}`);
    if (report.action?.eligibility != null && item.action?.eligibility !== report.action.eligibility) fail("Valuation coverage sync", `${report.ticker} eligibility coverage ${item.action?.eligibility || "trống"} không trùng report ${report.action.eligibility}`);
  });

  const latestReportDateByTicker = new Map();
  reports.forEach((report) => {
    if (report.reportType === "trading") return;
    const current = latestReportDateByTicker.get(report.ticker);
    if (isIsoDate(report.date) && (!current || report.date > current)) latestReportDateByTicker.set(report.ticker, report.date);
  });

  reports.forEach((report) => {
    const scope = `Báo cáo ${report.ticker || report.id || "không rõ"}`;
    if (!report.id || !report.ticker || !report.company || !isIsoDate(report.date)) fail(scope, "thiếu id, ticker, doanh nghiệp hoặc ngày hợp lệ");
    if (!report.file) {
      fail(scope, "thiếu đường dẫn PDF");
    } else {
      const pdf = localPath(report.file);
      referencedPdfs.add(pdf);
      validatePdf(pdf, scope);
    }
    if (!report.visual?.src || !report.visual?.alt) {
      fail(scope, "thiếu ảnh bìa hoặc alt text");
    } else {
      const image = localPath(report.visual.src);
      referencedReportImages.add(image);
      validateWebp(image, scope);
    }
  });

  coverage.forEach((item) => {
    const scope = `Coverage ${item.ticker || "không rõ"}`;
    if (!item.ticker || !item.company || !item.exchange || !item.sector) fail(scope, "thiếu trường nhận diện bắt buộc");
    if (!isPositive(item.close)) fail(scope, "giá đóng cửa phải lớn hơn 0");
    if (!isIsoDate(item.priceDate) || item.priceDate !== research.meta?.updated) fail(scope, `priceDate phải trùng meta.updated (${research.meta?.updated})`);
    if (!isHttps(item.priceSource)) fail(scope, "priceSource phải là HTTPS hợp lệ");
    if (item.priceSourceSecondary && !isHttps(item.priceSourceSecondary)) fail(scope, "priceSourceSecondary phải là HTTPS hợp lệ");
    if (item.reportId && !reports.some(r => r.id === item.reportId && r.ticker === item.ticker)) fail(scope, `reportId không tồn tại hoặc sai mã: ${item.reportId}`);
    if (item.action?.eligibility === "active") {
      if (!parseActionTrigger(item.action)) fail(scope, "điều kiện kích hoạt active không hợp lệ theo shared Trigger Engine");
      if (!isIsoDate(item.action.basisDate)) fail(scope, "basisDate của điều kiện active không hợp lệ");
      const latestReportDate = latestReportDateByTicker.get(item.ticker);
      if (latestReportDate && isIsoDate(item.action.basisDate) && item.action.basisDate < latestReportDate) {
        fail(scope, `setup active ${item.action.basisDate} đã bị báo cáo định giá mới ${latestReportDate} thay thế`);
      }
      if (item.action.validUntil != null) {
        if (!isIsoDate(item.action.validUntil)) fail(scope, "validUntil phải là ngày ISO hợp lệ nếu được khai báo");
        if (isIsoDate(item.action.validUntil) && isIsoDate(item.action.basisDate) && item.action.validUntil < item.action.basisDate) {
          fail(scope, "validUntil không được sớm hơn basisDate");
        }
      }
    }
  });

  if (ledger) {
    const projection = projectTradeLedger(ledger, coverage);
    projection.issues.forEach((entry) => fail("Trade ledger", `${entry.code}: ${entry.message}`));
  }
}

if (!daily || typeof daily !== "object") {
  fail("Nhận định ngày", "không đọc được DAILY_MARKET_INSIGHTS");
} else {
  if (!isIsoDate(daily.updated)) fail("Nhận định ngày", "updated phải là ngày ISO hợp lệ");
  const entries = Array.isArray(daily.entries) ? daily.entries : [];
  if (!entries.length) fail("Nhận định ngày", "danh sách nhận định đang trống");
  assertUnique(entries.map((entry) => entry.id), "Daily id");
  assertUnique(entries.map((entry) => entry.date), "Daily date");
  const latestEntryDate = entries.map((entry) => entry.date).filter(isIsoDate).sort().at(-1) || null;
  if (latestEntryDate && daily.updated !== latestEntryDate) {
    fail("Nhận định ngày", `updated ${daily.updated || "trống"} không khớp bản mới nhất ${latestEntryDate}`);
  }
  if (latestEntryDate > research?.meta?.updated) fail("Nhận định ngày", "Bản tin vượt phiên EOD đã khóa");
  if (latestEntryDate < research?.meta?.updated) console.warn("::warning::Bản tin mới nhất " + latestEntryDate + " đang chờ cập nhật theo EOD " + research.meta.updated);
  try { validatePublishedBriefs(daily); } catch (error) { fail("Nhận định trước triển khai", error.message); }
  entries.forEach((entry) => {
    const scope = `Nhận định ${entry.date || entry.id || "không rõ"}`;
    if (!isIsoDate(entry.date) || !entry.title || !entry.thesis) fail(scope, "thiếu ngày, tiêu đề hoặc luận điểm chính");
    const playbookPolicy = validateDailyPlaybookPolicy(entry);
    if (!playbookPolicy.valid) fail(scope, playbookPolicy.message);
    const briefValidation = validateMarketDecisionBrief(entry);
    if (briefValidation.applies && !briefValidation.valid) {
      fail(scope, `Market Brief thiếu trường bắt buộc: ${briefValidation.missing.join(", ")}`);
    }
    if (!Array.isArray(entry.sources) || !entry.sources.length) fail(scope, "phải có ít nhất một nguồn");
    (entry.sources || []).forEach((source) => {
      if (isHttps(source?.url)) return;
      const sourcePath = localPath(source?.url);
      if (!sourcePath || !exists(sourcePath)) {
        fail(scope, `nguồn không phải HTTPS hoặc tệp cục bộ không tồn tại: ${source?.url || "trống"}`);
        return;
      }
      if (sourcePath.toLowerCase().endsWith(".pdf")) {
        referencedPdfs.add(sourcePath);
        validatePdf(sourcePath, scope);
      }
    });
  });
}

listFiles("reports", ".pdf").forEach((file) => {
  if (!referencedPdfs.has(file)) fail("Artifact", `PDF không được dữ liệu nào tham chiếu: ${file}`);
});
listFiles("assets/images/reports", ".webp").forEach((file) => {
  if (!referencedReportImages.has(file)) fail("Artifact", `ảnh báo cáo không được dữ liệu nào tham chiếu: ${file}`);
});

let html = "";
let css = "";
try {
  html = readText("index.html");
  css = readText("assets/css/site.min.css");
  if (!css.trim()) fail("Build", "assets/css/site.min.css đang trống");
  if (!readText("assets/js/site.min.js").trim()) fail("Build", "assets/js/site.min.js đang trống");
} catch (error) {
  fail("Build", error.message);
}

if (html) {
  const ids = [...html.matchAll(/\bid=(['"])([^'"]+)\1/g)].map((match) => match[2]);
  assertUnique(ids, "HTML id");
  const idSet = new Set(ids);
  [...html.matchAll(/\bhref=(['"])#([^'"]+)\1/g)].forEach((match) => {
    if (!idSet.has(match[2])) fail("HTML anchor", `không tìm thấy đích #${match[2]}`);
  });

  const sectionOrder = [...html.matchAll(/<section\b[^>]*\bid=(['"])([^'"]+)\1[^>]*>/g)].map((match) => match[2]);
  const expectedOrder = ["overview", "daily-market", "reference-portfolio", "position-ledger", "action-radar", "research"];
  if (sectionOrder.join(",") !== expectedOrder.join(",")) {
    fail("Bố cục", `thứ tự section đã đổi: ${sectionOrder.join(" → ")}`);
  }

  const canonical = html.match(/<link\b[^>]*\brel=(['"])canonical\1[^>]*\bhref=(['"])([^'"]+)\2[^>]*>/i)?.[3]
    || html.match(/<link\b[^>]*\bhref=(['"])([^'"]+)\1[^>]*\brel=(['"])canonical\3[^>]*>/i)?.[2];
  if (canonical !== siteUrl) fail("SEO", `canonical phải là ${siteUrl}`);
  if (!html.includes(`<meta property="og:url" content="${siteUrl}">`)) fail("SEO", "og:url thiếu hoặc không khớp canonical");

  const reportTabCount = Number(html.match(/data-role=(['"])report-tab-count\1[^>]*>(\d+)</i)?.[2]);
  const coverageTabCount = Number(html.match(/data-role=(['"])coverage-tab-count\1[^>]*>(\d+)</i)?.[2]);
  if (reportTabCount !== research?.reports?.length) {
    fail("Tab count", `Báo cáo PDF hiển thị ${reportTabCount || "trống"}, dữ liệu có ${research?.reports?.length || 0}`);
  }
  if (coverageTabCount !== research?.coverage?.length) {
    fail("Tab count", `Coverage Universe hiển thị ${coverageTabCount || "trống"}, dữ liệu có ${research?.coverage?.length || 0}`);
  }

  if (isIsoDate(research?.meta?.updated)) {
    const [year, month, day] = research.meta.updated.split("-");
    const dotted = `${day}.${month}.${year}`;
    const shortDotted = `${day}.${month}`;
    const roleText = (role) => html.match(new RegExp(`<[^>]+data-role=["']${role}["'][^>]*>([^<]*)<\\/[^>]+>`, "i"))?.[1]?.trim() || "";
    const eodLabel = roleText("coverage-eod-label");
    const lockLabel = roleText("coverage-lock-label");
    const ledgerAsOf = roleText("ledger-asof");
    if (!eodLabel.includes(dotted)) fail("Đồng bộ first-paint", `coverage-eod-label chưa khóa đúng ${dotted}: ${eodLabel || "trống"}`);
    if (!lockLabel.includes(shortDotted)) fail("Đồng bộ first-paint", `coverage-lock-label chưa khóa đúng ${shortDotted}: ${lockLabel || "trống"}`);
    if (!ledgerAsOf.includes(dotted)) fail("Đồng bộ first-paint", `ledger-asof chưa khóa đúng ${dotted}: ${ledgerAsOf || "trống"}`);
  }

  const preloadTag = [...html.matchAll(/<link\b[^>]*>/gi)].map((match) => match[0])
    .find((tag) => /\brel=(['"])preload\1/i.test(tag) && /\bas=(['"])image\1/i.test(tag));
  const preloadHref = preloadTag?.match(/\bhref=(['"])([^'"]+)\1/i)?.[2];
  const cssHeroPath = css.match(/url\((['"]?)([^)'"\s]*advisor-banner-3d-v2\.webp(?:\?[^)'"\s]*)?)\1\)/i)?.[2];
  if (!preloadHref || !cssHeroPath) {
    fail("Hero preload", "không tìm thấy preload hoặc URL nền hero");
  } else {
    const preloadUrl = new URL(preloadHref, siteUrl).href;
    const cssUrl = new URL(cssHeroPath, `${siteUrl}assets/css/site.min.css`).href;
    if (preloadUrl !== cssUrl) fail("Hero preload", `URL preload (${preloadUrl}) không khớp CSS (${cssUrl})`);
  }
}

try {
  const robots = readText("robots.txt");
  const sitemap = readText("sitemap.xml");
  if (!robots.includes(`Sitemap: ${siteUrl}sitemap.xml`)) fail("SEO", "robots.txt chưa khai báo sitemap chuẩn");
  if (!sitemap.includes(`<loc>${siteUrl}</loc>`)) fail("SEO", "sitemap.xml chưa khai báo URL chính");
} catch (error) {
  fail("SEO", error.message);
}

if (errors.length) {
  console.error(`Site audit failed (${errors.length} lỗi):`);
  errors.forEach((message) => console.error(`- ${message}`));
  process.exitCode = 1;
} else {
  console.log(`Site audit passed: ${research.reports.length} báo cáo, ${research.coverage.length} mã, ${daily.entries.length} nhận định, ${ledger.events.length} sự kiện vị thế.`);
}
