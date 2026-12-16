import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import {loadInputs,preflight} from '../scripts/sop-preflight.mjs'
import {inspectRepositorySession,comparePublicSession} from '../scripts/eod-watchdog-health.mjs'
import {expectedTradingDate} from './market-brief-watchdog.mjs'

const baseline=JSON.parse(fs.readFileSync(new URL('./session-baseline.json',import.meta.url)))
export function delta(current, reference=baseline){
  return {added:current.filter(x=>!reference.includes(x)), absent:reference.filter(x=>!current.includes(x))}
}

export async function waitForPublic(target, read, pause, attempts=15){
  for(let i=0;i<attempts;i++){
    let html
    try { html=await read() }
    catch(e){ if(i===attempts-1) throw e }
    if(html!==undefined && !comparePublicSession(html,target).needsPages) return
    if(i+1<attempts) await pause()
  }
  throw Error('EOD công khai chưa cập nhật sau thời gian chờ '+target)
}

async function main(){
  const target=process.env.RECOVERY_DATE || expectedTradingDate()
  if(process.argv.includes('--wait')){
    await waitForPublic(target,async()=>{
      const response=await fetch('https://sunflower1509.github.io/xuan-le-investment-research/?verify='+Date.now(),
        {cache:'no-store',signal:AbortSignal.timeout(10000)})
      if(!response.ok) throw Error('HTTP '+response.status)
      return response.text()
    },()=>new Promise(resolve=>setTimeout(resolve,30000)))
    return
  }
  const input=loadInputs()
  const {errors,warnings}=preflight(input)
  const {current,needsEod}=inspectRepositorySession(input.research,target)
  const ledger=input.ledger.meta?.automation?.lastEvaluatedAt
  if(needsEod || current!==target) errors.push('EOD thiếu hoặc lệch phiên '+target)
  if(ledger!==target) errors.push('Ledger lệch phiên '+target)
  const {added,absent}=delta(warnings)
  const summary=['### Đối soát '+target,'EOD '+current+' · '+input.research.coverage.length+' mã · Ledger '+ledger,
    'Lỗi '+errors.length+' · Cảnh báo '+warnings.length+' · Mới so với mốc '+added.length+' · Không còn xuất hiện '+absent.length,
    ...errors.map(x=>'Lỗi '+x),...added.map(x=>'Mới '+x),...absent.map(x=>'Vắng '+x)].join('\n\n')+'\n'
  console.log(summary)
  if(process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,summary)
  if(added.length) console.log('::warning::Có '+added.length+' cảnh báo ngoài mốc 49. Xem Summary.')
  if(errors.length) process.exitCode=1
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) await main()
