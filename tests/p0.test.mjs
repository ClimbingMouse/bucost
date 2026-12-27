import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
import {runInNewContext} from 'node:vm'
const src=readFileSync('BuCost.js','utf8')
const {money,inspectPayment}=runInNewContext(src.split('const fm =')[0]+';({money,inspectPayment})')
const candidate=text=>inspectPayment(text).cents
function harness(){
  const files=new Map(), notes=[], pages=[]
  const fm={
    temporaryDirectory:()=>'/tmp',
    remove:d=>{
      assert.match(d,/^\/tmp\/BuCost-drill-/)
      for(const k of files.keys()) if(k.startsWith(d+'/')) files.delete(k)
    },
    documentsDirectory:()=>'/local',joinPath:(a,b)=>a+'/'+b,
    fileExists:p=>files.has(p),createDirectory:()=>{},
    listContents:d=>[...files.keys()].filter(k=>k.startsWith(d+'/')).map(k=>k.split('/').pop()),
    writeString:(p,s)=>files.set(p,s),readString:p=>files.get(p)
  }
  async function run(input,choices){
    let output,done=false
    class Alert{
      addAction(){} addCancelAction(){} addTextField(_,v){this.v=v}
      textFieldValue(){return this.v}
      presentAlert(){notes.push(this.message); return choices.shift()??-1}
    }
    class WebView{
      loadHTML(s){pages.push(s)}
      evaluateJavaScript(){return true}
      present(){}
    }
    const ctx={Alert,WebView,FileManager:{local:()=>fm},UUID:{string:randomUUID},
      Script:{setShortcutOutput:s=>output=s,complete:()=>done=true},
      DocumentPicker:{exportString:s=>files.set('copy',s),openFile:()=>'copy'},
      args:{shortcutParameter:input},config:{runsInApp:input==='HOME'}}
    await runInNewContext('(async()=>{'+src+'})()',ctx)
    assert.ok(done)
    return output
  }
  return {files,run,notes,pages,fm}
}
test('native confirmation preview never writes or invokes host UI; confirmed save is visible from home',async()=>{
 const {run,notes,pages,files}=harness()
 const preview=await run('Q:支付成功\n₴ ·28.50\nPRIVATE',[])
 assert.equal(preview,'确认测试支出 ¥28.50？')
 assert.equal(files.size,0)
 const result=await run('SAVE:'+preview,[])
 assert.match(result,/已读回 ¥28.50/)
 assert.match(await run('SAVE:'+preview,[]),/未重复写入/)
 assert.equal(files.size,1)
 assert.ok(![...files.values()][0].includes('PRIVATE'))
 assert.equal(notes.length+pages.length,0)
 await run('HOME',[0,-1])
 assert.ok(pages[0].includes(result.split(' · ')[1]))
})
test('background rejects OCR errors, malformed confirmation and failed write without UI',async()=>{
 const {run,notes,pages,files,fm}=harness()
 const err=await run('Q:支付失败 ¥28.50',[])
 assert.match(err,/请取消/)
 for(const s of [err,'28.50','确认测试支出 ¥0.00？','确认测试支出 ¥28.50？\n实付 1']){
   assert.match(await run('SAVE:'+s,[]),/未写入/)
 }
 fm.writeString=()=>{}
 assert.match(await run('SAVE:'+await run('Q:支付成功 ¥28.50',[]),[]),/中断/)
 assert.equal(files.size+notes.length+pages.length,0)
})
test('restore into empty temporary storage, read back all fields, keep active ledger unchanged',async()=>{
 const {run,files,notes}=harness()
 await run('HOME',[1,0,0,2,-1])
 const original=new Map(files)
 await run('HOME',[4,0,-1])
 assert.match(notes.at(-2),/恢复成功 · 1 笔 · ¥12.34.*逐笔一致.*原账本未变/s)
 assert.deepEqual(files,original)
 const legacy=JSON.parse(files.get('copy'))
 delete legacy.schema
 files.set('copy',JSON.stringify(legacy))
 await run('SAVE:确认测试支出 ¥28.50？',[])
 const newer=new Map(files)
 await run('HOME',[4,0,-1])
 assert.match(notes.at(-2),/与本机不同/)
 assert.deepEqual(files,newer)
})
test('invalid, duplicate and unsupported backups are rejected, partial restore cleaned up',async()=>{
 const {run,files,notes,fm}=harness()
 await run('SAVE:确认测试支出 ¥28.50？',[])
 await run('HOME',[1,0,0,2,-1])
 const raw=files.get('copy')
 const data=JSON.parse(raw)
 const row=data.rows[0]
 for(const invalid of ['{',JSON.stringify({...data,schema:2}),JSON.stringify({...data,rows:[row,row]}),
   JSON.stringify({...data,rows:[{...row,id:'../outside'}]})]){
   files.set('copy',invalid)
   const before=new Map(files)
   await run('HOME',[4,0,-1])
   assert.match(notes.at(-2),/未覆盖/)
   assert.deepEqual(files,before)
 }
 files.set('copy',raw)
 const before=new Map(files)
 let writes=0
 fm.writeString=(p,s)=>{
   if(++writes===2) throw Error('out of space')
   files.set(p,s)
 }
 await run('HOME',[4,0,-1])
 assert.equal(writes,2)
 assert.match(notes.at(-2),/未覆盖/)
 assert.deepEqual(files,before)
})
test('amount rules reject ambiguity, failed payments and malformed input',()=>{
 assert.equal(money('0.01'),1)
 assert.equal(candidate('支付成功\n￥ 28.50\n商户'),2850)
 assert.equal(candidate('实付金额：9.9'),990)
 for(const text of ['支付失败 ¥9.99','原价 ¥30 实付 ¥20','退款 ¥2','支付成功\n12:00','¥1,250.00','￥0.001','订单 123456']) assert.equal(candidate(text),0,text)
})
test('screenshot with garbled currency after success label prefills only the adjacent amount',async()=>{
 const ocr='09:51\n18 minutes ago\n11 lines (6 loc) · 128 Bytes\nPreview\nCode\nBlame\n•支付成功\n₴ ·28.50\n布记面包店\n微信支付'
 const {run,files}=harness()
 assert.match(await run('P0:'+ocr,[0]),/已读回 ¥28\.50/)
 assert.equal(JSON.parse([...files.values()][0]).cents,2850)
 assert.equal(candidate('付款成功\r\n￥ • 28.50 元'),2850)
 for(const s of [ocr+'\n原价 ¥30',ocr+'\n退款','₴ ·28.50','支付成功\n₴ ·09:51','支付成功\n₴ ·28.500','支付成功\n订单 28.50','支付成功\n₴ ·28.50%']) assert.equal(candidate(s),0,s)
})
test('OCR layout variations, noise and private diagnostics',async()=>{
 for(const sample of ['•支付成功\n℈ •28.50','支付成功 ₲ ·28.50','支 付 成 功\u2028\u200e₴ ⋅２８．５０','付款成功\r\n¥28 . 50','支付成功\n₴ ·\n28.50']){
   assert.equal(candidate('09:51\n128 Bytes\n'+sample+'\n布记面包店'),2850,sample)
 }
 for(const [raw,code] of [['','E1'],['支付失败','E2'],['¥0','E3'],['支付成功\n℈ •28.50\n实付 25','E4'],['PRIVATE 支付成功\n12:34','E5']]){
   const {notes,run,files}=harness()
   await run('P0:'+raw,[-1])
   assert.ok(notes[0].startsWith(code))
   assert.ok(!notes[0].includes('PRIVATE'))
   assert.equal(files.size,0)
 }
})
test('two entry points share storage after reload, export and compare, no OCR saved',async()=>{
 const {run,pages,notes,files}=harness()
 await run('HOME',[1,0,0,-1])
 const result=await run('P0:支付成功\n¥28.50\nPRIVATE',[0])
 assert.match(result,/28.50.*共 2 笔/)
 await run('HOME',[0,2,3,0,-1])
 assert.ok(notes.includes('与本机一致'))
 assert.match(pages.at(-1),/40\.84/)
 assert.ok(pages.at(-1).includes(result.split(' · ')[1]))
 assert.ok(![...files.values()].join('').includes('PRIVATE'))
 files.set('copy','{}')
 await run('HOME',[3,0,-1])
 assert.match(notes.at(-2),/不一致/)
})
test('cancel and duplicate do not write, deliberate repeat allowed',async()=>{
 const {run,files}=harness()
 const text='P0:支付成功 ¥12.34'
 await run(text,[-1])
 await run('P0:待付款 ¥10',[0])
 assert.equal(files.size,0)
 await run(text,[0])
 assert.match(await run(text,[0,-1]),/重复已取消/)
 assert.equal(files.size,1)
 await run(text,[0,0])
 assert.equal(files.size,2)
})
test('readback mismatch never reports success, corrupted records isolated',async()=>{
 const {run,fm,pages}=harness()
 fm.writeString=(p)=>{}
 assert.match(await run('P0:实付 1.23',[0]),/中断/)
 const h=harness()
 h.files.set('/local/BuCost-P0-v1/bad.json','{')
 await h.run('HOME',[0,-1])
 assert.match(h.pages[0],/1 份异常/)
 assert.equal(pages.length,0)
})
