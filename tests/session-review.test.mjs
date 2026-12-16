import {test} from 'node:test'
import assert from 'node:assert/strict'
import {delta,waitForPublic} from '../qa/session-review.mjs'
const target='2026-12-16'
const html=d=>'<p data-role="coverage-eod-label">EOD '+d+'.12.2026</p>'
const noop=async()=>{}
test('same count, changed ticker',()=>assert.deepEqual(delta(['A | Y'],['A | X']),{added:['A | Y'],absent:['A | X']}))
test('retry transient network error and stale page',async()=>{
 let n=0
 await waitForPublic(target,()=>{if(++n===1)throw Error('timeout');return html(n===2?15:16)},noop,3)
 assert.equal(n,3)
})
test('bounded stale failure',async()=>{
 let n=0
 await assert.rejects(waitForPublic(target,()=>{n++;return html(15)},noop,2),/chưa cập nhật/)
 assert.equal(n,2)
})
test('reject newer and invalid markers',async()=>{
 for(const page of [html(17),'']) await assert.rejects(waitForPublic(target,()=>page,noop,1),/newer|invalid/)
})
