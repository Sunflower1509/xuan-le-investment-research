// V4.0 pilot: pure contracts and descriptive statistics; no trading or publication.
export const VERSION="4.0.0";
export const iso=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+"T00:00:00Z"))&&new Date(s+"T00:00:00Z").toISOString().slice(0,10)===s;
const str=s=>typeof s==="string"&&s.trim().length>0;
const finite=x=>typeof x==="number"&&Number.isFinite(x);
const fail=s=>{throw new Error(s);};
export const CORE=Object.freeze({
  vnindex_close:["point","VNINDEX","close"],
  vnindex_change_pct:["percent","VNINDEX","close_change"],
  hose_matched_value_vnd:["VND","HOSE_ALL","matched"],
  hose_advance:["count","HOSE_STOCKS","breadth"],
  hose_decline:["count","HOSE_STOCKS","breadth"],
  hose_unchanged:["count","HOSE_STOCKS","breadth"]
});
const verified=new Set(["CROSSCHECKED","ONE_SOURCE"]);
export function validateFact(f,session,sources){
  if(!iso(session)||!f||f.session_date!==session||!str(f.metric_id)||!str(f.unit)||!str(f.scope)||!str(f.basis)||!str(f.note))fail("FACT_METADATA");
  if(f.value!==null&&!finite(f.value))fail("FACT_VALUE");
  if(!["CROSSCHECKED","ONE_SOURCE","CALCULATED","UNVERIFIED","CONFLICT"].includes(f.verification)||!["FINAL","PROVISIONAL","UNKNOWN"].includes(f.timing))fail("FACT_STATUS");
  if(f.value===null&&verified.has(f.verification))fail("FACT_NULL_VERIFIED");
  if(!Array.isArray(f.source_ids)||new Set(f.source_ids).size!==f.source_ids.length)fail("FACT_SOURCE_IDS");
  const matched=f.source_ids.map(id=>sources.find(s=>s.id===id));
  if(matched.some(s=>!s))fail("FACT_UNKNOWN_SOURCE");
  if(verified.has(f.verification)){
    if(!matched.length||matched.some(s=>s.session_date!==session||s.access!=="DIRECT"||!str(s.publisher)||!str(s.evidence)))fail("FACT_NO_DIRECT_EVIDENCE");
    if(f.verification==="CROSSCHECKED"&&new Set(matched.map(s=>s.publisher.trim().toLowerCase())).size<2)fail("FACT_NOT_INDEPENDENT");
    if(f.verification==="ONE_SOURCE"&&(!Array.isArray(f.attempts)||new Set(f.attempts.filter(a=>str(a?.publisher)&&str(a?.outcome)&&!matched.some(s=>s.publisher.trim().toLowerCase()===a.publisher.trim().toLowerCase())).map(a=>a.publisher.trim().toLowerCase())).size<2))fail("FACT_ATTEMPTS_MISSING");
  }
  const expected=CORE[f.metric_id];
  if(expected&&[f.unit,f.scope,f.basis].join("|")!==expected.join("|"))fail("FACT_SCOPE");
  if(expected&&f.value!==null&&((f.unit==="count"&&(!Number.isInteger(f.value)||f.value<0))||(f.metric_id==="vnindex_close"&&f.value<=0)||(f.metric_id==="hose_matched_value_vnd"&&f.value<0)))fail("FACT_RANGE");
  return f;
}
export function classify({session_date,facts,sources,stats={}}){
  if(!iso(session_date)||!Array.isArray(facts)||!Array.isArray(sources))fail("PACKAGE_METADATA");
  if(sources.some(s=>!str(s?.id))||new Set(sources.map(s=>s.id)).size!==sources.length)fail("SOURCE_DUPLICATE");
  const map=new Map();
  for(const f of facts){validateFact(f,session_date,sources);if(map.has(f.metric_id))fail("FACT_DUPLICATE");map.set(f.metric_id,f);}
  const eligible=f=>f&&f.value!==null&&f.timing==="FINAL"&&verified.has(f.verification);
  const missing=Object.keys(CORE).filter(k=>!eligible(map.get(k)));
  const close=eligible(map.get("vnindex_close")),pct=eligible(map.get("vnindex_change_pct"));
  if(!close||!pct)return {mode:"WAITING_SOURCE",missing_fields:missing};
  if(missing.length)return {mode:"FACTS_ONLY",missing_fields:missing};
  const statMissing=["ma20","ma50","ma20_slope","matched_tb20","distribution25"].filter(k=>!finite(stats[k]));
  const oneSource=Object.keys(CORE).filter(k=>map.get(k).verification==="ONE_SOURCE");
  return {mode:statMissing.length||oneSource.length?"REDUCED":"FULL",missing_fields:statMissing,one_source_fields:oneSource};
}
// Caller must supply the independently verified exchange session sequence, not weekdays inferred here.
export function historicalStats(rows,expectedDates,target){
  if(!iso(target)||!Array.isArray(rows)||!Array.isArray(expectedDates)||!expectedDates.length||expectedDates.at(-1)!==target||expectedDates.some((d,i)=>!iso(d)||(i>0&&d<=expectedDates[i-1])))fail("HISTORY_CALENDAR");
  if(rows.some(r=>!iso(r?.date)||r.date>target)||new Set(rows.map(r=>r.date)).size!==rows.length)fail("HISTORY_DATE");
  const map=new Map(rows.map(r=>[r.date,r]));
  const tail=n=>expectedDates.length<n?null:expectedDates.slice(-n).map(d=>map.get(d));
  const avg=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
  const valid=(r,k)=>r&&r.verified===true&&str(r.origin)&&finite(r[k])&&(k==="close"?r[k]>0:r[k]>=0);
  const series=(n,k)=>{const a=tail(n);return a&&a.every(r=>valid(r,k))&&new Set(a.map(r=>r.origin)).size===1?a:null;};
  const ma=n=>{const a=series(n,"close");return a?avg(a.map(r=>r.close)):null;};
  const p=series(25,"close"),m=series(21,"matched"),d=tail(26);
  const tb=m?avg(m.slice(0,-1).map(r=>r.matched)):null;
  let distribution=null;
  if(d&&d.every(r=>valid(r,"close")&&valid(r,"matched")&&finite(r.changePct)&&typeof r.excludedEvent==="boolean")&&new Set(d.map(r=>r.origin)).size===1){
    distribution=0;
    for(let i=1;i<d.length;i++)if(!d[i].excludedEvent&&d[i].changePct<=-0.2&&d[i].matched>d[i-1].matched&&!d.slice(i+1).some(r=>r.close>=d[i].close*1.05))distribution++;
  }
  return {ma20:ma(20),ma50:ma(50),ma200:ma(200),ma20_slope:p?avg(p.slice(5).map(r=>r.close))-avg(p.slice(0,20).map(r=>r.close)):null,matched_tb20:tb,matched_multiple:tb>0?m.at(-1).matched/tb:null,distribution25:distribution};
}
export function priceState(current,target,complete){
  if(!iso(current)||!iso(target))fail("EOD_DATE");
  if(current>target)return complete?"SUPERSEDED":"FAILED";
  if(current<target)return "WAITING_SOURCE";
  return complete?"ALREADY_CURRENT":"FAILED";
}
