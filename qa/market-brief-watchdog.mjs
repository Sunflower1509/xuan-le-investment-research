// Read-only freshness audit: never creates or changes research or quotes.
import fs from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import path from "node:path";

const iso = s => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) &&
  Number.isFinite(Date.parse(s+"T00:00:00Z")) &&
  new Date(s+"T00:00:00Z").toISOString().slice(0,10)===s;
export function inspectBrief(data, daily) {
  const target = data?.meta?.updated;
  if (!iso(target) || data?.marketSession?.date !== target) throw new Error("EOD_DATE_NOT_LOCKED");
  const coverage = data?.coverage;
  if (!Array.isArray(coverage) || !coverage.length || coverage.some(row=>row?.priceDate!==target))
    throw new Error("EOD_COVERAGE_INCOMPLETE");
  if (!Array.isArray(daily?.entries) || !daily.entries.length) throw new Error("BRIEF_ARCHIVE_EMPTY");
  const dates=new Set(), ids=new Set();
  for(const e of daily.entries){
    if(!iso(e?.date)||typeof e?.id!=="string"||!e.id) throw new Error("BRIEF_INVALID_ENTRY");
    if(dates.has(e.date)||ids.has(e.id)) throw new Error("BRIEF_DUPLICATE: "+e.date);
    dates.add(e.date);ids.add(e.id);
  }
  const latest=[...dates].sort().at(-1);
  if(daily.updated!==latest) throw new Error("BRIEF_ARCHIVE_UPDATED_MISMATCH");
  if(latest>target) throw new Error("BRIEF_NEWER_THAN_LOCKED_EOD: "+latest+" > "+target);
  const entry=daily.entries.find(e=>e.date===target);
  if(!entry) throw new Error("BRIEF_MISSING: "+target+" (latest "+latest+")");
  const expectedId="market-view-"+target.replaceAll("-","");
  if(entry.id!==expectedId || !entry.title?.trim() || !entry.thesis?.trim() || !entry.sources?.length)
    throw new Error("BRIEF_INCOMPLETE: "+target);
  return {target,latest,id:expectedId};
}
export function assertLiveMarker(bundle,id) {
  if(!bundle.includes('"'+id+'"')&&!bundle.includes("'"+id+"'")) throw new Error("BRIEF_LIVE_MARKER_MISSING: "+id);
}
export function loadState(root) {
  const read=p=>fs.readFileSync(path.join(root,p),"utf8");
  const ctx={window:{}};
  vm.runInNewContext(read("src/data/research-data.js"),ctx,{filename:"research-data.js",timeout:5000});
  const imports=[...read("src/index.js").matchAll(/^import\s+["']\.\/data\/(daily-insights[^"']*\.js)["'];?$/gm)].map(m=>m[1]);
  if(imports[0]!=="daily-insights.js")throw new Error("BRIEF_IMPORTS_INVALID");
  for(const name of imports)vm.runInNewContext(read("src/data/"+name),ctx,{filename:name,timeout:5000});
  return inspectBrief(ctx.window.RESEARCH_DATA,ctx.window.DAILY_MARKET_INSIGHTS);
}
async function main(){
  const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
  const state=loadState(root);
  const base="https://sunflower1509.github.io/xuan-le-investment-research/";
  let last;
  for(let i=0;i<3;i++){
    try {
      const url=new URL("assets/js/site.min.js",base);
      url.searchParams.set("brief_watchdog",Date.now()+"-"+i);
      const res=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(15000)});
      if(!res.ok)throw new Error("BRIEF_LIVE_HTTP_"+res.status);
      assertLiveMarker(await res.text(),state.id);
      console.log(JSON.stringify({ok:true,...state,check:"locked EOD + archive + public JS marker (not editorial validation)"}));
      return;
    }catch(e){last=e;if(i<2)await new Promise(r=>setTimeout(r,5000));}
  }
  throw last;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) await main();
