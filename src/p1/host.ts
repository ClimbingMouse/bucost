import {Action,Change,Reply,cash,localDay,manual,monthSummary,reduce,valid} from './model'
import {inspectPayment,money} from './recognition'
import {rules} from '../categories'
import {launch} from './native'
import {push,configure} from './upload'
declare const PAGE:string
const fm=FileManager.local()
const folder=fm.joinPath(fm.documentsDirectory(),'BuCost-P1-v1')
const path=(name:string)=>fm.joinPath(folder,name)
const meta=()=>({v:1 as const,book:'daily' as const,id:UUID.string(),at:Date.now()})
function logEntries(){
  const events:Change[]=[]
  let bad=0
  for(const name of fm.listContents(folder)){
    if(!name.endsWith('.json'))continue
    try{
      const e=JSON.parse(fm.readString(path(name)))
      if(!valid(e)||e.id+'.json'!==name)throw Error()
      events.push(e)
    }catch{bad++}
  }
  return {events,bad}
}
function read(){
  const {events,bad}=logEntries()
  return reduce(events,bad)
}
async function exportWeb(){
  const {events,bad}=logEntries()
  if(bad)return '文件异常，未导出'
  const payload=JSON.stringify({format:'bucost-events-v1',events})
  await DocumentPicker.exportString(payload,'BuCost-Phone-'+Date.now()+'.json')
  return '请到网页「数据」中选择已保存的文件'
}
function commit(e:Change){
  if(!valid(e))throw Error()
  const dest=path(e.id+'.json'),tmp=path(e.id+'.pending'),s=JSON.stringify(e)
  if(fm.fileExists(dest)||fm.fileExists(tmp))throw Error()
  fm.writeString(tmp,s)
  if(fm.readString(tmp)!==s)throw Error()
  fm.move(tmp,dest)
  if(fm.readString(dest)!==s)throw Error()
}
function command(a:Action):Reply{
  const state=read()
  if(a.op==='refresh')return {state,message:''}
  if(state.bad)return {state,message:'检测到异常文件，已暂停写入'}
  let e:Change
  if(a.op==='add')e=manual(a.draft,a.amount,meta())
  else if(a.op==='theme')e={...meta(),kind:'theme',value:a.value}
  else if(a.op==='void' && state.rows.some(r=>r.id===a.id)) e={...meta(),kind:'void',target:a.id}
  else throw Error()
  commit(e)
  return {state:read(),message:e.kind==='theme'?'已更换主题':e.kind==='void'?'已撤销':'已记入 · '+e.id.slice(0,8)}
}
function shortcut(arg:string){
  if(arg.startsWith('Q:')){
    const raw=arg.slice(2,10002)
    const {cents,reason}=inspectPayment(raw)
    if(!cents)return '请取消 · '+reason
    const account=raw.includes('微信支付')&&!raw.includes('支付宝')?'微信':raw.includes('支付宝')&&!raw.includes('微信支付')?'支付宝':''
    const merchant=raw.match(/(?:^|\n)\s*(?:商户(?:全称|名称)?|收款方|商家名称)[：: \t]+([^\r\n]{2,40})(?:\r?\n|$)/)?.[1]?.trim()
    const label=merchant&&/^[\u3400-\u9fff\da-zA-Z（）()· -]+$/.test(merchant)&&!/\d{6}/.test(merchant)?merchant:''
    const detail=account||label?' / '+(account||'待核对')+(label?' / '+label:''):''
    return '布记 P1 · 确认支出 ¥'+cash(cents)+detail+'？'
  }
  const match=/^SAVE:布记 P1 · 确认支出 ¥(\d{1,7}\.\d{2})(?: \/ (微信|支付宝|待核对)(?: \/ ([\u3400-\u9fff\da-zA-Z（）()· -]{2,40}))?)?？$/.exec(arg)
  const cents=match?money(match[1]):0
  if(!cents)return '未收到 P1 确认内容，未写入'
  const state=read()
  if(state.bad)return '账本有异常文件，已暂停写入'
  const now=new Date()
  const dup=state.rows.find(r=>r.source==='shortcut'&&r.cents===cents&&Math.abs(now.getTime()-r.at)<60000)
  if(dup)return '一分钟内已有同额快捷记录 '+dup.id.slice(0,8)+'，未重复记账'
  const note=match?.[3]||''
  const category=rules.find(([pattern])=>pattern.test(note))?.[1]||'未分类'
  const e:Change={...meta(),day:localDay(now),kind:'expense',source:'shortcut',category:['餐饮','交通','购物','居家','娱乐'].includes(category)?category:category==='饮品'?'餐饮':'未分类',account:match?.[2]||'待核对',note,cents}
  commit(e)
  return '已记支出 ¥'+cash(cents)+' · '+e.id.slice(0,8)
}
let stage='S0'
async function show(){
  stage='S1'
  const snapshot=JSON.stringify({state:read(),message:''}).replace(/</g,'\\u003c')
  const view=new WebView()
  stage='S2'
  // A replacement function keeps dollar signs in notes literal. Never embed notes as JS.
  await view.loadHTML(PAGE.replace('__BUCOST_SNAPSHOT__',()=>snapshot))
  stage='S3'
  const status=await view.evaluateJavaScript(
    '(()=>{const b=document.getElementById("boot");if(!b)return "S4";'+
    'if(!b.hidden)return (b.textContent.match(/B[1-5](?:-\\d+)?/)||["S5"])[0];'+
    'return document.querySelector("#app main footer button")&&typeof window.take==="function"&&typeof window.receive==="function"?"ready":"S6"})()'
  )
  if(status!=='ready'){
    if(typeof status==='string' && /^(?:B[1-5]|S[4-6])(-\d+)?$/.test(status)) stage=status
    throw Error('UI not ready')
  }
  const send=async(payload:Reply)=>{
    const encoded=JSON.stringify(JSON.stringify(payload)).replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029')
    await view.evaluateJavaScript('window.receive(JSON.parse('+encoded+'));true')
  }
  stage='S7'
  // Keep presentation on the main await path. Never hold a WebKit evaluation
  // open while waiting for user input, or run evaluations concurrently.
  let closed=false, failed=false
  let running:Promise<void>|undefined
  async function poll(){
    const raw=await view.evaluateJavaScript('window.take()')
    if(closed||!raw)return
    stage='S9'
    let reply:Reply
    try{reply=command(JSON.parse(raw))}
    catch{reply={state:read(),message:'操作未确认，请核对账本后再试'}}
    await send(reply)
  }
  const timer=Timer.schedule(350,true,()=>{
    if(!running&&!closed&&!failed){
      stage='S8'
      running=poll().catch(()=>{if(!closed)failed=true}).finally(()=>{running=undefined})
    }
  })
  try{await view.present(false)}
  finally{closed=true;timer.invalidate();await running}
  if(failed)throw Error('UI communication failed')
}
export async function main(){
  const input=args.shortcutParameter
  try{
    if(!fm.fileExists(folder))fm.createDirectory(folder,true)
    if(!input||input==='HOME')await launch(read,command,show,exportWeb,()=>configure(()=>logEntries().events))
    else if(typeof input==='string'&&(input.startsWith('Q:')||input.startsWith('SAVE:'))){
      let result=shortcut(input)
      if(result.startsWith('已记支出')){
        try{result+=await push(logEntries().events)}
        catch{result+=' · 仅本机，下一笔或手动重发'}
      }
      Script.setShortcutOutput(result)
    }
    else Script.setShortcutOutput('请使用 Q: 或 SAVE: 快捷指令')
  }catch{
    if(!input||input==='HOME'){
      const a=new Alert()
      a.title='布记 P1.2 · '+stage
      a.message='界面未就绪，请关闭后重开。无需删除脚本。'
      try{
        const state=read()
        const m=monthSummary(state.rows,localDay().slice(0,7))
        if(!state.bad)a.message+='\n本月只读摘要 · '+m.items.length+' 笔\n支出 ¥'+cash(m.expense)+' · 收入 ¥'+cash(m.income)
      }catch{}
      a.addAction('关闭')
      await a.presentAlert()
    }else Script.setShortcutOutput('执行中断，请打开布记核对记录')
  }finally{Script.complete()}
}
