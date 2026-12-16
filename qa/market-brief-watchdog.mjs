// Read-only end-to-end freshness audit. Never creates or changes market content.
import fs from "node:fs";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { inspectRepositorySession, comparePublicSession } from "../scripts/eod-watchdog-health.mjs";

const iso = s => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) &&
  Number.isFinite(Date.parse(s+"T00:00:00Z")) &&
  new Date(s+"T00:00:00Z").toISOString().slice(0,10)===s;
const HOLIDAYS_2026 = new Set(["2026-01-01","2026-01-02","2026-02-16","2026-02-17","2026-02-18","2026-02-19","2026-02-20","2026-04-27","2026-04-30","2026-05-01","2026-08-31","2026-09-01","2026-09-02","2026-11-24"]);
// HOSE announcement 11 December 2026, 2027 trading holidays.
const HOLIDAYS_2027 = new Set(["2027-01-01","2027-02-04","2027-02-05","2027-02-08","2027-02-09","2027-02-10","2027-04-16","2027-04-30","2027-05-03","2027-07-27","2027-09-02","2027-09-03","2027-11-24"]);
const calendars = new Map([["2026",HOLIDAYS_2026],["2027",HOLIDAYS_2027]]);
const GAP_START="2026-12-01"; // recovery baseline; do not infer older archive completeness
const shift=(day,n)=>{const d=new Date(day+"T12:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
export function isTradingDay(day){
  if(!iso(day)||!calendars.has(day.slice(0,4))) throw new Error("TRADING_CALENDAR_NOT_VERIFIED: "+day);
  const w=new Date(day+"T12:00:00Z").getUTCDay();
  return w!==0&&w!==6&&!calendars.get(day.slice(0,4)).has(day);
}
export function expectedTradingDate(now=new Date()){
  const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(now);
  const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));
  let target=p.year+"-"+p.month+"-"+p.day;
  if(!calendars.has(target.slice(0,4)))throw new Error("TRADING_CALENDAR_NOT_VERIFIED: "+target);
  if(Number(p.hour)*60+Number(p.minute)<15*60+15)target=shift(target,-1);
  while(!isTradingDay(target))target=shift(target,-1);
  return target;
}
const nonempty=x=>typeof x==="string"&&x.trim().length>0;
const list=(x,n)=>Array.isArray(x)&&x.length>=n;
const semanticParts=(parts,raw)=>Array.isArray(parts)&&parts.length>=2&&parts.every(p=>typeof p?.text==="string"&&["positive","negative","neutral","warning"].includes(p.tone))&&parts.map(p=>p.text).join("")===raw;
export function isSafeBriefSource(value){
  if(!nonempty(value)||value!==value.trim()||/[\u0000-\u001f\u007f\\]/.test(value))return false;
  if(/^https:\/\//i.test(value)){
    try{const url=new URL(value);return url.protocol==="https:"&&Boolean(url.hostname)&&!url.username&&!url.password;}catch{return false;}
  }
  // Allow existing site-relative PDF reports only, never arbitrary paths or protocols.
  return /^reports\/[a-z0-9_-]+\.pdf$/i.test(value);
}
export function validateRenderedBriefShape(e){
  const fail=field=>{throw new Error("BRIEF_RENDER_SCHEMA: "+e.date+" "+field);};
  if(e.id!=="market-view-"+e.date.replaceAll("-",""))fail("id");
  for(const key of ["title","thesis","sentimentLabel","dataStatus","focus"])if(!nonempty(e[key]))fail(key);
  const b=e.brief;
  if(!b||!nonempty(b.thesis)||!list(b.evidence,3)||b.evidence.length!==3||!list(b.actions,1)||!b.actions.every(nonempty)||!nonempty(b.dataIntegrity?.label)||!nonempty(b.dataIntegrity?.shortLabel))fail("brief");
  if(!b.evidence.every(x=>nonempty(x?.label)&&nonempty(x.signal)&&nonempty(x.detail)))fail("evidence");
  const breadth=b.evidence.find(x=>/độ rộng/i.test(x.label));
  if(!breadth||!semanticParts(breadth.signalParts,breadth.signal)||!semanticParts(breadth.detailParts,breadth.detail))fail("breadth semantic parts");
  if(!list(e.metrics,4)||e.metrics.length!==4||!e.metrics.every(x=>nonempty(x?.label)&&nonempty(x.value)&&nonempty(x.change)))fail("metrics");
  if(!list(e.playbook,3)||e.playbook.length!==3||e.playbook.map(x=>x?.state).join("|")!=="positive|neutral|risk_off"||!e.playbook.every(x=>nonempty(x.if)&&nonempty(x.then)))fail("playbook");
  if(!list(e.backdrop,1)||!e.backdrop.every(nonempty))fail("backdrop");
  if(!list(e.levels,1)||!e.levels.every(x=>nonempty(x?.label)&&nonempty(x.value)&&nonempty(x.note)))fail("levels");
  if(!list(e.sources,1)||!e.sources.every(x=>nonempty(x?.label)&&isSafeBriefSource(x.url)))fail("sources");
}
export function inspectBrief(data,daily,{expected=data?.meta?.updated,gapStart=GAP_START}={}){
  const target=data?.meta?.updated;
  if(!iso(expected)||!iso(target)||data?.marketSession?.date!==target)throw new Error("EOD_DATE_NOT_LOCKED");
  if(target<expected)throw new Error("EOD_STALE: "+target+" < "+expected);
  if(target>expected)throw new Error("EOD_NEWER_THAN_EXPECTED: "+target+" > "+expected);
  if(inspectRepositorySession(data,target).needsEod)throw new Error("EOD_COVERAGE_INCOMPLETE");
  if(!Array.isArray(daily?.entries)||!daily.entries.length)throw new Error("BRIEF_ARCHIVE_EMPTY");
  const dates=new Set(),ids=new Set();
  for(const e of daily.entries){
    if(!iso(e?.date)||typeof e?.id!=="string"||!e.id)throw new Error("BRIEF_INVALID_ENTRY");
    if(dates.has(e.date)||ids.has(e.id))throw new Error("BRIEF_DUPLICATE: "+e.date);
    dates.add(e.date);ids.add(e.id);
  }
  const latest=[...dates].sort().at(-1);
  if(daily.updated!==latest)throw new Error("BRIEF_ARCHIVE_UPDATED_MISMATCH");
  if(latest>target)throw new Error("BRIEF_NEWER_THAN_LOCKED_EOD: "+latest+" > "+target);
  if(!dates.has(target))throw new Error("BRIEF_MISSING: "+target+" (latest "+latest+")");
  if(!iso(gapStart))throw new Error("BRIEF_GAP_BASELINE_INVALID");
  const missing=[];
  for(let d=gapStart;d<=target;d=shift(d,1))if(isTradingDay(d)&&!dates.has(d))missing.push(d);
  if(missing.length)throw new Error("BRIEF_ARCHIVE_GAP: "+missing.join(", "));
  for(const e of daily.entries)if(e.date>=gapStart&&e.date<=target)validateRenderedBriefShape(e);
  const entry=daily.entries.find(e=>e.date===target);
  const id="market-view-"+target.replaceAll("-","");
  if(entry.id!==id||!entry.title?.trim()||!entry.thesis?.trim()||!Array.isArray(entry.sources)||!entry.sources.length)
    throw new Error("BRIEF_INCOMPLETE: "+target);
  return {target,latest,id};
}
export function assertLiveMarker(bundle,id){
  if(!bundle.includes('"'+id+'"')&&!bundle.includes("'"+id+"'"))throw new Error("BRIEF_LIVE_MARKER_MISSING: "+id);
}
export const sha256=bytes=>crypto.createHash("sha256").update(bytes).digest("hex");
export function assertLiveBundle(bytes,expectedHash,id){
  assertLiveMarker(bytes.toString("utf8"),id);
  if(sha256(bytes)!==expectedHash)throw new Error("BRIEF_LIVE_BUNDLE_HASH_MISMATCH");
}
export function assertPublicHtml(html,target,expectedHash){
  if(comparePublicSession(html,target).needsPages)throw new Error("BRIEF_LIVE_EOD_STALE");
  const matches=[...html.matchAll(/<script\b[^>]*\bsrc=["'](assets\/js\/site\.min\.js\?v=([a-f0-9]{12}))["'][^>]*>/gi)];
  if(matches.length!==1||matches[0][2]!==expectedHash.slice(0,12))throw new Error("BRIEF_LIVE_CACHE_FINGERPRINT_MISMATCH");
  return matches[0][1];
}
// Publication gate checks present entries only. Missing research never blocks valid EOD pricing.
export function validatePublishedBriefs(daily,{baseline=GAP_START}={}){
  if(!Array.isArray(daily?.entries))throw new Error("BRIEF_ARCHIVE_EMPTY");
  for(const e of daily.entries)if(iso(e?.date)&&e.date>=baseline)validateRenderedBriefShape(e);
}
export function loadDailyArchive(root,{baseline=GAP_START}={}){
  const read=p=>fs.readFileSync(path.join(root,p),"utf8");
  const imports=[...read("src/index.js").matchAll(/^import\s+["']\.\/data\/(daily-insights[^"']*\.js)["'];?$/gm)].map(m=>m[1]);
  if(imports[0]!=="daily-insights.js"||new Set(imports).size!==imports.length)throw new Error("BRIEF_IMPORTS_INVALID");
  const files=fs.readdirSync(path.join(root,"src/data"),{withFileTypes:true}).filter(e=>e.isFile()&&/^daily-insights(?:-[^/]+)?\.js$/.test(e.name)).map(e=>e.name);
  const orphan=files.filter(name=>!imports.includes(name));
  if(orphan.length)throw new Error("BRIEF_UNIMPORTED_MODULE: "+orphan.sort().join(", "));
  const ctx={window:{}};
  for(const name of imports){
    const before=new Map((ctx.window.DAILY_MARKET_INSIGHTS?.entries||[]).filter(e=>iso(e?.date)&&e.date>=baseline).map(e=>[e.date,JSON.stringify(e)]));
    vm.runInNewContext(read("src/data/"+name),ctx,{filename:name,timeout:5000});
    const after=new Map((ctx.window.DAILY_MARKET_INSIGHTS?.entries||[]).map(e=>[e.date,JSON.stringify(e)]));
    for(const [day,content] of before)if(after.get(day)!==content)throw new Error("BRIEF_MODULE_OVERWRITE: "+day+" by "+name);
  }
  return ctx.window.DAILY_MARKET_INSIGHTS;
}
export function loadState(root,expected=expectedTradingDate()){
  const ctx={window:{}};
  vm.runInNewContext(fs.readFileSync(path.join(root,"src/data/research-data.js"),"utf8"),ctx,{filename:"research-data.js",timeout:5000});
  return inspectBrief(ctx.window.RESEARCH_DATA,loadDailyArchive(root),{expected});
}
// Allow a bounded CDN/Pages propagation window without ever treating stale content as success.
export async function retryLiveVerification(check,{attempts=12,waitMs=10000,sleep=ms=>new Promise(r=>setTimeout(r,ms)),onRetry=()=>{}}={}){
  if(!Number.isInteger(attempts)||attempts<1||!Number.isFinite(waitMs)||waitMs<0)throw new Error("BRIEF_RETRY_CONFIG_INVALID");
  for(let i=0;i<attempts;i++){
    try{return await check(i);}
    catch(error){if(i+1===attempts)throw error;onRetry(error,i+1,attempts);await sleep(waitMs);}
  }
}
async function main(){
  const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
  const state=loadState(root);
  const arg=process.argv.indexOf("--expected-bundle");
  if(arg<0||!process.argv[arg+1])throw new Error("BRIEF_EXPECTED_BUNDLE_REQUIRED");
  const hash=sha256(fs.readFileSync(process.argv[arg+1]));
  const base="https://sunflower1509.github.io/xuan-le-investment-research/";
  await retryLiveVerification(async i=>{
      const url=new URL(base);url.searchParams.set("brief_watchdog",Date.now()+"-"+i);
      const html=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(15000)});
      if(!html.ok)throw new Error("BRIEF_LIVE_HTML_HTTP_"+html.status);
      const asset=assertPublicHtml(await html.text(),state.target,hash);
      const response=await fetch(new URL(asset,base),{cache:"no-store",signal:AbortSignal.timeout(15000)});
      if(!response.ok)throw new Error("BRIEF_LIVE_HTTP_"+response.status);
      assertLiveBundle(Buffer.from(await response.arrayBuffer()),hash,state.id);
      console.log(JSON.stringify({ok:true,...state,sha256:hash,gapStart:GAP_START,check:"calendar + verified EOD + archive continuity + public HTML fingerprint + exact JS hash; not editorial or browser rendering validation"}));
  },{attempts:process.env.GITHUB_EVENT_NAME==="push"?40:12,onRetry:(error,attempt,total)=>console.warn("BRIEF_LIVE_RETRY "+attempt+"/"+total+": "+error.message)});
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await main();
