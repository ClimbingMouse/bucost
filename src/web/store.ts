import {ref,shallowRef,computed} from 'vue'
import {replay,localDay,type Event} from './book'
import {snapshot,write} from './storage'
import {open,credentials} from '../sync'
export const log=shallowRef<Event[]>([])
export const state=computed(()=>replay(log.value))
export const book=ref('daily')
export const rows=computed(()=>state.value.rows.filter(r=>r.book===book.value))
export const month=ref(localDay().slice(0,7))
export const today=ref(localDay())
export const toast=ref('')
export const busy=ref(false)
export const modal=ref('')
export const syncInfo=ref('')
export const link='bucost-private-pair'
let timer:number
export function notify(text:string){
 clearTimeout(timer)
 toast.value=text
 timer=window.setTimeout(()=>toast.value='',3100)
}
export async function save(events:Event[],text='已保存'){
 if(busy.value)return false
 busy.value=true
 try{
   const result=await write(events)
   log.value=result.events
   modal.value=''
   notify(text)
   return true
 }catch(err){notify(err instanceof Error?err.message:'未能保存，请检查空间');return false}
 finally{busy.value=false}
}
export async function receive(config:string){
 const p=credentials(config)
 const res=await fetch(p.url+'/inbox',{headers:{Authorization:'Bearer '+p.token},redirect:'error',cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Error('连接失败，请核对令牌')
 const s=await res.text()
 if(!s)return []
 const events=open(s,p.key)
 if(!Array.isArray(events)||events.some(e=>e.book!=='daily'||['theme','limit'].includes(e.kind)))throw Error('非快捷账本')
 return events
}
let receiving=false
export async function refresh(manual=false){
 if(receiving||busy.value)return
 receiving=true
 try{
  today.value=localDay()
  const local=await snapshot()
  log.value=local
  const config=localStorage.getItem(link)
  if(!config){if(manual)notify('已读取本机账本');return}
  const incoming=await receive(config)
  if(busy.value||config!==localStorage.getItem(link))return
  const result=await write(incoming)
  log.value=result.events
  syncInfo.value='上次收取 '+new Date().toLocaleTimeString()
  if(result.incoming.length)notify('日常账本新增 '+result.incoming.length+' 项变动')
  else if(manual)notify('暂无新记录')
 }catch{syncInfo.value='暂未收取，请检查网络或配对设置';if(manual)notify(syncInfo.value)}
 finally{receiving=false}
}
