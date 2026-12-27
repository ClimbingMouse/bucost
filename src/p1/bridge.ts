import {ref} from 'vue'
import type {Action,Reply} from './model'
export const reply=ref<Reply>()
export const pending=ref(false)
type WebPort={
  execute:(a:Action)=>Promise<Reply>,
  merge:(s:string,save:boolean)=>Promise<{state:Reply['state'],changes:number,voids:number}>,
  backup:()=>Promise<string>
}
export let web:WebPort|undefined
export function connect(port:WebPort){web=port}
let queued=''
Object.assign(window,{
  take(){
    const value=queued
    queued=''
    return value
  },
  receive(data:Reply){reply.value=data;pending.value=false}
})
export function dispatch(a:Action){
  if(pending.value)return
  pending.value=true
  if(web){
    web.execute(a).then(r=>{reply.value=r}).catch(()=>{alert('操作失败，请检查输入、设备空间并刷新')})
      .finally(()=>{pending.value=false})
    return
  }
  queued=JSON.stringify(a)
}
