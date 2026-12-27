import {readFileSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
import {runInNewContext} from 'node:vm'
const src=readFileSync('BuCost-P1.js','utf8')
export function runtime(){
 const files=new Map()
 const fm={
   documentsDirectory:()=>'/local',joinPath:(a,b)=>a+'/'+b,
   fileExists:k=>files.has(k),createDirectory:()=>{},
   listContents:d=>[...files.keys()].filter(k=>k.startsWith(d+'/')).map(k=>k.split('/').pop()),
   writeString:(k,v)=>files.set(k,v),readString:k=>files.get(k),
   move:(a,b)=>{files.set(b,files.get(a));files.delete(a)}
 }
 async function run(input,WebView,Alert,DocumentPicker,extra={}){
   let out,done=false
   const Timer={schedule(ms,repeat,fn){
     const handle=setInterval(fn,ms)
     return {invalidate:()=>clearInterval(handle)}
   }}
   const context={FileManager:{local:()=>fm},UUID:{string:randomUUID},WebView,Alert,Timer,DocumentPicker,...extra,
    args:{shortcutParameter:input},Script:{complete(){done=true},setShortcutOutput(v){out=v}}}
   await runInNewContext('(async()=>{'+src+'})()',context)
   if(!done)throw Error('incomplete')
   return out
 }
 return {run,files,fm}
}
