import { activationRelation, finitePositive, parseActionTrigger, triggerSatisfied } from "./action-trigger.mjs";
import { evaluateAutomaticExit, TRADE_EXIT_POLICY } from "./trade-exit-policy.mjs";

const EVENT_TYPES = new Set(["activated", "partial_exit", "closed"]);
const ACTIVATION_MODES = new Set(["manual", "automatic-eod"]);
const AUTOMATIC_TRIGGERS = new Set([
  "eod-close-transitioned-into-locked-zone",
  "eod-close-transitioned-into-locked-threshold",
  "eod-close-crossed-locked-buy-ceiling"
]);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export const validIsoDate = (value) => {
  if (!ISO_DATE.test(value || "")) return false;
  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
};

export const validSourceUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};

const issue = (issues, event, code, message) => {
  issues.push({ eventId: event?.id || null, tradeId: event?.tradeId || null, code, message });
};

const activationIsConfirmed = (event) => {
  const mode = event.mode || "manual";
  if (!ACTIVATION_MODES.has(mode) || event.confirmation?.noHardVeto !== true) return false;
  if (mode === "automatic-eod") {
    return event.confirmation?.priceTriggerPassed === true
      && event.confirmation?.eligibilityAtTrigger === "active"
      && AUTOMATIC_TRIGGERS.has(event.confirmation?.trigger);
  }
  return event.confirmation?.reportConditionsPassed === true;
};

