// Read-only publication checks. Both production workflows invoke audit-site.mjs.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import vm from "node:vm";
import { createHash } from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isTradingDay, loadDailyArchive, validatePublishedBriefs } from "../qa/market-brief-watchdog.mjs";
import { validIsoDate, projectTradeLedger } from "../src/scripts/trade-ledger.mjs";
import { finitePositive, parseActionTrigger } from "../src/scripts/action-trigger.mjs";
import { valuationBase } from "../src/scripts/priority-engine.mjs";
import { isCoverageCurrent } from "./update-eod-market-data.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = name => fs.readFileSync(new URL("../"+name, import.meta.url), "utf8");
const baseline = JSON.parse(read("scripts/sop-baseline.json"));
const text = x => typeof x === "string" && !!x.trim();
const pathOnly = s => (s || "").split(/[?#]/)[0];
const canonical = (_,x) => x && typeof x === "object" && !Array.isArray(x)
  ? Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])) : x;
export const eventHash = events => createHash("sha256").update(JSON.stringify(events,canonical)).digest("hex");
function secureUrl(value) {
  try {
    const u = new URL(value);
    if (u.protocol==="https:" && !u.username && !u.password) return u;
  } catch {}
  return null;
}
function indexNumber(value) {
  const s = String(value).trim();
  if (!/^(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d+)?$/.test(s)) return NaN;
  return Number(s.replaceAll(".","").replace(",","."));
}
export function loadInputs() {
  const ctx={window:{}};
  vm.runInNewContext(read("src/data/research-data.js"),ctx,{timeout:5000});
  return { research:ctx.window.RESEARCH_DATA, daily:loadDailyArchive(root),
    ledger:JSON.parse(read("src/data/trade-ledger.json")), nt2:JSON.parse(read("src/data/individual-nt2-eod.json")) };
}
export function preflight({research,daily,ledger,nt2}, today = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Ho_Chi_Minh"}).format(new Date())) {
  const errors=[], warnings=[];
  const fail=(code,id)=>errors.push(code+" | "+id);
  const warn=(code,id)=>warnings.push(code+" | "+id);
  const {coverage,reports,marketSession:session,meta}=research;
  const day=meta.updated;
  try { validatePublishedBriefs(daily); }
  catch(error) { fail("BRIEF_SCHEMA",error.message); }
  const quotes=new Map(coverage.map(q=>[q.ticker,q]));
  const entries=daily.entries;
  const ids=new Set(entries.map(e=>e.id));
  const byDate=new Map(entries.map(e=>[e.date,e]));
  if (!validIsoDate(day) || day<baseline.asOf || day>today || session?.date!==day || meta.release!==day)
    fail("EOD_DATE",day);
  try { if(!isTradingDay(day)) fail("EOD_CLOSED",day); }
  catch { fail("CALENDAR_UNKNOWN",day); }
  for (const symbol of baseline.tickers) if(!quotes.has(symbol)) fail("COVERAGE_REMOVED",symbol);
  for (const id of baseline.briefIds) if(!ids.has(id)) fail("BRIEF_REMOVED",id);
  if (ids.size!==entries.length || byDate.size!==entries.length) fail("BRIEF_DUPLICATE",day);
  const latest=[...byDate.keys()].sort().at(-1);
  if (!latest || latest!==daily.updated || latest>day) fail("BRIEF_DATE",latest);
  else if(latest<day) warn("BRIEF_PENDING",latest+" < "+day);
  // Check continuity up to the last article only. Valid quotes may arrive first.
  if (validIsoDate(latest) && latest<=today && latest<=day && latest<="2027-12-31") {
    for(let t=Date.parse("2026-12-01");t<=Date.parse(latest);t+=86400000){
      const d=new Date(t).toISOString().slice(0,10);
      if(isTradingDay(d)&&!byDate.has(d)) fail("BRIEF_GAP",d);
    }
  }
  for(const e of entries){
    if(!validIsoDate(e.date)) fail("BRIEF_BAD_DATE",e.id);
    if(e.date>baseline.asOf){
      try { if(!isTradingDay(e.date)) fail("BRIEF_NON_SESSION",e.date); }
      catch { fail("CALENDAR_UNKNOWN",e.date); }
    }
  }
  for (const code of ["VN-INDEX","VN30","HNX-INDEX"]) {
    const rows=session?.indices?.filter(i=>i.code===code)||[];
    const i=rows[0];
    if(rows.length!==1 || !finitePositive(i.close) || !Number.isFinite(i.change)
      || !Number.isFinite(i.changePct) || i.close<=i.change
      || Math.abs(100*i.change/(i.close-i.change)-i.changePct)>0.02) fail("INDEX_ARITHMETIC",code);
  }
  const breadth=session?.breadth||{};
  if(["advance","decline","unchanged","floor"].some(k=>!Number.isSafeInteger(breadth[k])||breadth[k]<0)
    || breadth.floor>breadth.decline || breadth.advance+breadth.decline+breadth.unchanged===0) fail("BREADTH",day);
  const indexSources=session?.sources?.map(x=>secureUrl(x.url))||[];
  if(!indexSources.length || indexSources.some(x=>!x ||
      (x.hostname==="api-finfo.vndirect.com.vn" && !x.searchParams.get("q")?.split("~").includes("date:"+day))))
    fail("INDEX_SOURCE_DATE",day);
  const vn=session?.indices?.find(i=>i.code==="VN-INDEX");
  const brief=byDate.get(day);
  if(brief && vn){
    const metrics=brief.metrics?.filter(m=>/^VN[- ]?INDEX$/i.test(m.label?.trim()))||[];
    if(metrics.length!==1 || !(Math.abs(indexNumber(metrics[0].value)-vn.close)<=0.00501)) fail("BRIEF_VNINDEX",day);
    const pct=String(metrics[0]?.change).replaceAll("−","-").match(/([+-]?\d+(?:[.,]\d+)?)\s*%/);
    if(pct && Math.abs(Number(pct[1].replace(",","."))-vn.changePct)>0.011) fail("BRIEF_VNINDEX_PCT",day);
  }
  if (quotes.size!==coverage.length) fail("DUPLICATE_QUOTE",day);
  for (const q of coverage){
    const t=q.ticker, a=q.action;
    if(!isCoverageCurrent([q],day) || !finitePositive(q.close) || !Number.isSafeInteger(q.volume)
      || !Number.isFinite(q.changePct)) fail("QUOTE_FIELDS",t);
    const primary=secureUrl(q.priceSource), secondary=secureUrl(q.priceSourceSecondary);
    if(!primary || !secondary || primary.hostname===secondary.hostname) fail("QUOTE_SOURCES",t);
    if(primary?.hostname==="api-finfo.vndirect.com.vn"){
      const query=(primary.searchParams.get("q")||"").split("~");
      if(!query.includes("code:"+t)||!query.includes("date:"+day)) fail("QUOTE_SOURCE_KEY",t);
    }
    if(secondary?.hostname==="cafef.vn" && secondary.searchParams.get("symbol")!==t) fail("QUOTE_SECONDARY_KEY",t);
    if(t==="NT2" && nt2?.priceDate===day && nt2.close!==q.close) fail("NT2_CONFLICT",t);
    if(!a || !["active","inactive","veto"].includes(a.eligibility)) fail("ACTION_ELIGIBILITY",t);
    if(!a) continue;
    const trigger=parseActionTrigger(a);
    if(!trigger && (a.eligibility==="active" || [a.zoneLow,a.zoneHigh,a.triggerPrice,a.triggerType].some(x=>x!=null)))
      fail("INVALID_TRIGGER",t);
    if(!validIsoDate(a.basisDate)||a.basisDate>today) fail("ACTION_DATE",t);
    if(a.validUntil && a.validUntil<day && a.eligibility==="active") warn("REVIEW_EXPIRY",t);
    if(a.stop!=null && !finitePositive(a.stop)) fail("STOP_VALUE",t);
    if(a.targets!=null && (!Array.isArray(a.targets)||a.targets.some((x,i)=>!finitePositive(x)||(i>0&&x<=a.targets[i-1]))))
      fail("TARGET_ORDER",t);
    if(trigger?.kind!=="range" || !finitePositive(a.stop)) continue;
    const risk=trigger.high-a.stop;
    if(risk<=0){fail("STOP_AT_OR_ABOVE_CEILING",t);continue;}
    if(a.stop>=trigger.low) warn("STOP_INSIDE_ZONE",t);
    if(100*risk/trigger.high>7) warn("RISK_GT_7",t);
    if(finitePositive(a.targets?.[0]) && (a.targets[0]-trigger.high)/risk<2) warn("T1_LT_2R",t);
  }
  const files=new Set();
  for(const r of reports){
    const t=r.ticker, file=pathOnly(r.file);
    if(!/^reports\/[\w.-]+\.pdf$/i.test(file) || files.has(file)) fail("PDF_PATH",r.id);
    files.add(file);
    if(r.reportType==="trading") continue;
    const q=quotes.get(t);
    if(!q || q.reportId!==r.id || q.exchange!==r.exchange || r.id!==t+"-"+r.date.replaceAll("-",""))
      fail("REPORT_MAPPING",r.id);
    if(!file.slice(8).split(/[_.-]/).includes(t) || pathOnly(r.visual?.src)!=="assets/images/reports/"+t.toLowerCase()+".webp")
      fail("REPORT_ASSET_KEY",r.id);
    if(!validIsoDate(r.date)||r.date>today || !finitePositive(r.marketPrice)) fail("REPORT_DATE_PRICE",r.id);
    if(!r.marketPriceDate && baseline.legacyPriceDate.includes(r.id)) warn("LEGACY_PRICE_DATE",r.id);
    else if(!validIsoDate(r.marketPriceDate)||r.marketPriceDate>r.date) fail("REPORT_PRICE_DATE",r.id);
    if(![r.method,r.summary,r.recommendation].every(text)||!["buy","wait","avoid","reject"].includes(r.status))
      fail("REPORT_CONTENT",r.id);
    const base=valuationBase(r,q?.action||{});
    if(![r.rangeLow,r.rangeHigh,r.baseValue,base].every(finitePositive) ||
      [r.baseValue,base].some(x=>x<r.rangeLow||x>r.rangeHigh) ||
      (r.calculationBase!=null&&!finitePositive(r.calculationBase))) fail("VALUATION_RANGE",r.id);
    if(!r.action && !baseline.legacyPriceDate.includes(r.id)) fail("MISSING_ACTION",r.id);
    if(r.action && q?.action) for(const key of ["zoneLow","zoneHigh","triggerType","triggerPrice","stop","targets","eligibility","basisDate"]){
      if(key==="eligibility" && r.action[key]==null && baseline.legacyEligibility.includes(r.id)){
        warn("LEGACY_ELIGIBILITY",r.id);
        continue;
      }
      if(JSON.stringify(r.action[key]??null)!==JSON.stringify(q.action[key]??null)) fail("ACTION_MISMATCH",t+"."+key);
    }
  }
  if(ledger.meta?.automation?.enabled && ledger.meta.automation.lastEvaluatedAt!==day)
    fail("LEDGER_SESSION",day);
  if(eventHash(ledger.events.slice(0,baseline.eventCount))!==baseline.eventHash) fail("LEDGER_HISTORY",baseline.asOf);
  for(const e of ledger.events){
    if(e.date>day || !secureUrl(e.sourceUrl)) fail("LEDGER_EVENT",e.id);
  }
  const projected=projectTradeLedger(ledger,coverage);
  for(const issue of projected.issues) fail("LEDGER_"+issue.code,issue.eventId);
  for(const p of projected.positions){
    if(p.remainingFraction>0 && (!Number.isFinite(p.performancePct)||p.currentPriceDate!==day)) fail("OPEN_POSITION_PRICE",p.ticker);
  }
  return {errors,warnings};
}
// Compare the checked-out tree (before any CI writes) and the previous commit.
// Never run code from previous revisions. Only inspect JSON and git path changes.
export function compareLedger(previous, current) {
  const n=previous.events.length;
  const issues=[];
  if(current.events.length<n || eventHash(current.events.slice(0,n))!==eventHash(previous.events))
    issues.push("LEDGER_REWRITE | "+n);
  if(previous.meta?.automation?.lastEvaluatedAt > (current.meta?.automation?.lastEvaluatedAt||""))
    issues.push("LEDGER_ROLLBACK | "+previous.meta.automation.lastEvaluatedAt);
  return issues;
}
export function historyGuard(ledger, research, run = args => execFileSync("git",args,{cwd:root,encoding:"utf8",maxBuffer:32*1024*1024})) {
  const issues=[];
  const refs=run(["rev-list","--max-count=2","HEAD"]).trim().split(/\s+/);
  if(refs.length<2) throw Error("SOP_HISTORY requires checkout fetch-depth >= 2");
  for(const ref of refs){
    const previous=JSON.parse(run(["show",ref+":src/data/trade-ledger.json"]));
    issues.push(...compareLedger(previous,ledger));
    const raw=run(["show",ref+":src/data/research-data.js"]);
    const prior=JSON.parse(raw.trim().replace(/^window\.RESEARCH_DATA\s*=\s*/, "").replace(/;$/, ""));
    if(prior.meta.updated>research.meta.updated) issues.push("EOD_ROLLBACK | "+prior.meta.updated);
    const current=new Map(research.coverage.map(q=>[q.ticker,q]));
    for(const q of prior.coverage) if(!current.has(q.ticker)) issues.push("COVERAGE_REMOVED | "+q.ticker);
    const valuations=new Map(research.reports.filter(r=>r.reportType!=="trading").map(r=>[r.ticker,r]));
    for(const r of prior.reports) if(r.reportType!=="trading" && (valuations.get(r.ticker)?.date||"")<r.date)
      issues.push("REPORT_ROLLBACK | "+r.ticker);
  }
  const changed=run(["diff","--no-renames","--name-only","--diff-filter=MDT",refs[1],"--","reports/"]);
  for(const file of changed.split("\n").filter(x=>/\.pdf$/i.test(x))) issues.push("PDF_HISTORY | "+file);
  return [...new Set(issues)];
}
export function logWarnings(warnings) {
  const groups=new Map();
  for(const line of warnings){
    const [code,id]=line.split(" | ");
    if(!groups.has(code))groups.set(code,[]);
    groups.get(code).push(id);
  }
  for(const [code,ids] of groups) {
    const msg="SOP WARNING "+code+" ("+ids.length+"): "+ids.join(", ");
    console.warn(process.env.GITHUB_ACTIONS==="true" ? "::warning::"+msg.replaceAll("%","%25").replaceAll("\r","%0D").replaceAll("\n","%0A") : msg);
  }
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const {errors,warnings}=preflight(loadInputs());
  logWarnings(warnings);
  errors.forEach(e=>console.error("SOP BLOCK "+e));
  console.log("SOP preflight: "+errors.length+" blocking, "+warnings.length+" warnings");
  if(errors.length) process.exitCode=1;
}
