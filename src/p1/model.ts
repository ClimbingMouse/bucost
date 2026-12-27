import { money } from './recognition'
export const themes=['奶油面包店','薄荷森林','蓝莓邮局'] as const
export const accounts=['待核对','微信','支付宝','现金','银行卡']
export const kinds={expense:['未分类','餐饮','交通','购物','居家','娱乐','其他'],income:['工资','奖金','其他']}
export type Draft={kind:keyof typeof kinds,day:string,account:string,category:string,note:string}
type Meta={v:1,id:string,at:number,book:'daily'}
export type Row=Meta & Draft & {cents:number,source:'manual'|'shortcut'}
export type Change=Row | Meta & ({kind:'void',target:string}|{kind:'theme',value:number})
export type State={rows:Row[],theme:number,bad:number}
export type Action={op:'refresh'}|{op:'add',draft:Draft,amount:string}|{op:'void',id:string}|{op:'theme',value:number}
export type Reply={state:State,message:string}
export const cash=(n:number)=>(n/100).toFixed(2)
export function localDay(d=new Date()){
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function goodDay(day:string){
  return typeof day==='string' && /^\d{4}-\d\d-\d\d$/.test(day) && localDay(new Date(day+'T12:00:00'))===day
}
const uuid=(s:string)=>typeof s==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(s)
export function valid(e:Change){
  if(!e||e.v!==1||e.book!=='daily'||!uuid(e.id)||!Number.isSafeInteger(e.at)||e.at<=0||e.at>8640000000000000)return false
  if(e.kind==='theme')return Number.isInteger(e.value)&&e.value>=0&&e.value<themes.length
  if(e.kind==='void')return uuid(e.target)
  return (e.kind==='income'||e.kind==='expense')&&goodDay(e.day)&&
    kinds[e.kind].includes(e.category)&&accounts.includes(e.account)&&
    typeof e.note==='string'&&e.note.length<=80&&Number.isSafeInteger(e.cents)&&
    e.cents>0&&e.cents<1e9&&(e.source==='manual'||e.source==='shortcut')
}
export function reduce(events:Change[],bad=0):State{
  const voids=new Set<string>(),rows:Row[]=[]
  let theme=0
  for(const e of [...events].sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id))){
    if(e.kind==='theme')theme=e.value
    else if(e.kind==='void')voids.add(e.target)
    else rows.push(e)
  }
  return {rows:rows.filter(r=>!voids.has(r.id)).sort((a,b)=>b.day.localeCompare(a.day)||b.at-a.at),theme,bad}
}
export function monthSummary(rows:Row[],month:string){
  const items=rows.filter(e=>e.day.slice(0,7)===month)
  let income=0,expense=0
  for(const e of items)if(e.kind==='income')income+=e.cents;else expense+=e.cents
  return {items,income,expense,net:income-expense}
}
export function manual(d:Draft,input:string,meta:Meta):Row{
  const {day,kind,category,account,note}=d
  const row={...meta,day,kind,category,account,note:note.trim(),source:'manual' as const,cents:money(input)}
  if(!valid(row))throw Error('invalid entry')
  return row
}
