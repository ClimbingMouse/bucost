import {valid,isEntry,type Event} from './book'
const name='bucost-web-v1'
const db=new Promise<IDBDatabase>((resolve,reject)=>{
  const req=indexedDB.open(name,1)
  req.onupgradeneeded=()=>req.result.createObjectStore('events',{keyPath:'id'})
  req.onsuccess=()=>resolve(req.result)
  req.onerror=req.onblocked=()=>reject(Error('无法打开本机数据库'))
})
export async function ledger<T>(op:(events:Event[],append:(e:Event)=>void)=>T):Promise<T>{
  const conn=await db
  return new Promise((resolve,reject)=>{
    const tx=conn.transaction('events','readwrite')
    const store=tx.objectStore('events')
    const req=store.getAll()
    let result:T
    tx.oncomplete=()=>resolve(result)
    tx.onabort=()=>reject(Error('保存失败，请检查设备可用空间'))
    req.onsuccess=()=>{
      try {
        if(!req.result.every(valid))throw Error('本地记录异常，已暂停写入')
        result=op(req.result,e=>{
          if(!valid(e))throw Error('记录格式错误')
          store.add(e)
        })
      }catch(err){tx.abort();reject(err)}
    }
  })
}

export function snapshot(){return ledger(events=>events)}
export function write(additions:Event[],preview=false){
 if(!Array.isArray(additions)||additions.length>50000||!additions.every(valid))throw Error('文件包含无效记录')
 return ledger((events,append)=>{
  const ids=new Map(events.map(e=>[e.id,e]))
  const incoming:Event[]=[]
  for(const e of additions){
   const old=ids.get(e.id)
   if(old){
    const canonical=(v:Event)=>JSON.stringify(v,Object.keys(v).sort())
    if(canonical(old)!==canonical(e))throw Error('相同编号的记录有冲突，已取消')
    continue
   }
   ids.set(e.id,e)
   incoming.push(e)
  }
  for(const e of incoming){
   if(e.kind==='void'){
    const target=ids.get(e.target)
    if(!target||!isEntry(target)||e.book!==target.book)throw Error('找不到撤销对应的记录')
   }
   if(!preview)append(e)
  }
  return {events:[...events,...incoming],incoming}
 })
}
