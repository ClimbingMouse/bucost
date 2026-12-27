import {accounts,Action,cash,kinds,localDay,monthSummary,Reply,State,themes} from './model'
import {money} from './recognition'

async function pick(title:string,message:string,options:string[]){
  const a=new Alert()
  a.title=title
  a.message=message
  options.forEach(v=>a.addAction(v))
  a.addCancelAction('取消')
  return a.presentAlert()
}
const escapeText=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
const month=()=>localDay().slice(0,7)
async function ledger(state:State){
  const m=monthSummary(state.rows,month())
  const [bg,accent,ink]=[
    ['#fff8ec','#ffe0a0','#503325'],['#f3faf0','#c7ebbf','#244d40'],['#f6f6ff','#d3ddff','#354574']
  ][state.theme]
  const rows=state.rows.slice(0,60).map(r=>`<section>
    <strong>${r.kind==='expense'?'−':'+'}${cash(r.cents)}</strong>
    <b>${escapeText(r.note||r.category)}</b><br>
    <small>${r.day} · ${r.account} · ${r.id.slice(0,8)}</small></section>`).join('')
  const view=new WebView()
  await view.loadHTML(`<!doctype html><html lang="zh"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline'">
<style>
body{color:${ink};background:${bg};font:16px -apple-system,sans-serif;padding:12px;margin:auto;max-width:520px}
header,section{background:white;border-radius:16px;margin:8px 0;padding:15px;overflow-wrap:anywhere}
header{background:${accent}}strong{float:right;margin-left:8px}small{opacity:.8;line-height:1.9}h1{margin:8px 0}
</style>
<header>🥐 日常账本 · ${month()} 支出<h1>¥${cash(m.expense)}</h1>
收入 ${cash(m.income)}　 结余 ${cash(m.net)}</header>
<p>最近记录 · ${state.rows.length} 笔</p>${rows||'<section>还没有记录，请关闭此页后点「记一笔」。</section>'}
<small>布记 P1.2 · 只读，最多显示最近 60 笔。关闭后返回菜单。</small></html>`)
  await view.present(false)
}
async function add(command:(action:Action)=>Reply){
  const mode=await pick('记一笔','选择收支类型',['支出','收入'])
  if(mode<0)return
  const kind=mode===0?'expense':'income'
  const category=kinds[kind][await pick('选择分类','',kinds[kind])]
  if(!category)return
  const account=accounts[await pick('选择账户','',accounts)]
  if(!account)return
  const a=new Alert()
  a.title=category+' · '+account
  a.message='金额（元）、备注（可选）、日期'
  a.addTextField('金额')
  a.addTextField('备注')
  a.addTextField('YYYY-MM-DD',localDay())
  a.addAction('保存')
  a.addCancelAction('取消')
  if(await a.presentAlert()!==0)return
  const amount=a.textFieldValue(0)
  const note=a.textFieldValue(1)||''
  const day=a.textFieldValue(2)
  if(!money(amount)||note.length>80||!/^\d{4}-\d{2}-\d{2}$/.test(day)||localDay(new Date(day+'T12:00:00'))!==day){
    await pick('未保存','请检查金额、日期和备注长度。',['好'])
    return
  }
  return command({op:'add',amount,draft:{kind,category,account,note,day}}).message
}
export async function launch(read:()=>State,command:(a:Action)=>Reply,show:()=>Promise<void>,exportWeb:()=>Promise<string>,pair:()=>Promise<string>){
  let status=''
  for(;;){
    const state=read(),m=monthSummary(state.rows,month())
    const summary=state.bad?'账本含异常文件，写入已暂停':
      '本月 '+m.items.length+' 笔 · 支出 ¥'+cash(m.expense)+'\n收入 ¥'+cash(m.income)+' · 结余 ¥'+cash(m.net)
    const action=await pick('布记 1.0 · 快捷账本',summary+(status?'\n'+status:''),['查看账本（兼容版）','记一笔','最近记录与撤销','换肤','打开交互首页','导出到网页版（明文）','私人中转'])
    if(action<0)return
    status=''
    if(action===0)await ledger(state)
    if(action===1&&!state.bad)status=await add(command)||''
    if(action===2){
      const rows=state.rows.slice(0,8)
      if(!rows.length){status='暂无记录';continue}
      const selected=await pick('最近记录','点一笔查看详情',rows.map(r=>r.day.slice(5)+' '+r.category+' '+(r.kind==='income'?'+':'−')+cash(r.cents)))
      const row=rows[selected]
      if(!row)continue
      const choice=await pick(row.category+' · ¥'+cash(row.cents),row.day+' · '+row.account+'\n编号 '+row.id.slice(0,8)+'\n'+row.note,['撤销这笔记录'])
      if(choice===0)status=command({op:'void',id:row.id}).message
    }
    if(action===3){
      const value=await pick('手账主题',themes[state.theme],[...themes])
      if(value>=0)status=command({op:'theme',value}).message
    }
    if(action===4)await show()
    if(action===6)status=await pair()
    if(action===5){
      try{status=await exportWeb()}catch{status='导出取消或失败'}
    }
  }
}
