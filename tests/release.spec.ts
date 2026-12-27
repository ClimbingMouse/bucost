import {test,expect} from 'vitest'
import {base,balances,totals,replay,parseSentence,days,valid,type Entry} from '../src/web/book'
import {encrypt,decrypt,csv} from '../src/web/backup'
import {open} from '../src/sync'
import {runtime} from './runtime.mjs'
import worker from '../relay/worker.mjs'
const row:Entry={...base(),day:'2026-12-02',cents:2800,kind:'expense',category:'餐饮',account:'微信',source:'manual',note:'=1+1'}
test('balance changes without counting transfers or adjustments as spending',()=>{
 const set:Entry[]=[row,{...row,kind:'plus',cents:50000},{...row,kind:'transfer',to:'银行卡',cents:10000},{...row,kind:'refund',cents:800}]
 expect(set.every(valid)).toBe(true)
 expect(totals(set)).toEqual({income:0,expense:2000,used:2000,net:-2000})
 expect(balances(set)).toEqual([['微信',38000],['银行卡',10000]])
 expect(totals([{...row,budget:false}]).used).toBe(0)
 expect(totals([{...row,count:false}]).expense).toBe(0)
 expect(valid({...row,kind:'transfer',to:row.account})).toBe(false)
 expect(csv([row])).toContain("'=1+1")
})
test('language, calendar, budget and removal replay',()=>{
 const entries=parseSentence('昨天午餐28，地铁4，今天工资5000','daily','现金',[])
 expect(totals(entries).net).toBe(496800)
 expect(entries[0].day).toEqual(entries[1].day)
 expect(entries[0].day).not.toEqual(entries[2].day)
 expect(()=>parseSentence('午饭15和奶茶12','daily','微信',[])).toThrow()
 const state=replay([...entries,{...base(),kind:'void',target:entries[0].id},{...base(),kind:'limit',month:'2026-10',value:6400}])
 expect(state.limits.get('daily/2026-10')).toBe(6400)
 expect(state.rows.length).toBe(2)
 expect(days('2024-02').filter(Boolean).length).toBe(29)
})
test('encrypted backup round trip, wrong passphrase and altered ciphertext',async()=>{
 const value={format:'bucost-events-v1',events:[row]}
 const pass='test-only-随机-123'
 const a=await encrypt(JSON.stringify(value),pass)
 expect(a).not.toContain('餐饮')
 expect(await decrypt(a,pass)).toEqual(value)
 await expect(decrypt(a,'invalid-key')).rejects.toThrow()
 const tampered=JSON.parse(a)
 tampered.cipher=(tampered.cipher[0]==='Q'?'X':'Q')+tampered.cipher.slice(1)
 await expect(decrypt(JSON.stringify(tampered),pass)).rejects.toThrow()
})
test('Scriptable -> simulated authenticated worker -> web decryption, failure preserves local record',async()=>{
 const data=new Map()
 const env={TOKEN:'A'.repeat(40),INBOX:{put:data.set.bind(data),get:data.get.bind(data)}}
 const config={token:env.TOKEN,key:'32'.repeat(32),url:'https://demo.user.workers.dev'}
 const route=config.url+'/inbox'
 expect((await worker.fetch(new Request(route),env)).status).toBe(401)
 class R{
   response={statusCode:0}
   url:string
   constructor(url:string){this.url=url}
   async loadString(){
     const r=await worker.fetch(new Request(this.url,{method:'PUT',headers:this.headers,body:this.body}),env)
     this.response.statusCode=r.status
     return r.text()
   }
 }
 const app=runtime()
 const ext={Keychain:{contains:()=>true,get:()=>JSON.stringify(config)},Request:R}
 const q=await app.run('Q:支付成功\n原价 ¥35.00\n实付金额：28.50\n商户名称：面包店\n微信支付')
 const r=await app.run('SAVE:'+q,null,null,null,ext)
 expect(r).toContain('已发送密文')
 const cipher=await (await worker.fetch(new Request(route,{headers:{Authorization:'Bearer '+env.TOKEN}}),env)).text()
 expect(cipher).not.toContain('面包店')
 const events=open(cipher,config.key)
 expect(events[0]).toMatchObject({note:'面包店',account:'微信',category:'餐饮',cents:2850})
 expect(()=>open(cipher,'11'.repeat(32))).toThrow()
 env.TOKEN='B'.repeat(40)
 expect(await app.run('SAVE:'+await app.run('Q:实付 10'),null,null,null,ext)).toContain('仅本机')
 expect(app.files.size).toBe(2)
})
