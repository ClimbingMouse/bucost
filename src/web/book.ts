import {localDay,cash} from '../p1/model'
import {money} from '../p1/recognition'
export {localDay,cash,money}
export const types={expense:'支出',income:'收入',transfer:'转账',refund:'退款',plus:'调增',minus:'调减'}
export type Kind=keyof typeof types
export type Base={v:1,id:string,book:string,at:number}
export type Entry=Base&{kind:Kind,cents:number,day:string,category:string,account:string,note:string,source:'manual'|'shortcut'|'kapi',to?:string,sub?:string,label?:string,split?:string,originalBook?:string,count?:boolean,budget?:boolean,clock?:string}
export type Event=Entry|Base&({kind:'theme',value:number}|{kind:'void',target:string}|{kind:'limit',month:string,value:number})
export const uid=()=>crypto.randomUUID()
export const base=(book='daily'):Base=>({book,id:uid(),v:1,at:Date.now()})
export const isEntry=(e:Event):e is Entry=>Object.prototype.hasOwnProperty.call(types,e.kind)
const uuid=(v:string)=>typeof v==='string'&&/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(v)
const str=(v:unknown,max=80)=>typeof v==='string'&&v.length<=max
export function valid(e:Event){
 if(!e||!uuid(e.id)||e.v!==1||!str(e.book)||!e.book.trim()||!Number.isSafeInteger(e.at)||e.at<=0||e.at>8640000000000000)return false
 if(e.kind==='void')return uuid(e.target)
 if(e.kind==='theme')return [0,1,2].includes(e.value)
 if(e.kind==='limit')return /^\d{4}-\d\d$/.test(e.month)&&Number.isSafeInteger(e.value)&&e.value>=0&&e.value<1e9
 return isEntry(e)&&Number.isSafeInteger(e.cents)&&e.cents>0&&e.cents<1e9&&str(e.day)&&/^\d{4}-\d\d-\d\d$/.test(e.day)&&localDay(new Date(e.day+'T12:00'))===e.day&&
 str(e.note,2000)&&str(e.account)&&!!e.account.trim()&&str(e.category)&&!!e.category.trim()&&
 ['manual','shortcut','kapi'].includes(e.source)&&
 [e.to,e.sub,e.label,e.split,e.originalBook,e.clock].every(x=>x===undefined||str(x,2000))&&
 [e.budget,e.count].every(x=>x===undefined||typeof x==='boolean')&&
 (e.kind!=='transfer'||(!!e.to?.trim()&&e.to!==e.account))
}
export function replay(log:Event[]){
 const removed=new Set<string>(),items:Entry[]=[],limits=new Map<string,number>(),books=new Set(['daily'])
 let theme=0
 for(const e of [...log].sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id))){
   books.add(e.book)
   if(e.kind==='void')removed.add(e.target)
   else if(e.kind==='theme')theme=e.value
   else if(e.kind==='limit')limits.set(e.book+'/'+e.month,e.value)
   else items.push(e)
 }
 return {theme,limits,books:[...books],rows:items.filter(e=>!removed.has(e.id)).sort((a,b)=>b.day.localeCompare(a.day)||b.at-a.at)}
}
export function totals(rows:Entry[]){
 let income=0,expense=0,used=0
 for(const r of rows){
  const cost=r.kind==='expense'?r.cents:r.kind==='refund'?-r.cents:0
  if(r.count!==false){expense+=cost;if(r.kind==='income')income+=r.cents}
  if(r.budget!==false)used+=cost
 }
 return {income,expense,used,net:income-expense}
}
export function balances(rows:Entry[]){
 const result=new Map<string,number>()
 function add(name:string,n:number){result.set(name,(result.get(name)||0)+n)}
 for(const e of rows){
   add(e.account,(['expense','minus','transfer'].includes(e.kind)?-1:1)*e.cents)
   if(e.kind==='transfer')add(e.to!,e.cents)
 }
 return [...result]
}
export function shift(month:string,n:number){
 const date=new Date(month+'-01T12:00')
 date.setMonth(date.getMonth()+n)
 return localDay(date).slice(0,7)
}
export function days(month:string){
 const first=new Date(month+'-01T12:00')
 const gap=(first.getDay()+6)%7
 const count=new Date(first.getFullYear(),first.getMonth()+1,0).getDate()
 return Array.from({length:gap+count},(_,i)=>i<gap?'':month+'-'+String(i-gap+1).padStart(2,'0'))
}
import {rules} from '../categories'
export function infer(note:string,rows:Entry[]=[]){
 return rows.find(e=>e.note&&e.note===note&&e.category!=='未分类')?.category||rules.find(t=>t[0].test(note))?.[1]||'未分类'
}
export function sticker(e:Entry){
 return rules.find(t=>t[0].test(e.note+' '+e.sub+' '+e.category))?.[2]??(e.kind==='income'?7:e.kind==='transfer'?8:15)
}
export function parseSentence(raw:string,book:string,account:string,rows:Entry[]){
 let day=localDay()
 const parts=raw.trim().split(/[，,。；;\n]/).map(s=>s.trim()).filter(Boolean)
 if(!parts.length||parts.length>30)throw Error('请用逗号分开每一笔')
 return parts.map((part,i):Entry=>{
   const rel=part.match(/^(今天|昨天|前天)/)?.[0]
   if(rel){const d=new Date();d.setDate(d.getDate()-['今天','昨天','前天'].indexOf(rel));day=localDay(d)}
   const s=part.replace(/^(今天|昨天|前天)/,'').trim()
   const m=s.match(/^([^\d.+\-]+?)\s*(\d+(?:\.\d{1,2})?)\s*(?:块钱|元|块)?$/)
   if(!m||!money(m[2])||!m[1].trim())throw Error('第 '+(i+1)+' 笔不明确，请用「午餐28，地铁4」格式')
   const note=m[1].trim()
   const kind=/收到|收入|工资|奖金|薪水/.test(note)?'income':/退款/.test(note)?'refund':'expense'
   return {...base(book),day,cents:money(m[2]),kind,note,category:infer(note,rows),source:'manual',account}
 })
}
