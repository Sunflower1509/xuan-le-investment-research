import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { preflight, loadInputs, compareLedger, historyGuard } from "../scripts/sop-preflight.mjs";

const inputs=loadInputs();
const run=x=>preflight(x);
const has=(rows,code)=>rows.some(s=>s.startsWith(code+" | "));
const copy=()=>structuredClone(inputs);
const read=name=>fs.readFileSync(new URL("../"+name,import.meta.url),"utf8");

test("SOP publication gate passes the actual release, with warnings allowed",()=>{
  assert.deepEqual(run(inputs).errors,[]);
});
for(const [code,mutate] of [
  ["EOD_DATE",s=>s.research.marketSession.date="2000-01-01"],
  ["INDEX_ARITHMETIC",s=>s.research.marketSession.indices[0].changePct+=2],
  ["INDEX_SOURCE_DATE",s=>s.research.marketSession.sources=[]],
  ["LEDGER_SESSION",s=>s.ledger.meta.automation.lastEvaluatedAt="2000-01-01"],
  ["BRIEF_SCHEMA",s=>s.daily.entries.find(e=>e.date==="2026-12-02").sources=[]],
  ["BREADTH",s=>s.research.marketSession.breadth.floor=s.research.marketSession.breadth.decline+1],
  ["COVERAGE_REMOVED",s=>s.research.coverage=s.research.coverage.filter(q=>q.ticker!=="NT2")],
  ["DUPLICATE_QUOTE",s=>s.research.coverage.push(s.research.coverage[0])],
  ["QUOTE_FIELDS",s=>s.research.coverage[0].volume=null],
  ["QUOTE_FIELDS",s=>s.research.coverage[0].close=0],
  ["QUOTE_SOURCES",s=>s.research.coverage[0].priceSourceSecondary=s.research.coverage[0].priceSource],
  ["QUOTE_SOURCE_KEY",s=>s.research.coverage[0].priceSource="https://api-finfo.vndirect.com.vn/v4/stock_prices?q=code:BAD~date:2000-01-01"],
  ["QUOTE_SECONDARY_KEY",s=>s.research.coverage[0].priceSourceSecondary="https://cafef.vn/a?symbol=WRONG"],
  ["NT2_CONFLICT",s=>{const q=s.research.coverage.find(q=>q.ticker==="NT2");s.nt2.priceDate=q.priceDate;s.nt2.close=q.close+1;}],
  ["BRIEF_DUPLICATE",s=>s.daily.entries.push(s.daily.entries[0])],
  ["BRIEF_REMOVED",s=>s.daily.entries=s.daily.entries.filter(e=>e.date!=="2026-12-02")],
  ["BRIEF_GAP",s=>s.daily.entries=s.daily.entries.filter(e=>e.date!=="2026-12-02")],
  ["BRIEF_DATE",s=>s.daily.updated="2000-01-01"],
  ["BRIEF_VNINDEX",s=>setBrief(s,"0,00","0%")],
  ["BRIEF_VNINDEX_PCT",s=>setBrief(s,"1.000,00","999%")],
  ["PDF_PATH",s=>s.research.reports[0].file=s.research.reports[1].file],
  ["REPORT_ASSET_KEY",s=>s.research.reports.find(r=>!r.reportType||r.reportType==="valuation").visual.src="assets/images/reports/wrong.webp"],
  ["REPORT_MAPPING",s=>s.research.coverage[0].reportId="wrong-id"],
  ["REPORT_PRICE_DATE",s=>s.research.reports.find(r=>r.marketPriceDate && r.reportType!=="trading").marketPriceDate="2099-02-31"],
  ["VALUATION_RANGE",s=>s.research.reports.find(r=>r.reportType!=="trading").rangeLow=1e12],
  ["REPORT_CONTENT",s=>s.research.reports.find(r=>r.reportType!=="trading").method=" "],
  ["INVALID_TRIGGER",s=>s.research.coverage[0].action={zoneLow:2,zoneHigh:1,eligibility:"active"}],
  ["ACTION_MISMATCH",s=>s.research.reports.find(r=>r.action&&r.reportType!=="trading").action.stop=1.125],
  ["STOP_AT_OR_ABOVE_CEILING",s=>s.research.coverage[0].action={zoneLow:100,zoneHigh:110,stop:110,eligibility:"active"}],
  ["TARGET_ORDER",s=>s.research.coverage[0].action.targets=[120,119]],
  ["LEDGER_HISTORY",s=>s.ledger.events[0].price+=1],
  ["LEDGER_EVENT",s=>s.ledger.events[0].date="2099-01-01"]
]){
  test("Block "+code+" "+mutate.toString().slice(0,45),()=>{
    const s=copy();mutate(s);
    const {errors}=run(s);
    assert.ok(has(errors,code),JSON.stringify(errors));
  });
}
function setBrief(s,value,change){
  const date=s.research.meta.updated;
  s.daily.entries=s.daily.entries.filter(e=>e.date!==date);
  s.daily.entries.push({id:"market-view-"+date.replaceAll("-",""),date,metrics:[{label:"VN-INDEX",value,change}]});
  s.daily.updated=date;
}
test("Pending brief never blocks newer valid quotes",()=>{
  const s=copy();
  // Move the simulated EOD forward, keeping the entire published archive.
  const prior=s.research.meta.updated;
  const day="2027-12-30";
  s.research.meta.updated=s.research.meta.release=s.research.marketSession.date=day;
  s.ledger.meta.automation.lastEvaluatedAt=day;
  for(const q of s.research.coverage){
    q.priceDate=day;
    q.priceSource=q.priceSource.replaceAll(prior,day);
  }
  for(const item of s.research.marketSession.sources)item.url=item.url.replaceAll(prior,day);

  s.daily.updated=s.daily.entries.map(e=>e.date).sort().at(-1);
  const result=preflight(s,day);
  assert.ok(has(result.warnings,"BRIEF_PENDING"));
  assert.deepEqual(result.errors,[]);
});
test("5% risk and exact 2R pass. Position policy concerns only warn",()=>{
  const s=copy();
  const q=s.research.coverage.find(q=>q.action && s.research.reports.some(r=>r.id===q.reportId&&r.action));
  const r=s.research.reports.find(r=>r.id===q.reportId);
  for(const [stop,target,codes] of [[95,110,[]],[90,105,["RISK_GT_7","T1_LT_2R"]],[99,110,["STOP_INSIDE_ZONE"]]]){
    for(const a of [r.action,q.action])Object.assign(a,{zoneLow:98,zoneHigh:100,triggerType:null,triggerPrice:null,stop,targets:[target]});
    const result=run(s);
    assert.deepEqual(result.errors,[]);
    for(const code of ["RISK_GT_7","T1_LT_2R","STOP_INSIDE_ZONE"])
      assert.equal(result.warnings.includes(code+" | "+q.ticker),codes.includes(code));
  }
});
test("Preserve prior events, allow append, detect PDF mutations and shallow checkouts",()=>{
  const old={events:[{id:"1",price:100}]};
  assert.deepEqual(compareLedger(old,{events:[{price:100,id:"1"},{id:"2"}]}),[]);
  assert.ok(has(compareLedger(old,{events:[]}),"LEDGER_REWRITE"));
  assert.ok(has(compareLedger(old,{events:[{id:"1",price:110}]}),"LEDGER_REWRITE"));
  const prior={meta:{updated:"2026-12-16"},reports:[{ticker:"ABC",date:"2026-11-10"}],coverage:[{ticker:"ABC"}]};
  const git=args=>({"rev-list":"A\nB",show:args[1]?.endsWith(".js")?"window.RESEARCH_DATA = "+JSON.stringify(prior)+";":JSON.stringify(old),diff:"reports/old.pdf\n"})[args[0]];
  assert.deepEqual(historyGuard(old,prior,git),["PDF_HISTORY | reports/old.pdf"]);
  const issues=historyGuard(old,{meta:{updated:"2026-12-15"},reports:[],coverage:[]},git);
  for(const code of ["EOD_ROLLBACK","REPORT_ROLLBACK","COVERAGE_REMOVED"])assert.ok(has(issues,code));
  assert.throws(()=>historyGuard(old,prior,()=>"A"),/fetch-depth/);
});
test("Both production paths run blocking audit before persistence and delivery",()=>{
  const audit=read("scripts/audit-site.mjs");
  assert.match(audit,/result\.errors\.forEach\(message => fail\("SOP BLOCK"/);
  assert.match(audit,/process\.exitCode = 1/);
  for(const f of ["pages","eod-daily"]){
    const y=read(".github/workflows/"+f+".yml");
    const gate=y.indexOf("run: node scripts/audit-site.mjs");
    assert.ok(gate>0 && gate<y.indexOf("id: persist") && gate<y.indexOf("uses: actions/deploy-pages"));
    assert.match(y,/fetch-depth: 2/);
  }
});