export const projectTradeLedger = (ledger, coverage = []) => {
  const events = Array.isArray(ledger?.events) ? ledger.events : [];
  const quoteByTicker = new Map(coverage.map((item) => [item.ticker, item]));
  const positions = new Map();
  const issues = [];
  const eventIds = new Set();
  const ledgerStartedAt = validIsoDate(ledger?.meta?.startedAt) ? ledger.meta.startedAt : null;

  events.forEach((event) => {
    if (!event || typeof event !== "object") {
      issue(issues, null, "invalid_event", "Sự kiện không phải là một object hợp lệ.");
      return;
    }
    if (!event.id || eventIds.has(event.id)) {
      issue(issues, event, "duplicate_event_id", "Mỗi sự kiện phải có id duy nhất.");
      return;
    }
    eventIds.add(event.id);
    if (!event.tradeId || !EVENT_TYPES.has(event.type) || !validIsoDate(event.date) || !finitePositive(event.price) || !validSourceUrl(event.sourceUrl)) {
      issue(issues, event, "invalid_required_field", "Thiếu tradeId, loại sự kiện, ngày, mức giá hoặc URL nguồn hợp lệ.");
      return;
    }
    if (ledgerStartedAt && event.date < ledgerStartedAt) {
      issue(issues, event, "event_before_ledger_start", "Không ghi hồi tố sự kiện trước ngày bắt đầu sổ.");
      return;
    }

    if (event.type === "activated") {
      if (positions.has(event.tradeId)) {
        issue(issues, event, "duplicate_activation", "Một tradeId chỉ được kích hoạt một lần.");
        return;
      }
      const trigger = parseActionTrigger(event);
      if (!event.ticker || !trigger || !validIsoDate(event.zoneBasisDate) || event.zoneBasisDate > event.date) {
        issue(issues, event, "invalid_activation", "Sự kiện kích hoạt thiếu mã, ngày khóa hoặc điều kiện giá hợp lệ.");
        return;
      }
      if (!triggerSatisfied(event.price, event)) {
        issue(issues, event, "price_outside_locked_trigger", "Giá kích hoạt không thỏa ngưỡng giá đã khóa.");
        return;
      }
      if (!activationIsConfirmed(event)) {
        issue(issues, event, "activation_not_confirmed", "Sự kiện kích hoạt chưa vượt qua cổng xác nhận tương ứng với chế độ ghi nhận.");
        return;
      }
      positions.set(event.tradeId, {
        tradeId: event.tradeId,
        ticker: event.ticker,
        activationMode: event.mode || "manual",
        activatedAt: event.date,
        activationPrice: event.price,
        activationRelation: event.activationRelation || activationRelation(event.price, event),
        zoneLow: trigger.kind === "range" ? trigger.low : null,
        zoneHigh: trigger.kind === "range" ? trigger.high : null,
        triggerType: trigger.kind === "range" ? null : trigger.kind,
        triggerPrice: trigger.kind === "range" ? null : trigger.price,
        zoneBasisDate: event.zoneBasisDate,
        stop: finitePositive(event.stop) ? event.stop : null,
        targets: Array.isArray(event.targets) ? event.targets.filter(finitePositive) : [],
        remainingFraction: 1,
        realizedContributionPct: 0,
        exitedFraction: 0,
        weightedExitValue: 0,
        lastEventDate: event.date,
        closedAt: null,
        closeReason: null,
        events: [{ ...event }]
      });
      return;
    }

    const position = positions.get(event.tradeId);
    if (!position) {
      issue(issues, event, "missing_activation", "Sự kiện thoát không có sự kiện kích hoạt đứng trước.");
      return;
    }
    if (event.ticker && event.ticker !== position.ticker) {
      issue(issues, event, "exit_ticker_mismatch", "Mã thoát không trùng mã đã kích hoạt.");
      return;
    }
    if (position.remainingFraction <= 0) {
      issue(issues, event, "event_after_close", "Không thể thêm sự kiện sau khi vị thế đã đóng.");
      return;
    }
    if (event.date < position.lastEventDate) {
      issue(issues, event, "non_chronological_event", "Ngày sự kiện phải tăng dần trong cùng một vị thế.");
      return;
    }
    if (!event.reason) {
      issue(issues, event, "missing_exit_reason", "Mọi sự kiện chốt phải có lý do.");
      return;
    }

    if (event.mode === "automatic-eod") {
      const expected = evaluateAutomaticExit(
        { ...position, status: position.remainingFraction > 0 ? "open" : "closed" },
        { close: event.price, priceDate: event.date, priceSource: event.sourceUrl, priceSourceSecondary: event.sourceUrlSecondary }
      );
      const policyValid = event.exitPolicy?.version === TRADE_EXIT_POLICY.version
        && event.exitPolicy?.basis === TRADE_EXIT_POLICY.basis
        && event.exitPolicy?.executionPrice === TRADE_EXIT_POLICY.executionPrice;
      if (!expected || expected.reason !== event.reason || !policyValid) {
        issue(issues, event, "automatic_exit_not_confirmed", "Sự kiện đóng tự động không khớp Trade Exit Policy hoặc metadata policy bị thiếu/sai.");
        return;
      }
    }

    const exitFraction = event.type === "closed" ? position.remainingFraction : Number(event.portionPct) / 100;
    if (!finitePositive(exitFraction) || exitFraction > position.remainingFraction + Number.EPSILON) {
      issue(issues, event, "invalid_exit_fraction", "Tỷ trọng chốt phải lớn hơn 0 và không vượt phần vị thế còn lại.");
      return;
    }

    position.realizedContributionPct += exitFraction * ((event.price / position.activationPrice) - 1) * 100;
    position.weightedExitValue += exitFraction * event.price;
    position.exitedFraction += exitFraction;
    position.remainingFraction = Math.max(0, position.remainingFraction - exitFraction);
    position.lastEventDate = event.date;
    position.events.push({ ...event, exitFraction });
    if (position.remainingFraction <= Number.EPSILON) {
      position.remainingFraction = 0;
      position.closedAt = event.date;
      position.closeReason = event.reason || null;
    }
  });

  const projected = [...positions.values()].map((position) => {
    const quote = quoteByTicker.get(position.ticker);
    const quoteIsCurrent = finitePositive(quote?.close)
      && validIsoDate(quote?.priceDate)
      && quote.priceDate >= position.lastEventDate;
    const currentPrice = quoteIsCurrent ? quote.close : null;
    const unrealizedContributionPct = position.remainingFraction > 0 && currentPrice
      ? position.remainingFraction * ((currentPrice / position.activationPrice) - 1) * 100
      : position.remainingFraction === 0 ? 0 : null;
    const performancePct = Number.isFinite(unrealizedContributionPct)
      ? position.realizedContributionPct + unrealizedContributionPct
      : null;
    const status = position.remainingFraction === 0
      ? "closed"
      : position.exitedFraction > 0 ? "partial" : "open";
    const autoExitDecision = status === "closed" || !quoteIsCurrent
      ? null
      : evaluateAutomaticExit({ ...position, status }, quote);
    const monitoringState = status === "closed"
      ? "closed"
      : autoExitDecision?.reason === "stoploss"
        ? "stop-alert"
        : autoExitDecision?.reason === "zone_floor_break"
          ? "zone-floor-alert"
          : autoExitDecision?.reason === "target"
            ? "target-alert"
            : "normal";

    return {
      ...position,
      status,
      monitoringState,
      autoExitDecision,
      currentPrice,
      currentPriceDate: quoteIsCurrent ? quote.priceDate : null,
      currentPriceSource: quoteIsCurrent ? quote.priceSource : null,
      unrealizedContributionPct,
      performancePct,
      averageExitPrice: position.exitedFraction > 0 ? position.weightedExitValue / position.exitedFraction : null
    };
  }).sort((a, b) => b.activatedAt.localeCompare(a.activatedAt) || a.ticker.localeCompare(b.ticker));

  return { positions: projected, issues };
};
