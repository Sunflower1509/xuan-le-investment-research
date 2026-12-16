import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { expectedTradingDate, isTradingDay } from "../qa/market-brief-watchdog.mjs";
import { parseVndirect, parseKbsDaily, parseCafeF, isCoverageCurrent } from "../scripts/update-eod-market-data.mjs";
import { projectTradeLedger } from "../src/scripts/trade-ledger.mjs";
import { valuationBase } from "../src/scripts/priority-engine.mjs";
import { INDIVIDUAL_RECOMMENDATIONS } from "../src/data/individual-recommendations.mjs";
import { buildIndividualRows } from "../src/scripts/individual-recommendations-core.mjs";
const read = name => fs.readFileSync(new URL("../src/data/"+name, import.meta.url),"utf8");
const sandbox={window:{}};
vm.runInNewContext(read("research-data.js"),sandbox,{timeout:5000});
const data=sandbox.window.RESEARCH_DATA;
const ledger=JSON.parse(read("trade-ledger.json"));
const date="2026-12-16";
const closeTo=(a,b)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<1e-7, a+" vs "+b);
test("Vietnam session rollover, Tet and first trading minute after cutoff",()=>{
  for(const d of ["01-01","02-04","02-05","02-08","02-09","02-10","04-16","04-30","05-03","07-27","09-02","09-03","11-24"])assert.equal(isTradingDay("2027-"+d),false);
  assert.equal(expectedTradingDate(new Date("2027-01-04T08:14:59Z")),"2026-12-31");
  assert.equal(expectedTradingDate(new Date("2027-01-04T08:15:00Z")),"2027-01-04");
  assert.equal(expectedTradingDate(new Date("2027-02-10T10:30:00Z")),"2027-02-03");
});
test("Missing volumes must not silently become zero or cross a row boundary",()=>{
  for(const v of [undefined,null,""," ","abc",-1,1.5,false]){
    assert.throws(()=>parseVndirect({data:[{date,code:"AAA",open:10,high:11,low:9,close:10,pctChange:0,nmVolume:v}]},"AAA",date));
    assert.throws(()=>parseKbsDaily({data_day:[{t:date,o:10,h:11,l:9,c:10,v}]},date));
    assert.equal(isCoverageCurrent([{...data.coverage[0],priceDate:date,volume:v}],date),false);
  }
  const row='<tr><td class="col1">16/12</td><td class="col2"><div class="l">12,5</div><div class="r">0 (0%)</div></td>';
  assert.throws(()=>parseCafeF(row+'</tr><tr><td class="col3">100</td></tr>',date));
  assert.throws(()=>parseCafeF(row+'<td class="col3">N/A</td></tr>',date));
  assert.equal(parseCafeF(row+'<td class="col3">0</td></tr>',date).volume,0);
});
test("Only value the remainder at a quote on or after the last exit",()=>{
  const base={tradeId:"T",ticker:"AAA",sourceUrl:"https://example.org/eod"};
  const events=[{...base,id:"a",type:"activated",date:"2026-12-14",price:100,zoneLow:90,zoneHigh:100,zoneBasisDate:"2026-12-11",confirmation:{noHardVeto:true,reportConditionsPassed:true}},
  {...base,id:"b",type:"partial_exit",price:110,date,portionPct:40,reason:"manual"}];
  const project=priceDate=>projectTradeLedger({events},[{ticker:"AAA",close:95,priceDate}]).positions[0];
  assert.equal(project("2026-12-15").performancePct,null);
  closeTo(project(date).performancePct,1);
});
test("Recompute gross returns from event cash flows for every position",()=>{
  const result=projectTradeLedger(ledger,data.coverage);
  assert.deepEqual(result.issues,[]);
  assert.equal(result.positions.length,ledger.events.filter(e=>e.type==="activated").length);
  for(const p of result.positions){
    const [entry,...sales]=ledger.events.filter(e=>e.tradeId===p.tradeId);
    let units=100, proceeds=0;
    for(const sale of sales){
      if(sale.ticker)assert.equal(sale.ticker,entry.ticker);
      const n=sale.type==="closed"?units:Number(sale.portionPct);
      proceeds+=n*sale.price;
      units-=n;
    }
    closeTo(p.remainingFraction,units/100);
    const quote=data.coverage.find(x=>x.ticker===entry.ticker);
    if(units && (!quote || quote.priceDate<p.lastEventDate)){assert.equal(p.performancePct,null);continue;}
    closeTo(p.performancePct,(proceeds+(units?units*quote.close:0)-100*entry.price)/entry.price);
  }
});
test("Valuation references and 2R/3R targets after exchange rounding",()=>{
  for(const q of data.coverage){
    const r=data.reports.find(x=>x.id===q.reportId && x.ticker===q.ticker);
    assert.ok(r,q.ticker);
    const base=valuationBase(r,q.action);
    assert.ok(base>0 && q.close>0);
    closeTo(100*(base/q.close-1),100*(base-q.close)/q.close);
  }
  const snapshot=JSON.parse(read("individual-nt2-eod.json"));
  const official=data.coverage.find(x=>x.ticker==="NT2");
  if(official && official.priceDate===snapshot.priceDate)assert.equal(official.close,snapshot.close);
  for(const row of buildIndividualRows(INDIVIDUAL_RECOMMENDATIONS,data,snapshot)){
    const mid=(row.zoneLow+row.zoneHigh)/2;
    closeTo(row.stopFive,mid*0.95);
    for(const [target,ratio,n] of [[row.target1,row.rr1,2],[row.target2,row.rr2,3]]){
      closeTo(ratio,(target-mid)/(mid*0.05));
      assert.ok(ratio>=n-1e-8 && target-mid*(1+n*0.05)<100);
    }
  }
});
