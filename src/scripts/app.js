import { projectTradeLedger } from "./trade-ledger.mjs";
import { dataPageSizeForViewport, normalizePageSize, paginateItems, paginationTokens } from "./pagination.mjs";
import { distanceToTrigger, triggerDisplayModel } from "./action-trigger.mjs";
import { dailyPlaybookStateMeta } from "./daily-market-policy.mjs";
import { marketSnapshotStateMeta } from "./market-decision-brief.mjs";
import {
  buildPriorityUniverse,
  latestReportDates,
  openPositionTickers,
  priorityDistanceText,
  priorityRelationDescription,
  priorityRelationLabel,
  valuationBase
} from "./priority-engine.mjs";

(() => {
  "use strict";

  const source = window.RESEARCH_DATA;
  if (!source || !Array.isArray(source.reports) || !Array.isArray(source.coverage)) return;
  const dailySource = window.DAILY_MARKET_INSIGHTS;
  const tradeLedgerSource = window.TRADE_LEDGER || { meta: {}, events: [] };

  const reports = [...source.reports];
  const coverage = [...source.coverage];
  const reportById = new Map(reports.map((report) => [report.id, report]));
  const coverageByTicker = new Map(coverage.map((item) => [item.ticker, item]));
  const latestByTicker = new Map();
  [...reports]
    .sort((a, b) => b.date.localeCompare(a.date) || Number(a.reportType === "trading") - Number(b.reportType === "trading"))
    .forEach((report) => {
      if (!latestByTicker.has(report.ticker)) latestByTicker.set(report.ticker, report);
    });

  const ledgerProjection = projectTradeLedger(tradeLedgerSource, coverage);
  const priorityContext = {
    openTickers: openPositionTickers(ledgerProjection),
    reportDates: latestReportDates(reports),
    asOfDate: source.meta.updated
  };

  const getStoredSet = (key) => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return new Set(Array.isArray(value) ? value : []);
    } catch {
      return new Set();
    }
  };

  const ACTION_PAGE_SIZES = [15, 20, 30, 50];
  const REPORT_PAGE_SIZES = [12, 24, 36];
  const COVERAGE_PAGE_SIZES = [15, 20, 30, 50];
  const defaultActionPageSize = () => dataPageSizeForViewport(window.innerWidth);
  const researchPageSizes = (tab) => tab === "reports" ? REPORT_PAGE_SIZES : COVERAGE_PAGE_SIZES;
  const defaultResearchPageSize = (tab) => tab === "reports" ? 12 : dataPageSizeForViewport(window.innerWidth);
  const defaultSortForTab = (tab) => tab === "reports" ? "newest" : "priority";
  const parsePositiveInteger = (value, fallback = 1) => {
    const parsed = Number.parseInt(value, 10);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
  };
  const validResearchTab = (value) => ["reports", "coverage", "watchlist"].includes(value) ? value : "reports";
  const validResearchSort = (value, tab) => ["priority", "newest", "ticker", "sector", "base-desc"].includes(value)
    ? value
    : defaultSortForTab(tab);
  const validResearchView = (value) => value === "list" ? "list" : "grid";

  const initialUrl = new URL(window.location.href);
  const initialTab = validResearchTab(initialUrl.searchParams.get("research_tab"));
  const state = {
    tab: initialTab,
    query: initialUrl.searchParams.get("q") || "",
    sector: initialUrl.searchParams.get("sector") || "all",
    status: initialUrl.searchParams.get("status") || "all",
    sort: validResearchSort(initialUrl.searchParams.get("sort"), initialTab),
    view: validResearchView(initialUrl.searchParams.get("view")),
    ledgerTab: "open",
    actionPage: parsePositiveInteger(initialUrl.searchParams.get("entry_page")),
    actionPageSize: normalizePageSize(initialUrl.searchParams.get("entry_size"), ACTION_PAGE_SIZES, defaultActionPageSize()),
    researchPage: parsePositiveInteger(initialUrl.searchParams.get("research_page")),
    researchPageSize: normalizePageSize(initialUrl.searchParams.get("research_size"), researchPageSizes(initialTab), defaultResearchPageSize(initialTab)),
    watchlist: getStoredSet("xltvs-watchlist-v1"),
    compare: new Set()
  };

  const refs = {
    results: document.querySelector("[data-role='research-results']"),
    empty: document.querySelector("[data-role='empty-state']"),
    summary: document.querySelector("[data-role='results-summary']"),
    researchPagination: document.querySelector("[data-role='research-pagination']"),
    search: document.querySelector("#research-search"),
    sort: document.querySelector("#research-sort"),
    sectorFilters: document.querySelector("[data-role='sector-filters']"),
    statusFilters: document.querySelector("[data-role='status-filters']"),
    reportDialog: document.querySelector("#report-dialog"),
    reportDialogContent: document.querySelector("[data-role='report-dialog-content']"),
    compareDialog: document.querySelector("#compare-dialog"),
    compareContent: document.querySelector("[data-role='compare-content']"),
    watchlistDialog: document.querySelector("#watchlist-dialog"),
    watchlistContent: document.querySelector("[data-role='watchlist-content']"),
    commandDialog: document.querySelector("#command-dialog"),
    commandInput: document.querySelector("#command-input"),
    commandResults: document.querySelector("[data-role='command-results']"),
    compareDock: document.querySelector("[data-role='compare-dock']"),
    compareTickers: document.querySelector("[data-role='compare-tickers']"),
    prioritySummary: document.querySelector("[data-role='priority-summary']"),
    priorityGrid: document.querySelector("[data-role='priority-grid']"),
    actionTable: document.querySelector("[data-role='action-table']"),
    actionStickyHeader: document.querySelector("[data-role='action-sticky-header']"),
    actionScrollCue: document.querySelector("[data-role='action-scroll-cue']"),
    actionPagination: document.querySelector("[data-role='action-pagination']"),
    exclusionList: document.querySelector("[data-role='exclusion-list']"),
    dailyInsight: document.querySelector("[data-role='daily-insight']"),
    dailyArchive: document.querySelector("[data-role='daily-archive-list']"),
    dailyIssueCount: document.querySelector("[data-role='daily-issue-count']"),
    ledgerSummary: document.querySelector("[data-role='position-ledger-summary']"),
    ledgerContent: document.querySelector("[data-role='position-ledger-content']"),
    ledgerPending: document.querySelector("[data-role='position-ledger-pending']"),
    ledgerIssues: document.querySelector("[data-role='position-ledger-issues']"),
    ledgerAsOf: document.querySelector("[data-role='ledger-asof']"),
    toast: document.querySelector("[data-role='toast']")
  };

  const applyNavigationStateFromUrl = () => {
    const url = new URL(window.location.href);
    const tab = validResearchTab(url.searchParams.get("research_tab"));
    state.tab = tab;
    state.query = url.searchParams.get("q") || "";
    state.sector = url.searchParams.get("sector") || "all";
    state.status = url.searchParams.get("status") || "all";
    state.sort = validResearchSort(url.searchParams.get("sort"), tab);
    state.view = validResearchView(url.searchParams.get("view"));
    state.actionPage = parsePositiveInteger(url.searchParams.get("entry_page"));
    state.actionPageSize = normalizePageSize(url.searchParams.get("entry_size"), ACTION_PAGE_SIZES, defaultActionPageSize());
    state.researchPage = parsePositiveInteger(url.searchParams.get("research_page"));
    state.researchPageSize = normalizePageSize(url.searchParams.get("research_size"), researchPageSizes(tab), defaultResearchPageSize(tab));
  };

  const setOptionalSearchParam = (params, name, value, defaultValue = null) => {
    if (value === null || value === undefined || value === "" || value === defaultValue) params.delete(name);
    else params.set(name, String(value));
  };

  const syncNavigationUrl = ({ push = false } = {}) => {
    const url = new URL(window.location.href);
    setOptionalSearchParam(url.searchParams, "entry_page", state.actionPage, 1);
    setOptionalSearchParam(url.searchParams, "entry_size", state.actionPageSize, defaultActionPageSize());
    setOptionalSearchParam(url.searchParams, "research_tab", state.tab, "reports");
    setOptionalSearchParam(url.searchParams, "research_page", state.researchPage, 1);
    setOptionalSearchParam(url.searchParams, "research_size", state.researchPageSize, defaultResearchPageSize(state.tab));
    setOptionalSearchParam(url.searchParams, "q", state.query.trim());
    setOptionalSearchParam(url.searchParams, "sector", state.sector, "all");
    setOptionalSearchParam(url.searchParams, "status", state.status, "all");
    setOptionalSearchParam(url.searchParams, "sort", state.sort, defaultSortForTab(state.tab));
    setOptionalSearchParam(url.searchParams, "view", state.view, "grid");

    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next === current) return;
    window.history[push ? "pushState" : "replaceState"]({ xltvsDataNavigation: true }, "", next);
  };

  const escapeHtml = (value) => String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const normalize = (value) => String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("vi")
    .trim();

  const number = (value) => Number.isFinite(value)
    ? new Intl.NumberFormat("vi-VN").format(value)
    : "—";

  const decimal = (value, digits = 1) => Number.isFinite(value)
    ? new Intl.NumberFormat("vi-VN", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value)
    : "—";

  const signedPercent = (value) => Number.isFinite(value)
    ? `${value > 0 ? "+" : value < 0 ? "−" : ""}${decimal(Math.abs(value), 2)}%`
    : "—";

  const percentOfPosition = (value) => Number.isFinite(value)
    ? `${decimal(value * 100, 0)}% vị thế`
    : "—";

  const valueLabel = (report) => report?.valueLabel || "Giá trị cơ sở";

  const marketTone = (value) => !Number.isFinite(value) ? "neutral" : value < 0 ? "negative" : value > 0 ? "positive" : "neutral";

  const date = (value) => {
    if (!value) return "—";
    const [year, month, day] = value.split("-");
    return `${day}/${month}/${year}`;
  };

  const renderDataPagination = ({ root, scope, model, pageSizes, unitLabel, ariaLabel }) => {
    if (!root) return;
    if (model.totalPages <= 1) {
      root.hidden = true;
      root.innerHTML = "";
      return;
    }

    const tokens = paginationTokens(model.page, model.totalPages);
    const button = (page, label, extra = "", className = "") => `<button class="pagination-button${className ? ` ${className}` : ""}" type="button" data-action="set-page" data-scope="${scope}" data-page="${page}" aria-label="${escapeHtml(extra || `Trang ${page}`)}"${page === model.page ? ' aria-current="page"' : ""}>${escapeHtml(label)}</button>`;
    const pageButton = (page, label = String(page), extra = "") => `<li>${button(page, label, extra)}</li>`;
    const previous = model.page > 1
      ? pageButton(model.page - 1, "‹", "Trang trước")
      : '<li><button class="pagination-button" type="button" aria-label="Trang trước" disabled>‹</button></li>';
    const next = model.page < model.totalPages
      ? pageButton(model.page + 1, "›", "Trang sau")
      : '<li><button class="pagination-button" type="button" aria-label="Trang sau" disabled>›</button></li>';
    const pages = tokens.map((token) => token === "ellipsis"
      ? '<li><span class="pagination-ellipsis" aria-hidden="true">…</span></li>'
      : pageButton(token)).join("");

    const simplePrevious = model.page > 1
      ? button(model.page - 1, "‹", "Trang trước", "pagination-step")
      : '<button class="pagination-button pagination-step" type="button" aria-label="Trang trước" disabled>‹</button>';
    const simpleNext = model.page < model.totalPages
      ? button(model.page + 1, "›", "Trang sau", "pagination-step")
      : '<button class="pagination-button pagination-step" type="button" aria-label="Trang sau" disabled>›</button>';

    root.hidden = false;
    root.innerHTML = `
      <div class="pagination-meta">
        <strong>Hiển thị ${model.start + 1}–${model.end} / ${model.totalItems} ${escapeHtml(unitLabel)}</strong>
        <span>Trang ${model.page}/${model.totalPages} • ${model.pageSize} ${escapeHtml(unitLabel)}/trang</span>
      </div>
      <label class="pagination-size">
        <span>Mỗi trang</span>
        <select data-role="pagination-size" data-scope="${scope}" aria-label="Số mục mỗi trang">
          ${pageSizes.map((size) => `<option value="${size}"${size === model.pageSize ? " selected" : ""}>${size}</option>`).join("")}
        </select>
      </label>
      <nav class="pagination-nav pagination-nav-advanced" aria-label="${escapeHtml(ariaLabel)}">
        <ul class="pagination-list">${previous}${pages}${next}</ul>
      </nav>
      <nav class="pagination-nav pagination-nav-simple" aria-label="${escapeHtml(`${ariaLabel} trên màn hình nhỏ`)}">
        ${simplePrevious}
        <strong aria-live="polite">Trang ${model.page} / ${model.totalPages}</strong>
        ${simpleNext}
      </nav>`;
  };

  const scrollToDataSection = (scope) => {
    const target = scope === "action"
      ? refs.actionTable?.closest(".action-table-shell")
      : refs.results?.closest(".research-shell");
    if (!target) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  const dailyEntries = Array.isArray(dailySource?.entries)
    ? [...dailySource.entries].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    : [];
  let activeDailyId = dailyEntries[0]?.id || null;

  const DAILY_DISCLAIMER = "Nội dung mang tính tham khảo, không phải khuyến nghị mua/bán; nhà đầu tư tự chịu trách nhiệm với quyết định của mình.";

  const dailyLegacyActionMeta = (value) => {
    const text = normalize(value).replaceAll("đ", "d");
    if (/khong mua duoi|tuyet doi khong mua/.test(text)) return { label: "KHÔNG MUA ĐUỔI", tone: "avoid" };
    if (/tham do/.test(text)) return { label: "THĂM DÒ NHỎ", tone: "probe" };
    if (/giam|ha margin|dung mua|huy view|phong thu/.test(text)) return { label: "GIẢM RỦI RO", tone: "defensive" };
    if (/giu|nam giu/.test(text)) return { label: "GIỮ", tone: "hold" };
    if (/mua xac nhan|gia tang|co the mua|mo vi the|mua/.test(text)) return { label: "MUA CÓ ĐIỀU KIỆN", tone: "conditional" };
    return { label: "CHỜ XÁC NHẬN", tone: "wait" };
  };

  const dailyActionMeta = (item) => dailyPlaybookStateMeta(item?.state) || dailyLegacyActionMeta(item?.then);

  const dailyInference = (value) => String(value ?? "")
    .replace(DAILY_DISCLAIMER, "")
    .trim();

  const dailyToneClass = (value) => ["positive", "negative", "warning", "neutral"].includes(value) ? value : "neutral";
  const dailyToneCssClass = (value) => `daily-tone-${dailyToneClass(value)}`;

  const dailySemanticPartsHtml = (parts, fallback, fallbackTone = "neutral") => {
    const values = Array.isArray(parts) && parts.length
      ? parts
      : [{ text: fallback, tone: fallbackTone }];
    return values.map((part) => `<span class="daily-semantic-text ${dailyToneCssClass(part?.tone)}">${escapeHtml(part?.text ?? "")}</span>`).join("");
  };

  const dailyRegimeTone = (entry) => {
    const text = normalize(`${entry?.sentimentLabel || ""} ${entry?.brief?.actions?.join(" ") || ""}`).replaceAll("đ", "d");
    if (/phong thu|giam rui ro|ha ty trong|khong mo mua/.test(text)) return "negative";
    if (/mua|tang dan|tich cuc/.test(text)) return "positive";
    return entry?.sentiment === "positive" ? "positive" : entry?.sentiment === "cautious" ? "negative" : "warning";
  };

  const dailyHeadlineDate = (value) => {
    const formatted = date(value);
    if (!formatted || formatted === "—") return "";
    const parts = formatted.split("/");
    return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : formatted;
  };

  const dailyHeadlineTitle = (entry) => {
    const explicit = String(entry?.brief?.headline || "").trim();
    if (explicit) return explicit;
    const title = String(entry?.title || "").trim();
    const clauses = title.split(/\s+—\s+/);
    if (clauses.length < 2) return title;
    const tail = normalize(clauses.at(-1)).replaceAll("đ", "d");
    const actionLike = /phong thu|giam rui ro|cho xac nhan|khong mua duoi|khong tang don bay|giu tien|bao toan suc mua|uu tien phong thu/.test(tail);
    return actionLike ? clauses.slice(0, -1).join(" — ") : title;
  };

  const dailyBriefModel = (entry) => {
    const brief = entry?.brief || {};
    return {
      thesis: brief.thesis || entry.thesis,
      evidence: Array.isArray(brief.evidence) ? brief.evidence : [],
      actions: Array.isArray(brief.actions) ? brief.actions : [],
      integrity: {
        tone: dailyToneClass(brief.dataIntegrity?.tone || "neutral"),
        label: brief.dataIntegrity?.label || entry.dataStatus,
        shortLabel: brief.dataIntegrity?.shortLabel || "Dữ liệu phiên đã khóa • xem chi tiết nguồn"
      }
    };
  };

  const renderDailyInsight = (id = activeDailyId) => {
    if (!refs.dailyInsight || !refs.dailyArchive) return;
    const entry = dailyEntries.find((item) => item.id === id) || dailyEntries[0];
    if (!entry) {
      refs.dailyInsight.innerHTML = `<div class="daily-empty"><strong>Chưa có bản nhận định.</strong><p>Thêm bản đầu tiên vào assets/daily-insights.js.</p></div>`;
      refs.dailyArchive.innerHTML = "";
      if (refs.dailyIssueCount) refs.dailyIssueCount.textContent = "0";
      return;
    }
    activeDailyId = entry.id;
    if (refs.dailyIssueCount) refs.dailyIssueCount.textContent = dailyEntries.length;
    refs.dailyArchive.innerHTML = dailyEntries.map((item, index) => `
      <button class="daily-archive-item${item.id === activeDailyId ? " active" : ""}" type="button" data-action="show-daily-insight" data-id="${escapeHtml(item.id)}" aria-pressed="${item.id === activeDailyId}">
        <span class="daily-archive-meta">${index === 0 ? (item.date < source.meta.updated ? '<i>CHỜ BẢN MỚI</i>' : '<i>MỚI NHẤT</i>') : ""}<time datetime="${escapeHtml(item.date)}">${date(item.date)}</time></span>
        <strong>${escapeHtml(dailyHeadlineTitle(item))}</strong>
        <small>${escapeHtml(item.sentimentLabel)}</small>
      </button>`).join("");

    const inference = dailyInference(entry.inference);
    const brief = dailyBriefModel(entry);
    const regimeTone = dailyRegimeTone(entry);

    refs.dailyInsight.innerHTML = `
      ${entry === dailyEntries[0] && entry.date < source.meta.updated ? `<p role="status">Nhận định ngày ${date(entry.date)}. Giá đã cập nhật đến ${date(source.meta.updated)}. Đang chờ bản nhận định cùng phiên.</p>` : ""}
      <header class="daily-insight-header daily-decision-brief">
        <div class="daily-brief-topline">
          <div class="daily-insight-meta">
            <span class="daily-sentiment ${escapeHtml(entry.sentiment)}"><i></i>${escapeHtml(entry.sentimentLabel)}</span>
            <span class="daily-session-lock">EOD</span>
          </div>
          <span class="daily-integrity-chip ${dailyToneCssClass(brief.integrity.tone)}" title="${escapeHtml(brief.integrity.label)}">
            <span aria-hidden="true">${brief.integrity.tone === "warning" ? "!" : "✓"}</span>
            ${escapeHtml(brief.integrity.shortLabel)}
          </span>
        </div>

        <div class="daily-brief-grid">
          <section class="daily-brief-narrative" aria-labelledby="daily-brief-title-${escapeHtml(entry.id)}">
            <div class="daily-title-line">
              <time class="daily-title-date" datetime="${escapeHtml(entry.date)}">${escapeHtml(dailyHeadlineDate(entry.date))}</time>
              <h3 id="daily-brief-title-${escapeHtml(entry.id)}">${escapeHtml(dailyHeadlineTitle(entry))}</h3>
            </div>

            <section class="daily-executive-thesis" aria-labelledby="daily-thesis-title-${escapeHtml(entry.id)}">
              <h4 id="daily-thesis-title-${escapeHtml(entry.id)}">Luận điểm chính</h4>
              <p class="daily-thesis">${escapeHtml(brief.thesis)}</p>
            </section>

            ${brief.evidence.length ? `
              <section class="daily-evidence-strip" aria-labelledby="daily-evidence-title-${escapeHtml(entry.id)}">
                <div class="daily-subsection-heading">
                  <h4 id="daily-evidence-title-${escapeHtml(entry.id)}">Bằng chứng thị trường</h4>
                </div>
                <div class="daily-key-readings">
                  ${brief.evidence.slice(0, 3).map((item) => `
                    <article class="${dailyToneCssClass(item.tone)}">
                      <span class="daily-reading-label">${escapeHtml(item.label)}</span>
                      <div class="daily-reading-content">
                        <strong class="daily-reading-signal">${dailySemanticPartsHtml(item.signalParts, item.signal || item.text, item.tone)}</strong>
                        <p>${dailySemanticPartsHtml(item.detailParts, item.detail || item.text, "neutral")}</p>
                      </div>
                    </article>`).join("")}
                </div>
              </section>` : ""}
          </section>

          <section class="daily-decision-bar ${dailyToneCssClass(regimeTone)}" aria-label="Hành động hiện tại">
              <div class="daily-decision-state">
                <small>TRẠNG THÁI TÁC NGHIỆP</small>
                <strong>${escapeHtml(entry.sentimentLabel)}</strong>
              </div>
              <div class="daily-decision-actions">
                ${(brief.actions.length ? brief.actions : ["Bám điều kiện trong kế hoạch tác nghiệp trước khi thay đổi tỷ trọng."]).map((item) => `
                  <span><i aria-hidden="true"></i>${escapeHtml(item)}</span>`).join("")}
              </div>
          </section>

          <aside class="daily-market-snapshot" aria-labelledby="daily-snapshot-title-${escapeHtml(entry.id)}">
            <div class="daily-snapshot-heading">
              <div><small>MARKET SNAPSHOT</small><h4 id="daily-snapshot-title-${escapeHtml(entry.id)}">Số liệu khóa cuối phiên</h4></div>
              <span>${entry.metrics.length} chỉ báo</span>
            </div>
            <div class="daily-snapshot-list">
              ${entry.metrics.map((metric) => {
                const stateMeta = marketSnapshotStateMeta(metric.snapshotState, metric.direction, metric.tone);
                const tone = dailyToneClass(metric.tone || stateMeta.tone);
                return `
                  <article class="daily-snapshot-row ${dailyToneCssClass(tone)}">
                    <div class="daily-snapshot-label">
                      <span>${escapeHtml(metric.label)}</span>
                      <i class="daily-direction ${dailyToneCssClass(stateMeta.tone)}" aria-label="${escapeHtml(stateMeta.label)}"><b aria-hidden="true">${escapeHtml(stateMeta.symbol)}</b>${escapeHtml(stateMeta.label)}</i>
                    </div>
                    <strong class="daily-snapshot-value">${dailySemanticPartsHtml(metric.valueParts, metric.value, tone)}</strong>
                    <small>${dailySemanticPartsHtml(metric.changeParts, metric.change, stateMeta.tone)}</small>
                  </article>`;
              }).join("")}
            </div>
          </aside>
        </div>
      </header>

      <section class="daily-action-panel" aria-labelledby="daily-action-title-${escapeHtml(entry.id)}">
        <div class="daily-action-heading">
          <div><small>KẾ HOẠCH TÁC NGHIỆP</small><h4 id="daily-action-title-${escapeHtml(entry.id)}">Điều kiện → hành động</h4></div>
          <span>${entry.playbook.length} kịch bản đã khóa</span>
        </div>
        <div class="daily-action-list">${entry.playbook.map((item, index) => {
          const action = dailyActionMeta(item);
          return `
            <article class="daily-action-row ${action.tone}">
              <div class="daily-action-signal"><span>${action.label}</span><small>${String(index + 1).padStart(2, "0")}</small></div>
              <div class="daily-action-condition"><small>KHI</small><p>${escapeHtml(item.if)}</p></div>
              <div class="daily-action-decision"><small>THÌ</small><p>${escapeHtml(item.then)}</p></div>
            </article>`;
        }).join("")}</div>
      </section>

      <details class="daily-evidence">
        <summary>
          <span class="daily-evidence-icon"><svg><use href="#i-shield"></use></svg></span>
          <span class="daily-evidence-label"><strong>Dữ liệu, phương pháp và ${entry.sources.length} nguồn kiểm chứng</strong><small>Bối cảnh phiên • mốc kỹ thuật • sai khác dữ liệu</small></span>
          <span class="daily-evidence-toggle" aria-hidden="true">+</span>
        </summary>
        <div class="daily-evidence-body">
          ${entry.brief?.thesis && entry.thesis !== entry.brief.thesis ? `
            <section class="daily-full-narrative">
              <div><small>LUẬN GIẢI ĐẦY ĐỦ</small><h5>Diễn biến và hàm ý của phiên</h5></div>
              <p>${escapeHtml(entry.thesis)}</p>
            </section>` : ""}
          <div class="daily-evidence-grid">
            <section class="daily-evidence-panel">
              <div class="daily-evidence-heading"><small>01 • BỐI CẢNH THỊ TRƯỜNG</small><h5>Bối cảnh và dòng tiền</h5></div>
              <ul class="daily-backdrop-list">${entry.backdrop.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
              <p class="daily-focus"><svg><use href="#i-chart"></use></svg>${escapeHtml(entry.focus)}</p>
            </section>
            <section class="daily-evidence-panel">
              <div class="daily-evidence-heading"><small>02 • CÁC MỐC QUAN TRỌNG</small><h5>Mốc kỹ thuật đã khóa</h5></div>
              <div class="daily-levels">${entry.levels.map((item) => `
                <article><span>${escapeHtml(item.label)}</span><strong>${escapeHtml(item.value)}</strong><p>${escapeHtml(item.note)}</p></article>`).join("")}</div>
            </section>
          </div>
          <div class="daily-method-row">
            <div class="daily-data-integrity">
              <span>ĐỘ TIN CẬY DỮ LIỆU</span>
              <strong class="${dailyToneCssClass(brief.integrity.tone)}">${escapeHtml(brief.integrity.label)}</strong>
              <small>${escapeHtml(entry.dataStatus)}</small>
            </div>
            ${inference ? `<div class="daily-inference"><svg><use href="#i-shield"></use></svg><p><strong>Phương pháp và giới hạn dữ liệu</strong>${escapeHtml(inference)}</p></div>` : ""}
            <div class="daily-sources"><span>Nguồn kiểm chứng</span><div>${entry.sources.map((item) => `<a href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">${escapeHtml(item.label)} ↗</a>`).join("")}</div></div>
          </div>
        </div>
      </details>

      <footer class="daily-quick-footer">
        <p class="daily-disclaimer"><svg><use href="#i-shield"></use></svg><span>${DAILY_DISCLAIMER}</span></p>
        <nav class="daily-next-actions" aria-label="Đi tiếp từ nhận định thị trường">
          <a href="#action-radar">Xem bảng ưu tiên <svg><use href="#i-arrow"></use></svg></a>
          <a href="#research">Mở thư viện báo cáo <svg><use href="#i-arrow"></use></svg></a>
        </nav>
      </footer>`;
  };

  const statusText = {
    all: "Tất cả trạng thái",
    buy: "CÓ MUA (theo báo cáo)",
    wait: "CHỜ / THEO DÕI",
    avoid: "TRÁNH MUA MỚI",
    reject: "LOẠI",
    unreported: "Chưa có PDF"
  };

  const actionDistance = (item) => distanceToTrigger(item?.close, item?.action);

  const actionTriggerText = (action) => {
    const trigger = triggerDisplayModel(action);
    if (!trigger) return "—";
    if (trigger.kind === "range") return `${number(trigger.low)}–${number(trigger.high)}`;
    if (trigger.kind === "at-or-below") return `≤ ${number(trigger.price)}`;
    return `≥ ${number(trigger.price)}`;
  };

  const riskScenario = (action) => {
    const zone = triggerDisplayModel(action);
    if (zone?.kind !== "range" || !Number.isFinite(action.stop) || action.stop <= 0) return "";
    const risk = zone.high - action.stop;
    if (risk <= 0) return "Không tính R/R vì stop không thấp hơn cận trên vùng mua.";
    const parts = [`Giả định vào tại cận trên ${number(zone.high)}, stop ${number(action.stop)} (rủi ro ${decimal(100 * risk / zone.high, 2)}%).`];
    if (Array.isArray(action.targets)) action.targets.forEach((target, index) => {
      if (Number.isFinite(target) && target > zone.high) parts.push(`T${index + 1} ${number(target)} = ${decimal((target - zone.high) / risk, 2)}R.`);
    });
    if (zone.low <= action.stop) parts.push("Stop nằm trong vùng mua. Không áp dụng phép tính này cho giá vào bằng hoặc thấp hơn stop.");
    parts.push("Minh họa trước phí và thuế, không phải tín hiệu mua.");
    return parts.join(" ");
  };

  const priorityUniverse = buildPriorityUniverse(coverage, priorityContext);
  const priorityRank = new Map(priorityUniverse.map((item, index) => [item.ticker, index + 1]));

  const relationLabel = (item) => priorityRelationLabel(item);

  const currentUpside = (item) => {
    const report = latestByTicker.get(item.ticker);
    const base = valuationBase(report, item.action);
    return Number.isFinite(base) && Number.isFinite(item.close) ? ((base / item.close) - 1) * 100 : null;
  };

  const reportQuote = (report) => {
    if (report.reportType !== "trading") {
      const coverageQuote = coverageByTicker.get(report.ticker);
      if (coverageQuote) return coverageQuote;
    }
    return {
      ticker: report.ticker,
      close: report.marketPrice,
      priceDate: report.marketPriceDate || report.date,
      changePct: null,
      action: report.reportType === "trading"
        ? { zoneLow: report.tradeZoneLow, zoneHigh: report.tradeZoneHigh, basisDate: report.date, recommendation: report.recommendation }
        : report.action
    };
  };

  const reportAction = (report, quote = reportQuote(report)) => report.reportType === "trading"
    ? { zoneLow: report.tradeZoneLow, zoneHigh: report.tradeZoneHigh, basisDate: report.date, recommendation: report.recommendation }
    : quote?.action || report.action;

  const reportUpside = (report, quote = reportQuote(report)) => {
    if (report.reportType === "trading") return null;
    const base = valuationBase(report, quote?.action);
    return Number.isFinite(base) && Number.isFinite(quote?.close) ? ((base / quote.close) - 1) * 100 : null;
  };

  let toastTimer;
  const toast = (message) => {
    clearTimeout(toastTimer);
    refs.toast.textContent = message;
    refs.toast.hidden = false;
    toastTimer = setTimeout(() => { refs.toast.hidden = true; }, 2800);
  };

  const saveWatchlist = () => {
    try { localStorage.setItem("xltvs-watchlist-v1", JSON.stringify([...state.watchlist])); }
    catch { toast("Không thể lưu watchlist trên trình duyệt. Thay đổi chỉ có hiệu lực trên trang này."); }
  };

  const latestReports = [...latestByTicker.values()].sort((a, b) => b.date.localeCompare(a.date));

  const updateCounts = () => {
    const sectors = new Set([...coverage, ...reports].map((item) => item.sector));
    const pricedCount = coverage.filter((item) => Number.isFinite(item.close) && item.priceDate).length;
    const supplementalCount = coverage.filter((item) => item.priceDate !== source.meta.updated).length;
    const dottedUpdated = date(source.meta.updated).replaceAll("/", ".");
    document.querySelectorAll("[data-role='report-count'],[data-role='report-tab-count']").forEach((el) => { el.textContent = reports.length; });
    document.querySelectorAll("[data-role='coverage-count'],[data-role='coverage-tab-count']").forEach((el) => { el.textContent = coverage.length; });
    document.querySelectorAll("[data-role='sector-count']").forEach((el) => { el.textContent = sectors.size; });
    document.querySelectorAll("[data-role='latest-report-count']").forEach((el) => { el.textContent = latestReports.length; });
    document.querySelectorAll("[data-role='priced-count']").forEach((el) => { el.textContent = pricedCount; });
    document.querySelectorAll("[data-role='supplemental-price-count']").forEach((el) => { el.textContent = supplementalCount; });
    document.querySelectorAll("[data-role='coverage-eod-label']").forEach((el) => { el.textContent = `Action Radar • EOD ${dottedUpdated}`; });
    document.querySelectorAll("[data-role='coverage-lock-label']").forEach((el) => { el.textContent = `Giá khóa ${dottedUpdated.slice(0, 5)}`; });
    updateWatchlistCounts();
  };

  const updateWatchlistCounts = () => {
    document.querySelectorAll("[data-role='watchlist-count'],[data-role='watchlist-tab-count']").forEach((el) => { el.textContent = state.watchlist.size; });
  };

  const actionTableHeader = () => `<thead><tr>
    <th class="action-col-reference" scope="col">Hạng / mã / trạng thái</th>
    <th class="action-col-price" scope="col">Giá đóng cửa</th>
    <th class="action-col-zone" scope="col">Vùng mua đã khóa</th>
    <th class="action-col-distance" scope="col">Khoảng cách</th>
    <th class="action-col-valuation" scope="col">Định giá cơ sở</th>
    <th class="action-col-upside upside-header" scope="col">Upside tới định giá cơ sở</th>
    <th class="action-col-source" scope="col">Nguồn</th>
  </tr></thead>`;

  let actionChromeRaf = 0;
  const updateActionTableChrome = () => {
    actionChromeRaf = 0;
    const wrap = refs.actionTable;
    const stickyRoot = refs.actionStickyHeader;
    const table = wrap?.querySelector(".action-table");
    if (!wrap || !stickyRoot || !table) return;

    const wrapRect = wrap.getBoundingClientRect();
    const tableRect = table.getBoundingClientRect();
    const headRect = table.tHead?.getBoundingClientRect();
    const stickyViewport = stickyRoot.querySelector(".action-sticky-scroll");
    const rootHeaderHeight = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 0;
    const stickyHeight = headRect?.height || stickyRoot.querySelector("thead")?.getBoundingClientRect().height || 0;
    const stickyActive = Boolean(headRect)
      && headRect.bottom <= rootHeaderHeight
      && tableRect.bottom > rootHeaderHeight + stickyHeight;

    stickyRoot.hidden = !stickyActive;
    if (stickyActive) {
      stickyRoot.style.left = `${wrapRect.left}px`;
      stickyRoot.style.width = `${wrapRect.width}px`;
      if (stickyViewport) stickyViewport.scrollLeft = wrap.scrollLeft;
    }

    if (refs.actionScrollCue) {
      const hasOverflow = wrap.scrollWidth > wrap.clientWidth + 2;
      const canScrollRight = wrap.scrollLeft + wrap.clientWidth < wrap.scrollWidth - 2;
      refs.actionScrollCue.hidden = !(hasOverflow && canScrollRight);
    }
  };

  const queueActionTableChromeUpdate = () => {
    if (actionChromeRaf) return;
    actionChromeRaf = requestAnimationFrame(updateActionTableChrome);
  };

  const renderActionStickyHeader = () => {
    if (!refs.actionStickyHeader) return;
    refs.actionStickyHeader.innerHTML = `<div class="action-sticky-scroll"><table class="action-table action-table-sticky" aria-hidden="true">${actionTableHeader()}</table></div>`;
    queueActionTableChromeUpdate();
  };

  const renderActionRadar = () => {
    const exclusions = coverage.filter((item) => item.action?.eligibility && item.action.eligibility !== "active");
    const sourcedPrices = coverage.filter((item) => Number.isFinite(item.close) && item.priceDate).length;
    const supplementalPrices = coverage.filter((item) => item.priceDate !== source.meta.updated).length;
    if (refs.prioritySummary) refs.prioritySummary.innerHTML = `
      <div><span>Mã đủ điều kiện xếp hạng</span><strong>${priorityUniverse.length}</strong><small>Entry mới • chưa có vị thế mở • không hard veto</small></div>
      <div><span>Ưu tiên gần nhất</span><strong>${escapeHtml(priorityUniverse[0]?.ticker || "—")}</strong><small>${priorityUniverse[0] ? escapeHtml(relationLabel(priorityUniverse[0])) : "—"}</small></div>
      <div><span>Giá có ngày nguồn</span><strong>${sourcedPrices}/${coverage.length}</strong><small>${supplementalPrices ? `${supplementalPrices} mã theo ngày giá ghi trong PDF mới` : `Đủ dữ liệu EOD phiên ${date(source.meta.updated)}`}</small></div>
      <div><span>Veto / cần đánh giá lại</span><strong>${exclusions.length}</strong><small>Không đưa vào nhóm ưu tiên</small></div>`;

    if (refs.priorityGrid) refs.priorityGrid.innerHTML = priorityUniverse.slice(0, 3).map((item, index) => {
      const action = item.action;
      const distance = actionDistance(item);
      const upside = currentUpside(item);
      const report = item.reportId ? reportById.get(item.reportId) : null;
      const relation = priorityRelationDescription(item, number, decimal);
      return `<article class="priority-card priority-${index + 1}">
        <div class="priority-rank"><span>ƯU TIÊN</span><strong>${String(index + 1).padStart(2, "0")}</strong></div>
        <div class="priority-card-main">
          <div class="priority-card-head"><div><strong class="priority-code">${escapeHtml(item.ticker)}</strong><small>${escapeHtml(item.exchange)} • ${escapeHtml(item.sector)}</small></div><span class="priority-state ${escapeHtml(distance.relation)}">${escapeHtml(relationLabel(item))}</span></div>
          <p class="priority-company">${escapeHtml(item.company)}</p>
          <div class="priority-metrics">
            <div><span>Đóng cửa ${date(item.priceDate)}</span><strong>${number(item.close)}</strong><small class="${marketTone(item.changePct)}">${signedPercent(item.changePct)}</small></div>
            <div><span>Vùng mua đã khóa</span><strong>${actionTriggerText(action)}</strong><small>${date(action.basisDate)}</small></div>
            <div><span>Upside tới định giá cơ sở</span><strong>${Number.isFinite(upside) ? signedPercent(upside) : "—"}</strong><small>${report ? "theo PDF mới nhất" : "theo phân tích đã khóa"}</small></div>
          </div>
          <div class="priority-distance"><div style="--progress:${Math.max(4, Math.min(100, 100 - distance.value * 2))}%"><span></span></div><p><strong>${escapeHtml(relation)}</strong>${escapeHtml(action.condition)}</p></div>
          <div class="priority-actions">${report ? `<button type="button" data-action="open-report" data-id="${escapeHtml(report.id)}">Mở hồ sơ định giá</button>` : `<button type="button" data-action="focus-ticker" data-ticker="${escapeHtml(item.ticker)}">Xem trong Coverage</button>`}<a href="${escapeHtml(item.priceSource)}" target="_blank" rel="noreferrer">Nguồn giá ↗</a></div>
        </div>
      </article>`;
    }).join("");

    const actionPage = paginateItems(priorityUniverse, state.actionPage, state.actionPageSize);
    if (state.actionPage !== actionPage.page) {
      state.actionPage = actionPage.page;
      syncNavigationUrl();
    }

    if (refs.actionTable) refs.actionTable.innerHTML = `<table class="action-table">
      <caption class="sr-only">Vùng mua tham khảo, dữ liệu EOD phiên ${date(source.meta.updated)}, xếp theo khoảng cách tới vùng hành động.</caption>
      ${actionTableHeader()}
      <tbody>${actionPage.items.map((item, pageIndex) => {
        const index = actionPage.start + pageIndex;
        const action = item.action;
        const distance = actionDistance(item);
        const report = latestByTicker.get(item.ticker);
        const base = valuationBase(report, action);
        const upside = Number.isFinite(base) && Number.isFinite(item.close) ? ((base / item.close) - 1) * 100 : null;
        const upsideTone = !Number.isFinite(upside) ? "neutral" : upside > 0 ? "positive" : upside < 0 ? "negative" : "neutral";
        const upsideLabel = !Number.isFinite(upside) ? "Chưa đủ dữ liệu" : upside > 0 ? "Dư địa so với giá đóng cửa" : upside < 0 ? "Giá đóng cửa cao hơn định giá cơ sở" : "Bằng định giá cơ sở";
        const distanceText = priorityDistanceText(item, decimal);
        const detailId = `action-detail-${index + 1}`;
        const sourceLinks = `<div class="action-source-links"><a href="${escapeHtml(item.priceSource)}" target="_blank" rel="noreferrer">Giá ↗</a>${item.priceSourceSecondary ? `<a href="${escapeHtml(item.priceSourceSecondary)}" target="_blank" rel="noreferrer">Đối chiếu ↗</a>` : ""}${report ? `<a href="${escapeHtml(report.file)}" target="_blank" rel="noreferrer">PDF ↗</a>` : `<span>PDF chưa tải</span>`}</div>`;
        return `<tr class="action-data-row">
          <td class="action-col-reference" data-label="Hạng / mã / trạng thái">
            <div class="action-reference">
              <span class="table-rank">${String(index + 1).padStart(2, "0")}</span>
              <div class="action-reference-copy"><strong class="table-ticker">${escapeHtml(item.ticker)}</strong><span class="table-status">${escapeHtml(action.recommendation)}</span></div>
              <button class="action-detail-toggle" type="button" data-action="toggle-action-details" data-ticker="${escapeHtml(item.ticker)}" aria-expanded="false" aria-controls="${detailId}" aria-label="Mở chi tiết ${escapeHtml(item.ticker)}"><span aria-hidden="true">⌄</span></button>
            </div>
          </td>
          <td class="action-col-price" data-label="Giá đóng cửa"><strong>${number(item.close)}</strong><span>${date(item.priceDate)} • <i class="${marketTone(item.changePct)}">${signedPercent(item.changePct)}</i></span>${item.priceNote ? `<em>${escapeHtml(item.priceNote)}</em>` : ""}</td>
          <td class="action-col-zone" data-label="Vùng mua đã khóa"><strong>${actionTriggerText(action)}</strong><span>Khóa ${date(action.basisDate)}</span></td>
          <td class="action-col-distance" data-label="Khoảng cách"><strong class="distance-${escapeHtml(distance.relation)}">${escapeHtml(distanceText)}</strong><span>${escapeHtml(relationLabel(item))}</span></td>
          <td class="action-col-valuation" data-label="Định giá cơ sở"><strong>${number(base)}</strong><span>đồng/cp</span></td>
          <td class="action-col-upside upside-cell upside-${upsideTone}" data-label="Upside tới định giá cơ sở"><strong>${Number.isFinite(upside) ? signedPercent(upside) : "—"}</strong><span>${escapeHtml(upsideLabel)}</span></td>
          <td class="action-col-source" data-label="Nguồn">${sourceLinks}</td>
        </tr>
        <tr class="action-detail-row" id="${detailId}" hidden>
          <td colspan="7">
            <div class="action-detail-grid">
              <div class="action-detail-status"><span>Trạng thái / chiến thuật</span><strong>${escapeHtml(action.recommendation)}</strong></div>
              <div><span>Định giá cơ sở</span><strong>${number(base)} đồng/cp</strong></div>
              <div><span>Ngày khóa vùng</span><strong>${date(action.basisDate)}</strong></div>
              <div><span>Ngày giá EOD</span><strong>${date(item.priceDate)}</strong></div>
              <div class="action-detail-sources"><span>Nguồn kiểm chứng</span>${sourceLinks}</div>
            </div>
          </td>
        </tr>`;
      }).join("")}</tbody>
    </table>`;

    renderActionStickyHeader();

    renderDataPagination({
      root: refs.actionPagination,
      scope: "action",
      model: actionPage,
      pageSizes: ACTION_PAGE_SIZES,
      unitLabel: "mã",
      ariaLabel: "Phân trang Vùng mua tham khảo"
    });

    if (refs.exclusionList) refs.exclusionList.innerHTML = exclusions.map((item) => {
      const tag = item.action.eligibility === "veto" ? "HARD VETO" : item.action.eligibility === "invalidated" ? "SETUP VÔ HIỆU" : "CẦN LÀM MỚI";
      return `<article><div><strong>${escapeHtml(item.ticker)}</strong><span>${escapeHtml(tag)}</span></div><p>${escapeHtml(item.action.recommendation)} • ${escapeHtml(item.action.condition)}</p><small>${number(item.close)} đồng/cp • ${date(item.priceDate)}</small></article>`;
    }).join("");
  };

  const LEDGER_REASON_LABELS = {
    target: "ĐẠT TARGET",
    stoploss: "STOPLOSS",
    zone_floor_break: "THỦNG CẬN DƯỚI VÙNG MUA",
    invalidation: "LUẬN ĐIỂM VÔ HIỆU",
    risk_reduction: "GIẢM RỦI RO",
    manual: "ĐÓNG CHỦ ĐỘNG"
  };

  const ledgerReason = (value) => LEDGER_REASON_LABELS[value] || (value ? String(value).toLocaleUpperCase("vi") : "CHƯA GHI NHẬN");

  const lockedActionLabel = (value) => {
    const trigger = triggerDisplayModel(value);
    if (!trigger) return "Điều kiện —";
    if (trigger.kind === "range") return `Vùng ${number(trigger.low)}–${number(trigger.high)}`;
    if (trigger.kind === "at-or-below") return `Ngưỡng ≤ ${number(trigger.price)}`;
    return `Ngưỡng ≥ ${number(trigger.price)}`;
  };

  const renderLedgerEvent = (event) => {
    const label = event.type === "activated"
      ? event.mode === "automatic-eod" ? "KÍCH HOẠT TỰ ĐỘNG" : "KÍCH HOẠT XÁC NHẬN"
      : event.type === "partial_exit" ? `CHỐT ${decimal(Number(event.portionPct), 0)}%` : "ĐÓNG VỊ THẾ";
    const detail = event.type === "activated"
      ? `${lockedActionLabel(event)} đã khóa`
      : ledgerReason(event.reason);
    return `<li>
      <span class="ledger-event-marker"></span>
      <div><strong>${escapeHtml(label)}</strong><small>${date(event.date)} • ${number(event.price)} đồng/cp</small><p>${escapeHtml(detail)}${event.note ? ` • ${escapeHtml(event.note)}` : ""}</p></div>
      ${event.sourceUrl ? `<a href="${escapeHtml(event.sourceUrl)}" target="_blank" rel="noreferrer">Nguồn ↗</a>` : ""}
    </li>`;
  };

  const renderPositionLedger = () => {
    if (!refs.ledgerSummary || !refs.ledgerContent) return;
    const projection = ledgerProjection;
    const openPositions = projection.positions.filter((position) => position.status !== "closed");
    const closedPositions = projection.positions.filter((position) => position.status === "closed");
    const activeTickers = new Set(openPositions.map((position) => position.ticker));
    const pendingCandidates = coverage.filter((item) => item.action?.eligibility === "active"
      && actionDistance(item)?.relation === "inside"
      && !activeTickers.has(item.ticker));
    const automation = tradeLedgerSource.meta?.automation || {};
    const automationReady = tradeLedgerSource.meta?.schemaVersion === 2 && automation.enabled === true;

    if (refs.ledgerAsOf) refs.ledgerAsOf.textContent = `Giá theo dõi khóa EOD ${date(source.meta.updated)}`;
    document.querySelectorAll("[data-role='ledger-baseline-at']").forEach((item) => { item.textContent = date(automation.baselineDate); });

    refs.ledgerSummary.innerHTML = `
      <div><span>Vị thế đang theo dõi</span><strong>${openPositions.length}</strong><small>Gồm đang mở và chốt một phần</small></div>
      <div><span>Trong vùng • chưa kích hoạt</span><strong>${pendingCandidates.length}</strong><small>Không có chuyển trạng thái hợp lệ để hồi tố</small></div>
      <div><span>Lịch sử đã đóng</span><strong>${closedPositions.length}</strong><small>Không xóa giao dịch âm</small></div>
      <div><span>Bộ xử lý tự động</span><strong class="ledger-auto-state ${automationReady ? "is-ready" : "is-off"}">${automationReady ? "ĐÃ BẬT" : "TẠM DỪNG"}</strong><small>Kích hoạt + đóng vị thế • EOD ${date(automation.lastEvaluatedAt)}</small></div>`;

    document.querySelectorAll("[data-ledger-tab]").forEach((button) => {
      const selected = button.dataset.ledgerTab === state.ledgerTab;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected) refs.ledgerContent.setAttribute("aria-labelledby", button.id);
    });
    document.querySelectorAll("[data-role='ledger-open-count']").forEach((item) => { item.textContent = openPositions.length; });
    document.querySelectorAll("[data-role='ledger-closed-count']").forEach((item) => { item.textContent = closedPositions.length; });

    if (refs.ledgerPending) {
      refs.ledgerPending.hidden = pendingCandidates.length === 0;
      refs.ledgerPending.innerHTML = pendingCandidates.length
        ? `<strong>TRONG VÙNG — KHÔNG HỒI TỐ</strong><span>${pendingCandidates.map((item) => escapeHtml(item.ticker)).join(" • ")} đang nằm trong vùng nhưng chưa có chuyển trạng thái EOD hợp lệ từ ngoài vào trong.</span>`
        : "";
    }

    if (refs.ledgerIssues) {
      refs.ledgerIssues.hidden = projection.issues.length === 0 && automationReady;
      refs.ledgerIssues.textContent = projection.issues.length
        ? `Tạm dừng hiển thị ${projection.issues.length} sự kiện không hợp lệ; cần kiểm tra sổ dữ liệu.`
        : automationReady ? "" : "Bộ xử lý EOD đang tạm dừng; không phát sinh kích hoạt tự động.";
    }

    const positions = state.ledgerTab === "closed" ? closedPositions : openPositions;
    if (!positions.length) {
      const isOpen = state.ledgerTab === "open";
      refs.ledgerContent.innerHTML = `<div class="ledger-empty" role="status">
        <svg><use href="#i-shield"></use></svg>
        <strong>${isOpen ? "Chưa có vị thế tham chiếu được kích hoạt" : "Chưa có vị thế nào đã đóng"}</strong>
        <p>${isOpen
          ? `Bộ xử lý đã quét đến EOD ${date(automation.lastEvaluatedAt)}; sổ không hồi tố tín hiệu từ đồ thị hoặc dữ liệu quá khứ.`
          : "Lịch sử sẽ xuất hiện khi một vị thế được đóng bằng sự kiện có ngày, giá và lý do rõ ràng."}</p>
        ${isOpen ? `<a href="#action-radar">Xem các mã đang chờ trong Action Radar <svg><use href="#i-arrow"></use></svg></a>` : ""}
      </div>`;
      return;
    }

    refs.ledgerContent.innerHTML = `<div class="ledger-table-wrap"><table class="ledger-table">
      <thead><tr><th>Mã</th><th>Ngày kích hoạt</th><th>Giá kích hoạt</th><th>Giá theo dõi / chốt BQ</th><th>Hiệu suất</th><th>Stop</th><th>Target</th><th>Trạng thái vị thế</th></tr></thead>
      ${positions.map((position) => {
        const isClosed = position.status === "closed";
        const trackedPrice = isClosed ? position.averageExitPrice : position.currentPrice;
        const trackedDate = isClosed ? position.closedAt : position.currentPriceDate;
        const statusLabel = isClosed ? "ĐÃ ĐÓNG" : position.status === "partial" ? "CHỐT 1 PHẦN" : "ĐANG MỞ";
        const statusDetail = isClosed
          ? `${date(position.closedAt)} • ${ledgerReason(position.closeReason)}`
          : position.monitoringState === "stop-alert"
            ? "GIÁ EOD CHẠM/DƯỚI STOP • HỆ THỐNG PHẢI ĐÓNG TỰ ĐỘNG"
            : position.monitoringState === "zone-floor-alert"
              ? "GIÁ EOD DƯỚI CẬN DƯỚI VÙNG MUA • HỆ THỐNG PHẢI ĐÓNG TỰ ĐỘNG"
              : position.monitoringState === "target-alert"
                ? "GIÁ EOD ĐẠT/VƯỢT TARGET • HỆ THỐNG PHẢI ĐÓNG TỰ ĐỘNG"
                : position.status === "partial" ? `Còn lại ${percentOfPosition(position.remainingFraction)}` : "Chưa phát sinh sự kiện chốt";
        const statusAlert = ["stop-alert", "zone-floor-alert", "target-alert"].includes(position.monitoringState);
        const performanceNote = isClosed
          ? "Đã hiện thực hóa"
          : position.status === "partial" ? "Phần đã chốt + phần còn mở" : "Chưa hiện thực hóa";
        const targets = position.targets.length ? position.targets.map(number).join(" / ") : "—";
        return `<tbody class="ledger-position">
          <tr>
            <td data-label="Mã"><strong class="ledger-ticker">${escapeHtml(position.ticker)}</strong><span>${escapeHtml(position.tradeId)}</span></td>
            <td data-label="Ngày kích hoạt"><strong>${date(position.activatedAt)}</strong><span>${position.activationMode === "automatic-eod" ? "Tự động theo EOD" : "Xác nhận thủ công"}</span></td>
            <td data-label="Giá kích hoạt"><strong>${number(position.activationPrice)}</strong><span>${escapeHtml(lockedActionLabel(position))}</span></td>
            <td data-label="${isClosed ? "Giá chốt bình quân" : "Giá theo dõi"}"><strong>${number(trackedPrice)}</strong><span>${date(trackedDate)}${!isClosed && position.currentPriceSource ? ` • <a href="${escapeHtml(position.currentPriceSource)}" target="_blank" rel="noreferrer">Nguồn ↗</a>` : ""}</span></td>
            <td class="ledger-performance ${marketTone(position.performancePct)}" data-label="Hiệu suất"><strong>${signedPercent(position.performancePct)}</strong><span>${escapeHtml(performanceNote)}</span></td>
            <td data-label="Stop"><strong>${number(position.stop)}</strong><span>${position.stop ? "Mốc đã khóa" : "Chưa có dữ liệu"}</span></td>
            <td data-label="Target"><strong>${escapeHtml(targets)}</strong><span>${position.targets.length ? "Mốc đã khóa" : "Chưa có dữ liệu"}</span></td>
            <td data-label="Trạng thái vị thế"><span class="ledger-status ledger-status-${escapeHtml(position.status)}">${escapeHtml(statusLabel)}</span><small class="${statusAlert ? "ledger-monitor-alert" : ""}">${escapeHtml(statusDetail)}</small></td>
          </tr>
          <tr class="ledger-history-row"><td colspan="8"><details><summary>Xem nhật ký ${position.events.length} sự kiện</summary><ol>${position.events.map(renderLedgerEvent).join("")}</ol></details></td></tr>
        </tbody>`;
      }).join("")}
    </table></div>`;
  };

  const renderFilters = () => {
    const sectors = ["all", ...new Set([...coverage, ...reports].map((item) => item.sector))];
    if (!sectors.includes(state.sector) || !Object.prototype.hasOwnProperty.call(statusText, state.status)) {
      if (!sectors.includes(state.sector)) state.sector = "all";
      if (!Object.prototype.hasOwnProperty.call(statusText, state.status)) state.status = "all";
      syncNavigationUrl();
    }
    refs.sectorFilters.innerHTML = sectors.map((sector) => `<button type="button" data-action="set-sector" data-sector="${escapeHtml(sector)}" aria-pressed="${sector === state.sector}">${sector === "all" ? "Tất cả ngành" : escapeHtml(sector)}</button>`).join("");
    refs.statusFilters.innerHTML = Object.entries(statusText).map(([key, label]) => `<button type="button" data-action="set-status" data-status="${key}" aria-pressed="${key === state.status}">${escapeHtml(label)}</button>`).join("");
  };

  const searchKey = (value) => normalize(value).replaceAll("đ", "d").replace(/\s+/g, " ");
  const reportKeys = new Map(reports.map((r) => [r, searchKey(`${r.ticker} ${r.company} ${r.sector} ${r.recommendation} ${r.exchange}`)]));
  const coverageKeys = new Map(coverage.map((r) => [r, searchKey(`${r.ticker} ${r.company} ${r.sector} ${r.exchange}`)]));

  const reportMatches = (report, query) => {
    return (!query || reportKeys.get(report).includes(query))
      && (state.sector === "all" || report.sector === state.sector)
      && (state.status === "all" || report.status === state.status);
  };

  const coverageStatus = (item) => latestByTicker.get(item.ticker)?.status || "unreported";
  const coverageMatches = (item, query) => {
    return (!query || coverageKeys.get(item).includes(query))
      && (state.sector === "all" || item.sector === state.sector)
      && (state.status === "all" || coverageStatus(item) === state.status)
      && (state.tab !== "watchlist" || state.watchlist.has(item.ticker));
  };

  const sortReports = (items) => [...items].sort((a, b) => {
    if (state.sort === "priority") {
      const ar = priorityRank.get(a.ticker) ?? 999;
      const br = priorityRank.get(b.ticker) ?? 999;
      return ar - br || b.date.localeCompare(a.date);
    }
    if (state.sort === "ticker") return a.ticker.localeCompare(b.ticker);
    if (state.sort === "sector") return a.sector.localeCompare(b.sector, "vi") || a.ticker.localeCompare(b.ticker);
    if (state.sort === "base-desc") return (b.baseValue || -1) - (a.baseValue || -1);
    return b.date.localeCompare(a.date);
  });

  const sortCoverage = (items) => [...items].sort((a, b) => {
    if (state.sort === "priority") {
      const ar = priorityRank.get(a.ticker) ?? 999;
      const br = priorityRank.get(b.ticker) ?? 999;
      return ar - br || a.ticker.localeCompare(b.ticker);
    }
    if (state.sort === "sector") return a.sector.localeCompare(b.sector, "vi") || a.ticker.localeCompare(b.ticker);
    if (state.sort === "newest") {
      const ad = latestByTicker.get(a.ticker)?.date || "0000-00-00";
      const bd = latestByTicker.get(b.ticker)?.date || "0000-00-00";
      return bd.localeCompare(ad) || a.ticker.localeCompare(b.ticker);
    }
    return a.ticker.localeCompare(b.ticker);
  });

  const reportVisual = (report, placement = "card") => {
    const visual = report.visual;
    if (!visual?.src || !visual?.sourceUrl) return "";
    const label = visual.kind === "illustration" ? "Minh họa ngành" : visual.kind === "report-cover" ? "Bìa báo cáo" : "Ảnh hoạt động";
    const sourceTitle = `${visual.kind === "report-cover" ? "Nguồn bìa" : "Nguồn ảnh"}: ${visual.sourceLabel || report.company}`;
    const loading = placement === "dialog" ? "eager" : "lazy";
    const fetchPriority = placement === "dialog" ? "high" : "auto";
    return `<figure class="report-visual report-visual-${escapeHtml(placement)} ${visual.kind === "illustration" ? "is-illustration" : visual.kind === "report-cover" ? "is-report-cover" : ""}">
      <a href="${escapeHtml(visual.sourceUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(`${visual.caption}. ${sourceTitle}`)}" title="${escapeHtml(sourceTitle)}" data-image-fallback="${escapeHtml(report.ticker)}">
        <img src="${escapeHtml(visual.src)}" alt="${escapeHtml(visual.alt || visual.caption)}" width="960" height="540" loading="${loading}" decoding="async" fetchpriority="${fetchPriority}">
        <span class="report-visual-label">${escapeHtml(label)}</span>
      </a>
      ${placement === "dialog" ? `<figcaption><span>${escapeHtml(visual.caption)}</span><a href="${escapeHtml(visual.sourceUrl)}" target="_blank" rel="noopener noreferrer">Nguồn: ${escapeHtml(visual.sourceLabel || report.company)} ↗</a></figcaption>` : ""}
    </figure>`;
  };

  const reportCard = (report) => {
    const isTrading = report.reportType === "trading";
    const watched = state.watchlist.has(report.ticker);
    const compared = state.compare.has(report.id);
    const quote = reportQuote(report);
    const action = reportAction(report, quote);
    const quoteWithAction = { ...quote, action };
    const rank = isTrading ? null : priorityRank.get(report.ticker);
    const distance = actionDistance(quoteWithAction);
    const upside = reportUpside(report, quote);
    const metricMarkup = isTrading
      ? `<div class="card-metric market"><span>Giá tham chiếu ${date(quote?.priceDate)}</span><strong>${number(quote?.close)}</strong><small class="neutral">Phiên sáng</small></div>
          <div class="card-metric emphasis"><span>Mục tiêu kỹ thuật</span><strong>${number(report.targetLow)}–${number(report.targetHigh)}</strong><small>Không phải giá trị cơ sở</small></div>`
      : `<div class="card-metric market"><span>Đóng cửa ${date(quote?.priceDate)}</span><strong>${number(quote?.close)}</strong><small class="${marketTone(quote?.changePct)}">${signedPercent(quote?.changePct)}</small></div>
          <div class="card-metric emphasis"><span>${escapeHtml(valueLabel(report))}</span><strong>${number(report.baseValue)}</strong><small>${Number.isFinite(upside) ? `${signedPercent(upside)} từ giá hiển thị` : "—"}</small></div>`;
    return `<article class="report-card-v4 status-${escapeHtml(report.status)} ${isTrading ? "type-trading" : "type-valuation"}">
      <div class="report-card-topline"></div>
      <div class="report-card-head">
        <div class="report-identity"><span class="ticker-mark">${escapeHtml(report.ticker)}</span><div><h3>${escapeHtml(report.edition)}</h3><p>${escapeHtml(report.sector)} • ${escapeHtml(report.exchange)}</p></div></div>
        ${reportVisual(report)}
        <div class="card-tools">
          <button class="${watched ? "active" : ""}" type="button" data-action="toggle-watch" data-ticker="${escapeHtml(report.ticker)}" aria-label="${watched ? "Bỏ khỏi" : "Thêm vào"} watchlist"><svg><use href="#i-star"></use></svg></button>
          ${isTrading ? "" : `<button class="${compared ? "active" : ""}" type="button" data-action="toggle-compare" data-id="${escapeHtml(report.id)}" aria-label="${compared ? "Bỏ khỏi" : "Thêm vào"} so sánh"><svg><use href="#i-compare"></use></svg></button>`}
        </div>
      </div>
      <div class="report-card-body">
        <div>
          <div class="report-meta-line"><span class="recommendation-label ${escapeHtml(report.status)}">${escapeHtml(report.recommendation)}</span><time datetime="${escapeHtml(report.date)}">PDF ${date(report.date)}</time></div>
          <h3 class="report-company">${escapeHtml(report.company)}</h3>
        </div>
        <div class="card-metrics">
          ${metricMarkup}
        </div>
        ${action && triggerDisplayModel(action) ? `<div class="card-action-band"><span>${isTrading ? "Vùng mua kỹ thuật" : rank ? `Ưu tiên #${rank}` : "Vùng mua"}</span><strong>${actionTriggerText(action)}</strong><small>${distance ? `${decimal(distance.value)}% • ${relationLabel(quoteWithAction)}` : "—"}</small></div>` : ""}
        <p class="report-summary">${escapeHtml(report.summary)}</p>
        <div class="report-card-actions">
          <button class="details-button" type="button" data-action="open-report" data-id="${escapeHtml(report.id)}">${isTrading ? "Chi tiết Trading Desk" : "Dashboard chi tiết"}</button>
          <a class="pdf-button" href="${escapeHtml(report.file)}" target="_blank" rel="noreferrer"><svg><use href="#i-file"></use></svg>PDF</a>
        </div>
      </div>
    </article>`;
  };

  const coverageCard = (item) => {
    const report = item.reportId ? reportById.get(item.reportId) : null;
    const watched = state.watchlist.has(item.ticker);
    const distance = actionDistance(item);
    const rank = priorityRank.get(item.ticker);
    return `<article class="coverage-card ${rank && rank <= 3 ? "is-priority" : ""}">
      <div class="coverage-card-head"><div><h3>${escapeHtml(item.ticker)}</h3><span class="exchange">${escapeHtml(item.exchange)}</span></div><button class="icon-button ${watched ? "active" : ""}" type="button" data-action="toggle-watch" data-ticker="${escapeHtml(item.ticker)}" aria-label="${watched ? "Bỏ khỏi" : "Thêm vào"} watchlist"><svg><use href="#i-star"></use></svg></button></div>
      <p>${escapeHtml(item.company)}</p><span class="sector">${escapeHtml(item.sector)}</span>
      <div class="coverage-quote"><div><span>Đóng cửa ${date(item.priceDate)}</span><strong>${number(item.close)}</strong></div><small class="${marketTone(item.changePct)}">${signedPercent(item.changePct)}</small></div>
      ${distance ? `<div class="coverage-distance"><span>${rank ? `#${rank} • ` : ""}${escapeHtml(relationLabel(item))}</span><strong>${decimal(distance.value)}%</strong></div>` : `<div class="coverage-distance muted"><span>${escapeHtml(item.action?.recommendation || "Chưa có vùng mua")}</span><strong>—</strong></div>`}
      <div class="coverage-card-actions">
        ${report ? `<button class="primary" type="button" data-action="open-report" data-id="${escapeHtml(report.id)}">${escapeHtml(report.recommendation)}</button><button type="button" data-action="toggle-compare" data-id="${escapeHtml(report.id)}">So sánh</button>` : `<button type="button" data-action="no-report">Đã phân tích • Chưa có PDF</button>`}
      </div>
    </article>`;
  };

  const renderResearch = () => {
    const panel = refs.results;
    panel.id ||= "research-panel";
    panel.setAttribute("role", "tabpanel");
    document.querySelectorAll("[data-tab]").forEach((button) => {
      const selected = button.dataset.tab === state.tab;
      button.id ||= `research-tab-${button.dataset.tab}`;
      button.tabIndex = selected ? 0 : -1;
      button.setAttribute("aria-selected", String(selected));
      button.setAttribute("aria-controls", panel.id);
      if (selected) panel.setAttribute("aria-labelledby", button.id);
    });
    const query = searchKey(state.query);
    let items;
    if (state.tab === "reports") items = sortReports(reports.filter((item) => reportMatches(item, query)));
    else items = sortCoverage(coverage.filter((item) => coverageMatches(item, query)));

    const allowedSizes = researchPageSizes(state.tab);
    state.researchPageSize = normalizePageSize(state.researchPageSize, allowedSizes, defaultResearchPageSize(state.tab));
    const pageModel = paginateItems(items, state.researchPage, state.researchPageSize);
    if (state.researchPage !== pageModel.page) {
      state.researchPage = pageModel.page;
      syncNavigationUrl();
    }

    if (state.tab === "reports") refs.results.innerHTML = pageModel.items.map(reportCard).join("");
    else refs.results.innerHTML = pageModel.items.map(coverageCard).join("");

    refs.results.classList.toggle("list-view", state.view === "list");
    refs.empty.hidden = items.length !== 0;
    refs.results.hidden = items.length === 0;
    const label = state.tab === "reports" ? "báo cáo" : state.tab === "watchlist" ? "mã trong watchlist" : "mã cổ phiếu";
    refs.summary.textContent = items.length
      ? `Hiển thị ${pageModel.start + 1}–${pageModel.end} / ${items.length} ${label} phù hợp • Trang ${pageModel.page}/${pageModel.totalPages}`
      : `0 ${label} phù hợp`;

    renderDataPagination({
      root: refs.researchPagination,
      scope: "research",
      model: pageModel,
      pageSizes: allowedSizes,
      unitLabel: label,
      ariaLabel: "Phân trang Research Terminal"
    });

    document.querySelectorAll("[data-action='set-view']").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.view === state.view)));
  };

  const updateCompareDock = () => {
    const selected = [...state.compare].map((id) => reportById.get(id)).filter(Boolean);
    refs.compareDock.hidden = selected.length === 0;
    refs.compareTickers.innerHTML = selected.map((report) => `<span class="compare-chip">${escapeHtml(report.ticker)}</span>`).join("");
    document.querySelectorAll("[data-role='compare-count']").forEach((el) => { el.textContent = selected.length; });
  };

  const setTab = (tab) => {
    state.tab = validResearchTab(tab);
    state.sort = defaultSortForTab(state.tab);
    state.researchPage = 1;
    state.researchPageSize = defaultResearchPageSize(state.tab);
    if (refs.sort) refs.sort.value = state.sort;

    renderResearch();
  };

  const focusTicker = (ticker) => {
    state.sector = state.status = "all";
    refs.search.value = state.query = ticker;
    renderFilters();
    setTab("coverage");
    syncNavigationUrl({ push: true });
    document.querySelector("#research")?.scrollIntoView({ behavior: "smooth" });
  };

  const resetFilters = () => {
    state.query = "";
    state.sector = "all";
    state.status = "all";
    state.sort = defaultSortForTab(state.tab);
    state.researchPage = 1;
    refs.search.value = "";
    refs.sort.value = state.sort;
    renderFilters();
    syncNavigationUrl({ push: true });
    renderResearch();
  };

  const toggleWatch = (ticker) => {
    if (state.watchlist.has(ticker)) {
      state.watchlist.delete(ticker);
      toast(`${ticker} đã được bỏ khỏi watchlist.`);
    } else {
      state.watchlist.add(ticker);
      toast(`${ticker} đã được thêm vào watchlist.`);
    }
    saveWatchlist();
    const button = refs.reportDialogContent.querySelector('[data-action="toggle-watch"]');
    if (button && button.dataset.ticker === ticker) {
      const watched = state.watchlist.has(ticker);
      button.setAttribute("aria-pressed", String(watched));
      button.lastChild.textContent = watched ? "Bỏ khỏi watchlist" : "Thêm watchlist";
    }
    updateWatchlistCounts();
    renderResearch();
    if (refs.watchlistDialog.open) renderWatchlistDialog();
  };

  const toggleCompare = (id) => {
    if (reportById.get(id)?.reportType === "trading") return toast("Trading Desk không được so sánh như báo cáo định giá.");
    if (state.compare.has(id)) state.compare.delete(id);
    else if (state.compare.size >= 3) return toast("Chỉ có thể so sánh tối đa 3 báo cáo.");
    else state.compare.add(id);
    renderResearch();
    updateCompareDock();
  };

  const openReport = (id) => {
    const report = reportById.get(id);
    if (!report) return;
    const isTrading = report.reportType === "trading";
    const quote = reportQuote(report);
    const action = reportAction(report, quote);
    const quoteWithAction = { ...quote, action };
    const liveGap = reportUpside(report, quote);
    const scenario = isTrading ? "" : riskScenario(action);
    const exactBase = valuationBase(report, action || {});
    const watched = state.watchlist.has(report.ticker);
    const compared = state.compare.has(report.id);
    const metrics = isTrading
      ? `<div class="dialog-metric"><span>Giá tham chiếu</span><strong>${number(report.marketPrice)}</strong><small>${date(report.marketPriceDate || report.date)} • phiên sáng</small></div>
          <div class="dialog-metric"><span>Khung giao dịch</span><strong>${escapeHtml(report.timeframe || "—")}</strong><small>Trading Desk</small></div>
          <div class="dialog-metric emphasis"><span>Vùng mua ưu tiên</span><strong>${number(report.tradeZoneLow)}–${number(report.tradeZoneHigh)}</strong><small>Có điều kiện</small></div>
          <div class="dialog-metric"><span>Stop tham khảo</span><strong>${number(report.stop)}</strong><small>Không tự động kích hoạt</small></div>
          <div class="dialog-metric emphasis"><span>Mục tiêu kỹ thuật</span><strong>${number(report.targetLow)}–${number(report.targetHigh)}</strong><small>Không phải giá trị hợp lý</small></div>
          <div class="dialog-metric"><span>Mốc breakout</span><strong>${number(report.breakout)}</strong><small>Yêu cầu xác nhận</small></div>`
      : `<div class="dialog-metric"><span>Đóng cửa ${date(quote?.priceDate)}</span><strong>${number(quote?.close)}</strong><small class="${marketTone(quote?.changePct)}">${signedPercent(quote?.changePct)}</small></div>
          <div class="dialog-metric"><span>Giá tại ngày định giá</span><strong>${number(report.marketPrice)}</strong><small>${date(report.marketPriceDate || report.date)}</small></div>
          <div class="dialog-metric emphasis"><span>${escapeHtml(valueLabel(report))}</span><strong>${number(report.baseValue)}</strong></div>
          <div class="dialog-metric"><span>Vùng giá trị hợp lý</span><strong>${number(report.rangeLow)}–${number(report.rangeHigh)}</strong></div>
          <div class="dialog-metric emphasis"><span>Upside tới định giá cơ sở</span><strong>${Number.isFinite(liveGap) ? signedPercent(liveGap) : "—"}</strong><small>${exactBase && exactBase !== report.baseValue ? `Tính theo giá trị chưa làm tròn ${number(exactBase)}` : "từ giá hiển thị có ngày nguồn"}</small></div>
          <div class="dialog-metric"><span>Vùng mua đã khóa</span><strong>${actionTriggerText(action)}</strong><small>${action?.basisDate ? date(action.basisDate) : "—"}</small></div>`;
    const condition = isTrading
      ? `Chỉ xem xét vùng ${number(report.tradeZoneLow)}–${number(report.tradeZoneHigh)} khi cấu trúc giá và dòng tiền xác nhận; stop tham khảo ${number(report.stop)}. Mục tiêu kỹ thuật không được dùng làm giá trị cơ sở.`
      : action?.condition || "Xem trong báo cáo PDF";
    refs.reportDialogContent.innerHTML = `
      <div class="report-dialog-hero">
        <div class="report-dialog-head"><div><p class="terminal-eyebrow">${isTrading ? "Trading Desk Research" : "Equity Valuation Research"} • ${escapeHtml(report.exchange)}</p><h2 class="report-dialog-code" id="report-dialog-title">${escapeHtml(report.ticker)}</h2><p class="report-dialog-company">${escapeHtml(report.company)}</p><p class="report-dialog-meta">${escapeHtml(report.sector)} • ${date(report.date)} • ${escapeHtml(report.edition)}</p></div>${reportVisual(report, "dialog")}<span class="status-badge ${escapeHtml(report.status)}">${escapeHtml(report.recommendation)}</span></div>
      </div>
      <div class="report-dialog-body">
        <div class="dialog-metrics">
          ${metrics}
        </div>
        <div class="dialog-thesis"><h3>${isTrading ? "Kịch bản giao dịch và kỷ luật" : "Luận điểm và điều kiện"}</h3><p>${escapeHtml(report.summary)}</p><dl><div><dt>Khuyến nghị gốc</dt><dd>${escapeHtml(report.recommendation)}</dd></div><div><dt>Trạng thái theo giá nguồn</dt><dd>${escapeHtml(relationLabel(quoteWithAction))}</dd></div><div><dt>Điều kiện</dt><dd>${escapeHtml(condition)}</dd></div>${scenario ? `<div><dt>Rủi ro và mục tiêu</dt><dd>${escapeHtml(scenario)}</dd></div>` : ""}<div><dt>Phương pháp</dt><dd>${escapeHtml(report.method || "Xem trong báo cáo PDF")}</dd></div></dl></div>
      </div>
      <div class="dialog-actions">
        <a class="button button-primary" href="${escapeHtml(report.file)}" target="_blank" rel="noreferrer"><svg><use href="#i-file"></use></svg>Mở báo cáo PDF</a>
        <button class="button button-secondary" type="button" aria-pressed="${watched}" data-action="toggle-watch" data-ticker="${escapeHtml(report.ticker)}"><svg><use href="#i-star"></use></svg>${watched ? "Bỏ khỏi watchlist" : "Thêm watchlist"}</button>
        ${isTrading ? "" : `<button class="button button-secondary" type="button" data-action="toggle-compare" data-id="${escapeHtml(report.id)}"><svg><use href="#i-compare"></use></svg>${compared ? "Bỏ so sánh" : "Thêm so sánh"}</button>`}
        <button class="button button-secondary" type="button" data-action="share-report" data-id="${escapeHtml(report.id)}"><svg><use href="#i-share"></use></svg>Chia sẻ</button>
      </div>`;
    refs.reportDialog.showModal();
  };

  const renderCompareDialog = () => {
    const selected = [...state.compare].map((id) => reportById.get(id)).filter((report) => report && report.reportType !== "trading");
    if (selected.length < 2) return toast("Hãy chọn ít nhất 2 báo cáo để so sánh.");
    const rows = [
      ["Doanh nghiệp", (r) => escapeHtml(r.company)],
      ["Ngày định giá", (r) => date(r.date)],
      ["Khuyến nghị", (r) => escapeHtml(r.recommendation)],
      ["Giá hiển thị có ngày nguồn", (r) => `${number(reportQuote(r)?.close)} • ${date(reportQuote(r)?.priceDate)}`],
      ["Giá tại ngày định giá", (r) => number(r.marketPrice)],
      ["Định giá cơ sở", (r) => `${escapeHtml(valueLabel(r))}: ${number(r.baseValue)}`],
      ["Vùng mua đã khóa", (r) => {
        const action = reportAction(r);
        return actionTriggerText(action);
      }],
      ["Vùng giá trị", (r) => `${number(r.rangeLow)}–${number(r.rangeHigh)}`],
      ["Phương pháp", (r) => escapeHtml(r.method || "Xem trong PDF")],
      ["Báo cáo", (r) => `<a class="text-link" href="${escapeHtml(r.file)}" target="_blank" rel="noreferrer">Mở PDF ↗</a>`]
    ];
    refs.compareContent.innerHTML = `<table class="compare-table"><thead><tr><th>Chỉ tiêu</th>${selected.map((r) => `<th><span class="compare-code">${escapeHtml(r.ticker)}</span><br><small>${escapeHtml(r.exchange)}</small></th>`).join("")}</tr></thead><tbody>${rows.map(([label, render]) => `<tr><th>${label}</th>${selected.map((r) => `<td>${render(r)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    refs.compareDialog.showModal();
  };

  const renderWatchlistDialog = () => {
    const items = coverage.filter((item) => state.watchlist.has(item.ticker));
    refs.watchlistContent.innerHTML = items.length
      ? `<div class="watchlist-grid">${items.map((item) => `<div class="watchlist-item"><div><strong>${escapeHtml(item.ticker)}</strong><span>${escapeHtml(item.company)} • ${number(item.close)} • ${date(item.priceDate)}</span></div><div>${item.reportId ? `<button type="button" data-action="open-report" data-id="${escapeHtml(item.reportId)}" aria-label="Mở báo cáo"><svg><use href="#i-file"></use></svg></button>` : ""}<button type="button" data-action="toggle-watch" data-ticker="${escapeHtml(item.ticker)}" aria-label="Bỏ khỏi watchlist"><svg><use href="#i-close"></use></svg></button></div></div>`).join("")}</div>`
      : `<div class="empty-state"><svg><use href="#i-star"></use></svg><h3>Watchlist đang trống</h3><p>Nhấn biểu tượng ngôi sao trên một mã hoặc báo cáo để lưu.</p></div>`;
  };

  const renderCommandResults = (query = "") => {
    const normalized = searchKey(query);
    const items = coverage.filter((item) => !normalized || coverageKeys.get(item).includes(normalized)).slice(0, 9);
    refs.commandResults.innerHTML = `<p class="command-group-label">${normalized ? "Kết quả tìm kiếm" : "Mã nghiên cứu"}</p>${items.map((item) => {
      const report = item.reportId ? reportById.get(item.reportId) : null;
      return `<button class="command-item" type="button" data-action="command-select" data-ticker="${escapeHtml(item.ticker)}" data-id="${escapeHtml(item.reportId || "")}"><span class="command-item-code">${escapeHtml(item.ticker)}</span><span><strong>${escapeHtml(item.company)}</strong><span>${escapeHtml(item.sector)} • ${escapeHtml(item.exchange)}</span></span><small>${report ? escapeHtml(report.recommendation) : "Chưa có PDF"}</small></button>`;
    }).join("")}${items.length ? "" : `<div class="empty-state"><h3>Không có kết quả</h3></div>`}`;
  };

  const openCommand = () => {
    refs.commandInput.value = "";
    renderCommandResults();
    refs.commandDialog.showModal();
    requestAnimationFrame(() => refs.commandInput.focus());
  };

  const shareReport = async (id) => {
    const report = reportById.get(id);
    if (!report) return;
    const url = new URL(report.file, window.location.href).href;
    const payload = { title: `Báo cáo định giá ${report.ticker}`, text: `${report.ticker} — ${report.recommendation}`, url };
    try {
      if (navigator.share) await navigator.share(payload);
      else {
        await navigator.clipboard.writeText(url);
        toast("Đã sao chép đường dẫn báo cáo.");
      }
    } catch (error) {
      if (error?.name !== "AbortError") toast("Không thể chia sẻ. Anh có thể mở PDF và sao chép đường dẫn.");
    }
  };

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    if (action === "toggle-action-details") {
      const detail = document.getElementById(target.getAttribute("aria-controls") || "");
      if (!detail) return;
      const expanded = target.getAttribute("aria-expanded") === "true";
      const ticker = target.dataset.ticker || "mã cổ phiếu";
      target.setAttribute("aria-expanded", String(!expanded));
      target.setAttribute("aria-label", `${expanded ? "Mở" : "Đóng"} chi tiết ${ticker}`);
      target.classList.toggle("is-open", !expanded);
      detail.hidden = expanded;
      queueActionTableChromeUpdate();
      return;
    }
    if (action === "set-page") {
      const page = parsePositiveInteger(target.dataset.page);
      const scope = target.dataset.scope;
      if (scope === "action") {
        state.actionPage = page;
        syncNavigationUrl({ push: true });
        renderActionRadar();
      } else if (scope === "research") {
        state.researchPage = page;
        syncNavigationUrl({ push: true });
        renderResearch();
      }
      scrollToDataSection(scope);
      return;
    }
    if (action === "open-report") openReport(target.dataset.id);
    if (action === "toggle-watch") toggleWatch(target.dataset.ticker);
    if (action === "toggle-compare") toggleCompare(target.dataset.id);
    if (action === "open-compare") renderCompareDialog();
    if (action === "clear-compare") { state.compare.clear(); renderResearch(); updateCompareDock(); }
    if (action === "open-watchlist") { renderWatchlistDialog(); refs.watchlistDialog.showModal(); }
    if (action === "open-command") openCommand();
    if (action === "close-dialog") target.closest("dialog")?.close();
    if (action === "reset-filters") resetFilters();
    if (action === "set-view") { state.view = target.dataset.view; syncNavigationUrl(); renderResearch(); }
    if (action === "set-sector") { state.sector = target.dataset.sector; state.researchPage = 1; renderFilters(); syncNavigationUrl({ push: true }); renderResearch(); }
    if (action === "set-status") { state.status = target.dataset.status; state.researchPage = 1; renderFilters(); syncNavigationUrl({ push: true }); renderResearch(); }
    if (action === "set-ledger-tab") { state.ledgerTab = target.dataset.ledgerTab; renderPositionLedger(); }
    if (action === "share-report") shareReport(target.dataset.id);
    if (action === "show-daily-insight") {
      renderDailyInsight(target.dataset.id);
      if (window.matchMedia("(max-width: 980px)").matches) refs.dailyInsight?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (action === "no-report") toast("Mã này đã được phân tích nhưng chưa có báo cáo PDF trong thư viện.");
    if (action === "focus-ticker") {
      focusTicker(target.dataset.ticker);
    }
    if (action === "command-select") {
      refs.commandDialog.close();
      if (target.dataset.id) openReport(target.dataset.id);
      else {
        focusTicker(target.dataset.ticker);
      }
    }
  });

  document.querySelectorAll("[data-tab]").forEach((button) => button.addEventListener("click", () => { if (button.dataset.tab === state.tab) return; setTab(button.dataset.tab); syncNavigationUrl({ push: true }); }));
  const navigateTabs = (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const tabs = [...event.currentTarget.querySelectorAll("[role=tab]")];
    const current = tabs.indexOf(document.activeElement);
    if (current < 0 || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0
      : event.key === "End" ? tabs.length - 1
        : (current + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].click();
    tabs[next].focus();
  };
  document.querySelectorAll(".ledger-tabs, .research-tabs").forEach((list) => list.addEventListener("keydown", navigateTabs));
  refs.search.value = state.query;
  refs.search.addEventListener("input", () => {
    state.query = refs.search.value;
    state.researchPage = 1;
    syncNavigationUrl();
    renderResearch();
  });
  refs.sort.value = state.sort;
  refs.sort.addEventListener("change", () => {
    state.sort = refs.sort.value;
    state.researchPage = 1;
    syncNavigationUrl({ push: true });
    renderResearch();
  });
  document.addEventListener("change", (event) => {
    const select = event.target.closest("[data-role='pagination-size']");
    if (!select) return;
    const scope = select.dataset.scope;
    const size = Number.parseInt(select.value, 10);
    if (scope === "action") {
      state.actionPageSize = normalizePageSize(size, ACTION_PAGE_SIZES, defaultActionPageSize());
      state.actionPage = 1;
      syncNavigationUrl({ push: true });
      renderActionRadar();
    } else if (scope === "research") {
      state.researchPageSize = normalizePageSize(size, researchPageSizes(state.tab), defaultResearchPageSize(state.tab));
      state.researchPage = 1;
      syncNavigationUrl({ push: true });
      renderResearch();
    }
    scrollToDataSection(scope);
  });
  window.addEventListener("popstate", () => {
    applyNavigationStateFromUrl();
    refs.search.value = state.query;
    refs.sort.value = state.sort;

    renderFilters();
    renderActionRadar();
    renderResearch();
  });

  refs.actionTable?.addEventListener("scroll", queueActionTableChromeUpdate, { passive: true });
  window.addEventListener("scroll", queueActionTableChromeUpdate, { passive: true });

  let responsiveResizeRaf = 0;
  window.addEventListener("resize", () => {
    if (responsiveResizeRaf) cancelAnimationFrame(responsiveResizeRaf);
    responsiveResizeRaf = requestAnimationFrame(() => {
      responsiveResizeRaf = 0;
      const url = new URL(window.location.href);
      let actionChanged = false;
      let researchChanged = false;

      if (!url.searchParams.has("entry_size")) {
        const nextActionSize = defaultActionPageSize();
        if (state.actionPageSize !== nextActionSize) {
          state.actionPageSize = nextActionSize;
          state.actionPage = 1;
          actionChanged = true;
        }
      }

      if (state.tab !== "reports" && !url.searchParams.has("research_size")) {
        const nextResearchSize = defaultResearchPageSize(state.tab);
        if (state.researchPageSize !== nextResearchSize) {
          state.researchPageSize = nextResearchSize;
          state.researchPage = 1;
          researchChanged = true;
        }
      }

      if (actionChanged) renderActionRadar();
      if (researchChanged) renderResearch();
      if (actionChanged || researchChanged) syncNavigationUrl();
      queueActionTableChromeUpdate();
    });
  }, { passive: true });
  refs.commandInput.addEventListener("input", () => renderCommandResults(refs.commandInput.value));
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (!refs.commandDialog.open) openCommand();
    }
  });
  document.querySelectorAll("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  }));

  if ("IntersectionObserver" in window) {
    const links = [...document.querySelectorAll(".desktop-nav a")];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`));
    }, { rootMargin: "-25% 0px -65%", threshold: [0, .1, .5] });
    ["overview", "daily-market", "position-ledger", "action-radar", "research"].forEach((id) => { const section = document.getElementById(id); if (section) observer.observe(section); });
  }

  renderDailyInsight();
  updateCounts();
  renderActionRadar();
  renderPositionLedger();
  renderFilters();
  renderResearch();
  updateCompareDock();
})();
