// Read-only adapter to existing website. No source collection, secrets, writes or publish.
import fs from "node:fs";
import vm from "node:vm";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import path from "node:path";
import {loadDailyArchive,validatePublishedBriefs,expectedTradingDate,isTradingDay} from "../../qa/market-brief-watchdog.mjs";
import {inspectRepositorySession} from "../eod-watchdog-health.mjs";
import {iso,priceState,VERSION} from "./core.mjs";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../..");
const arg=process.argv[2]||"audit",target=process.argv[3]||expectedTradingDate();
if(!["audit","preview"].includes(arg)||!iso(target))throw Error("Read-only pilot: audit|preview YYYY-MM-DD");
if(!isTradingDay(target)||target>expectedTradingDate())throw Error("Session not completed under existing calendar");
const ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,"src/data/research-data.js"),"utf8"),ctx,{timeout:5000});
const data=ctx.window.RESEARCH_DATA,current=data.meta.updated;
const health=inspectRepositorySession(data,current);
const daily=loadDailyArchive(root);
validatePublishedBriefs(daily);
const dates=daily.entries.map(e=>e.date),ids=daily.entries.map(e=>e.id);
if(new Set(dates).size!==dates.length||new Set(ids).size!==ids.length||daily.updated!==[...dates].sort().at(-1))throw Error("Archive consistency failed");
const exists=dates.includes(target);
const gaps=[];for(let d=new Date("2026-12-01T12:00:00Z");d.toISOString().slice(0,10)<=target;d.setUTCDate(d.getUTCDate()+1)){const day=d.toISOString().slice(0,10);if(isTradingDay(day)&&!dates.includes(day))gaps.push(day);}
const gate=(id,status,evidence)=>({id,status,evidence});
console.log(JSON.stringify({policy_version:VERSION,mode:arg,session_date:target,run_id:process.env.GITHUB_RUN_ID||null,input_commit:execFileSync("git",["rev-parse","HEAD"],{cwd:root,encoding:"utf8"}).trim(),price_status:priceState(current,target,!health.needsEod),repository_eod:current,coverage_count:data.coverage.length,coverage_same_date:data.coverage.filter(q=>q.priceDate===current).length,publication_status:exists?"ALREADY_EXISTS":"DRAFT",research_mode:null,missing_archive_dates:gaps,gates:[gate("G0","UNKNOWN","Existing calendar/time check passed; official calendar not independently verified by this adapter"),gate("G1","PASS","Archive imports, schema, duplicate IDs/dates checked; no write lock needed"),gate("G2","UNKNOWN","No provider ingestion"),gate("G3",current===target&&!health.needsEod?"PASS":"UNKNOWN","Existing repository health only; not a fresh provider reconciliation"),gate("G4","UNKNOWN","Private ledger and verified history not connected"),gate("G5","UNKNOWN","No fresh research package or editorial output"),gate("G6","UNKNOWN","Archive schema checked; no new web/Zalo pair"),gate("G7","NOT_APPLICABLE","Read only"),gate("G8","UNKNOWN","No live byte/browser check in this adapter"),gate("G9","PASS","Read-only report generated")],layout_changed:false,zalo_ready:false},null,2));
