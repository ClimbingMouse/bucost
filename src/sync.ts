import nacl from 'tweetnacl'
export type Pair={url:string,token:string,key:string}
const hex=(buf:Uint8Array)=>Array.from(buf,x=>x.toString(16).padStart(2,'0')).join('')
const bytes=(s:string)=>Uint8Array.from(s.match(/../g)!,x=>parseInt(x,16))
export function credentials(value:string):Pair{
 const {url,token,key}=JSON.parse(value)
 if(typeof url!=='string'||!/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/.test(url)||
    typeof token!=='string'||!/^[A-Za-z0-9_-]{32,128}$/.test(token)||typeof key!=='string'||!/^[a-f0-9]{64}$/.test(key))throw Error('请核对地址及配对信息')
 return {url,token,key}
}
export function seal(data:unknown,key:string,nonce:string){
 const msg=JSON.stringify(data).replace(/[^\x20-\x7e]/g,ch=>'\\u'+ch.charCodeAt(0).toString(16).padStart(4,'0'))
 return nonce+hex(nacl.secretbox(Uint8Array.from(msg,c=>c.charCodeAt(0)),bytes(nonce),bytes(key)))
}
export function open(text:string,key:string){
 if(!/^[\da-f]+$/.test(text)||text.length<80||text.length%2!==0||text.length>8000000)throw Error('无效信封')
 const raw=nacl.secretbox.open(bytes(text.slice(48)),bytes(text.slice(0,48)),bytes(key))
 if(!raw)throw Error('配对密钥不一致')
 let json=''
 for(let i=0;i<raw.length;i+=4096)json+=String.fromCharCode(...raw.subarray(i,i+4096))
 return JSON.parse(json)
}
