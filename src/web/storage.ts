import {valid,reduce,manual,type Action,type Change,type Reply} from '../p1/model'
const name='bucost-web-v1'
const db=new Promise<IDBDatabase>((resolve,reject)=>{
  const req=indexedDB.open(name,1)
  req.onupgradeneeded=()=>req.result.createObjectStore('events',{keyPath:'id'})
  req.onsuccess=()=>resolve(req.result)
  req.onerror=req.onblocked=()=>reject(Error('无法打开本机数据库'))
})
export async function ledger<T>(op:(events:Change[],append:(e:Change)=>void)=>T):Promise<T>{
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
export function execute(a:Action):Promise<Reply>{
  return ledger((events,append)=>{
    if(a.op==='refresh')return {state:reduce(events),message:''}
    const meta={v:1 as const,book:'daily' as const,id:crypto.randomUUID(),at:Date.now()}
    let e:Change
    if(a.op==='add')e=manual(a.draft,a.amount,meta)
    else if(a.op==='theme')e={...meta,kind:'theme',value:a.value}
    else if(a.op==='void'&&reduce(events).rows.some(r=>r.id===a.id))e={...meta,kind:'void',target:a.id}
    else throw Error('记录已变更，请刷新')
    append(e)
    return {state:reduce([...events,e]),message:e.kind==='theme'?'已更换主题':e.kind==='void'?'已撤销':'已记入 · '+e.id.slice(0,8)}
  })
}
export function merge(raw:string,save:boolean){
  const data=JSON.parse(raw)
  if(data?.format!=='bucost-events-v1'||!Array.isArray(data.events)||data.events.length>50000||!data.events.every(valid))throw Error('仅支持布记 P1 导出的有效副本')
  return ledger((events,append)=>{
    const ids=new Map(events.map(e=>[e.id,e]))
    const incoming:Change[]=[]
    for(const e of data.events as Change[]){
      const old=ids.get(e.id)
      if(old){
        if(JSON.stringify(old)!==JSON.stringify(e))throw Error('同一编号出现不同内容，已取消')
        continue
      }
      ids.set(e.id,e)
      incoming.push(e)
    }
    for(const e of incoming){
      if(e.kind==='void'){
        const target=ids.get(e.target)
        if(!target||!['expense','income'].includes(target.kind))throw Error('缺少对应原账，已取消')
      }
      if(save)append(e)
    }
    return {state:reduce([...events,...incoming]),changes:incoming.length,voids:incoming.filter(e=>e.kind==='void').length}
  })
}
