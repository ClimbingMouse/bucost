import {ref} from 'vue'
import type {Action,Reply} from './model'
export const reply=ref<Reply>()
export const pending=ref(false)
let deliver:undefined|((input:string)=>void)
let queued:string|undefined
Object.assign(window,{
  take(fn:(input:string)=>void){
    if(queued){const value=queued;queued=undefined;fn(value)}
    else deliver=fn
  },
  receive(data:Reply){reply.value=data;pending.value=false}
})
export function dispatch(a:Action){
  if(pending.value)return
  pending.value=true
  const value=JSON.stringify(a)
  if(deliver){const fn=deliver;deliver=undefined;fn(value)}
  else queued=value
}
