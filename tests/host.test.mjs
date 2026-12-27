import {runtime} from './runtime.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('failed boot shows native status and read-only totals instead of presenting an empty sheet',async()=>{
 const {run,files}=runtime()
 await run('SAVE:'+await run('Q:支付成功 ¥28.50'))
 const messages=[]
 class Dialog{
   addAction(){} addCancelAction(){}
   presentAlert(){if(this.title.includes('快捷账本'))return 4;messages.push(this.title+' '+this.message);return -1}
 }
 let presented=false
 class EmptyView{
   loadHTML(){}
   evaluateJavaScript(){return 'B2-15'}
   present(){presented=true}
 }
 await run('HOME',EmptyView,Dialog)
 assert.equal(presented,false)
 assert.match(messages[0],/P1\.2 · B2-15.*28\.50/s)
 assert.equal(files.size,1)
})
test('native menu adds without WebView and shares an escaped static ledger with shortcuts',async()=>{
 const {run,files}=runtime()
 const commands=[1,0,1,1,0,0,-1]
 const states=[]
 let html=''
 class Menu{
   addAction(){} addCancelAction(){} addTextField(){}
   textFieldValue(i){return ['12.34','<b>早餐</b>','2026-01-10'][i]}
   presentAlert(){states.push(this.message);return commands.shift()??-1}
 }
 class StaticView{
   loadHTML(s){html=s}
   present(){}
 }
 await run('SAVE:'+await run('Q:支付成功 ¥28.50'))
 await run('HOME',StaticView,Menu)
 assert.equal(files.size,2)
 assert.match(html,/&lt;b&gt;早餐/)
 assert.match(html,/28\.50/)
 assert.doesNotMatch(html,/<script/i)
 assert.ok(states.some(s=>s.includes('已记入')))
 commands.push(2,0,0,-1)
 await run('HOME',undefined,Menu)
 assert.equal(files.size,3)
 assert.ok(states.some(s=>s.includes('已撤销')))
})
test('P1 shortcut preserves P0 files, reads back and handles duplicates and corrupt files',async()=>{
 const {run,files}=runtime()
 files.set('/local/BuCost-P0-v1/test.json','P0 kept')
 const q=await run('Q:支付成功\n₴ •28.50')
 assert.equal(q,'布记 P1 · 确认支出 ¥28.50？')
 assert.equal(files.size,1)
 assert.match(await run('SAVE:确认测试支出 ¥28.50？'),/未写入/)
 assert.match(await run('SAVE:'+q),/已记支出/)
 assert.match(await run('SAVE:'+q),/未重复/)
 assert.equal(files.size,2)
 assert.equal(files.get('/local/BuCost-P0-v1/test.json'),'P0 kept')
 files.set('/local/BuCost-P1-v1/invalid.json','{}')
 assert.match(await run('SAVE:'+q),/暂停写入/)
})
test('failed write cannot return success',async()=>{
 const {run,fm}=runtime()
 fm.writeString=()=>{}
 assert.match(await run('SAVE:'+await run('Q:实付 15.23')),/中断/)
})
