import {ref} from 'vue'
import type {Action,Reply} from './model'
export const reply=ref<Reply>()
export const pending=ref(false)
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
  queued=JSON.stringify(a)
}
