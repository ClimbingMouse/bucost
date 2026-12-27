import {runtime} from './runtime.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('failed boot shows native status and read-only totals instead of presenting an empty sheet',async()=>{
 const {run,files}=runtime()
 await run('SAVE:'+await run('Q:支付成功 ¥28.50'))
 const messages=[]
 class Dialog{
   addAction(){}
   presentAlert(){messages.push(this.title+' '+this.message)}
 }
 let presented=false
 class EmptyView{
   loadHTML(){}
   evaluateJavaScript(){return 'B2-15'}
   present(){presented=true}
 }
 await run('HOME',EmptyView,Dialog)
 assert.equal(presented,false)
 assert.match(messages[0],/P1\.1 · B2-15.*28\.50/s)
 assert.equal(files.size,1)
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
