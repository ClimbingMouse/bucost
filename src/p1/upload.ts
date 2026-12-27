import {credentials,seal} from '../sync'
import type {Change} from './model'
const slot='BuCost.1.relay'
export async function push(events:Change[]){
 if(typeof Keychain==='undefined'||!Keychain.contains(slot))return ''
 const {url,token,key}=credentials(Keychain.get(slot))
 const req=new Request(url+'/inbox')
 req.method='PUT'
 req.headers={Authorization:'Bearer '+token,'Content-Type':'text/plain'}
 req.timeoutInterval=5
 req.onRedirect=()=>{throw Error('redirect')}
 // UUIDs supply a fresh, public nonce for each snapshot.
 const nonce=(UUID.string()+UUID.string()).replace(/-/g,'').toLowerCase().slice(0,48)
 const entries=events.filter(e=>e.kind!=='theme')
 req.body=seal(entries,key,nonce)
 if(await req.loadString()!=='ok'||req.response.statusCode!==200)throw Error('发送失败')
 return ' · 已发送密文'
}
export async function configure(read:()=>Change[]){
 const a=new Alert()
 a.title='私人中转'
 a.message='仅配对自己的服务。将发送本脚本账本的全部收支与撤销记录，先在设备上加密。'
 const linked=Keychain.contains(slot)
 if(linked){
  a.addAction('重新发送')
  a.addAction('解除配对')
 }else{
  a.addSecureTextField('粘贴网页生成的配对码')
  a.addAction('连接并发送')
 }
 a.addCancelAction('取消')
 const action=await a.presentAlert()
 if(action<0)return ''
 if(action===1){Keychain.remove(slot);return '已停止自动发送'}
 try{
   if(!linked)Keychain.set(slot,JSON.stringify(credentials(a.textFieldValue(0))))
   await push(read())
   return '已发送加密副本'
 }catch{
   if(!linked)Keychain.remove(slot)
   return '请检查配对码和网络'
 }
}
