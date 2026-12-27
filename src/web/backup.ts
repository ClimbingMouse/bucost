import type {Entry} from './book'
import {types,cash} from './book'
function b64(a:Uint8Array){
 let s=''
 for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192))
 return btoa(s)
}
const decode=(s:string)=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const bytes=(s:string)=>new TextEncoder().encode(s)
async function key(pass:string,salt:Uint8Array<ArrayBuffer>){
 const input=await crypto.subtle.importKey('raw',bytes(pass),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},input,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
export async function encrypt(text:string,pass:string){
 if(pass.length<10)throw Error('备份口令至少 10 位')
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
 const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(pass,salt),bytes(text))
 return JSON.stringify({format:'bucost-locked-1',salt:b64(salt),iv:b64(iv),cipher:b64(new Uint8Array(cipher))})
}
export async function decrypt(s:string,pass:string){
 const obj=JSON.parse(s)
 if(obj.format!=='bucost-locked-1')return obj
 try{
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(obj.iv)},await key(pass,decode(obj.salt)),decode(obj.cipher))
  return JSON.parse(new TextDecoder().decode(data))
 }catch{throw Error('口令不对或副本受损，未写入')}
}
export function csv(rows:Entry[]){
 const safe=(v:string)=>'"'+(/^[\s]*[=+\-@\t\r\n]/.test(v)?"'":'')+v.replaceAll('"','""')+'"'
 return '\uFEFF日期,时间,类型,金额,分类,子类,账户,对方账户,备注,标签,账本,计入收支,计入预算,编号\r\n'+rows.map(e=>[e.day,e.clock||new Date(e.at).toTimeString().slice(0,8),types[e.kind],cash(e.cents),e.category,e.sub||'',e.account,e.to||'',e.note,e.label||'',e.book==='daily'?'日常账本':e.book,e.count===false?'否':'是',e.budget===false?'否':'是',e.id].map(safe).join(',')).join('\r\n')
}
export function download(text:string,ext:string){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([text],{type:ext==='csv'?'text/csv;charset=utf-8':'application/json'}))
 a.download='BuCost-'+Date.now()+'.'+ext
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
