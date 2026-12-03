// Browser-only read-only probe of the public daily market section.
import assert from "node:assert/strict";
import {chromium} from "@playwright/test";
import {loadState} from "../market-brief-watchdog.mjs";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../../",import.meta.url));
const {target,id}=loadState(root);
const base="https://sunflower1509.github.io/xuan-le-investment-research/";
const browser=await chromium.launch({channel:"chrome",headless:true});
try{
 for(const viewport of [{width:1366,height:768},{width:390,height:844}]){
  const context=await browser.newContext({viewport,locale:"vi-VN",timezoneId:"Asia/Ho_Chi_Minh",reducedMotion:"reduce"});
  try{
   const page=await context.newPage();
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   const url=new URL(base);url.searchParams.set("brief_browser",Date.now().toString());url.hash="daily-market";
   const response=await page.goto(url.href,{waitUntil:"domcontentloaded",timeout:30000});
   assert(response?.ok(),"Public page failed");
   const insight=page.locator("[data-role='daily-insight']");
   const archive=page.locator("[data-role='daily-archive-list']");
   await insight.locator(".daily-decision-brief").waitFor({state:"visible",timeout:20000});
   const entries=await page.evaluate(()=>[...(window.DAILY_MARKET_INSIGHTS?.entries||[])].sort((a,b)=>b.date.localeCompare(a.date)).map(e=>({id:e.id,date:e.date,sourceCount:e.sources.length})));
   assert.equal(entries[0]?.id,id);
   assert.equal(entries[0]?.date,target);
   const rows=archive.locator(".daily-archive-item");
   assert.equal(await rows.count(),entries.length);
   assert.deepEqual(await rows.evaluateAll(es=>es.map(e=>e.dataset.id)),entries.map(e=>e.id));
   async function verify(entry){
    const row=archive.locator('[data-id="'+entry.id+'"]');
    const heading=insight.locator(".daily-title-line h3");
    await heading.waitFor({state:"visible"});
    assert.equal(await insight.locator(".daily-title-date").getAttribute("datetime"),entry.date);
    assert.equal(await row.getAttribute("aria-pressed"),"true");
    assert.equal((await heading.innerText()).trim(),(await row.locator("strong").innerText()).trim());
    assert((await insight.locator(".daily-thesis").innerText()).trim().length>0);
    assert.equal(await insight.locator(".daily-key-readings article").count(),3);
    assert.equal(await insight.locator(".daily-snapshot-row").count(),4);
    assert.equal(await insight.locator(".daily-action-row").count(),3);
    const breadth=insight.locator(".daily-key-readings article").filter({hasText:"Độ rộng"});
    assert.equal(await breadth.count(),1);
    assert((await breadth.locator(".daily-reading-signal .daily-semantic-text").count())>=2);
    assert((await breadth.locator(".daily-reading-content p .daily-semantic-text").count())>=2);
    const details=insight.locator("details.daily-evidence");
    if(await details.getAttribute("open")===null)await details.locator("summary").click();
    assert.equal(await details.locator(".daily-sources a").count(),entry.sourceCount);
    await details.locator(".daily-sources a").first().waitFor({state:"visible"});
   }
   await verify(entries[0]);
   if(entries[1]&&entries[1].date>="2026-12-01"){
    await archive.locator('[data-id="'+entries[1].id+'"]').click();
    await verify(entries[1]);
    await archive.locator('[data-id="'+id+'"]').click();
    await verify(entries[0]);
   }
   assert.deepEqual(errors,[],"Browser JavaScript errors");
   console.log(JSON.stringify({ok:true,viewport:viewport.width,target,id,archiveEntries:entries.length,checked:"render + archive selection + sources + semantic values"}));
  }finally{await context.close();}
 }
}finally{await browser.close();}
