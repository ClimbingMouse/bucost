import {unzipSync,strFromU8} from 'fflate'
import {money,valid,type Entry,type Kind} from './book'
async function stable(key:string){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))
 const h=Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('')
 return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20,32)].join('-')
}
export async function excel(data:ArrayBuffer){
 let size=0
 const files=unzipSync(new Uint8Array(data),{filter(f){
   if(!/^xl\/(sharedStrings|worksheets\/sheet\d+)\.xml$/.test(f.name))return false
   size+=f.originalSize
   if(size>32000000)throw Error('解压后文件太大')
   return true
 }})
 function xml(k:string){
  const doc=new DOMParser().parseFromString(strFromU8(files[k]),'application/xml')
  if(doc.querySelector('parsererror')||doc.doctype)throw Error('表格损坏')
  return doc
 }
 const strings=files['xl/sharedStrings.xml']?Array.from(xml('xl/sharedStrings.xml').getElementsByTagName('si'),s=>s.textContent||''):[]
 const out:Entry[]=[],keys:string[]=[],seen=new Map<string,number>()
 for(const name of Object.keys(files).filter(n=>n.startsWith('xl/worksheets/'))){
  const rows=Array.from(xml(name).getElementsByTagName('row'),r=>{
   const a:Record<string,string>={}
   for(const cell of Array.from(r.getElementsByTagName('c'))){
    const col=cell.getAttribute('r')?.replace(/\d+/g,'')||''
    const val=cell.getElementsByTagName('v')[0]?.textContent??cell.textContent??''
    a[col]=cell.getAttribute('t')==='s'?strings[Number(val)]:val
   }
   return a
  })
  const h=rows.shift()
  if(!h||!rows.length)continue
  const internal=h.E==='转入账户'&&h.F==='转出账户'
  if(h.A!=='日期'||h.B!=='时间'||h.C!=='类型'||h.D!=='金额'||(!internal&&(h.E!=='一级分类'||h.H!=='账户'||h.L!=='备注')))throw Error('请使用咔皮原版收支 Excel')
  for(const [i,a] of rows.entries()){
   if(!Object.values(a).some(Boolean))continue
   const kind:Kind|undefined=internal?(a.C==='余额调整'?(a.E&&!a.F?'plus':a.F&&!a.E?'minus':undefined):/转账/.test(a.C)?'transfer':undefined):
     a.C==='收入'?'income':a.C==='支出'?'expense':a.C==='退款'?'refund':undefined
   const error='请检查'+(internal?'内部转账':'收支')+'表第 '+(i+2)+' 行，未导入'
   if(!kind||(!internal&&(!['是','否'].includes(a.I)||!['是','否'].includes(a.J))))throw Error(error)
   const key=JSON.stringify([internal,...'ABCDEFGHIJKLM'.split('').map(k=>a[k]||'')])
   const n=seen.get(key)||0
   seen.set(key,n+1)
   keys.push(key+'#'+n)
   const id='00000000-0000-0000-0000-000000000000'
   const e:Entry={id,v:1,book:'daily',at:Date.parse(a.A+'T'+a.B+'+08:00'),day:a.A,clock:a.B,cents:money(a.D),kind,
    account:internal?a.F||a.E:a.H,category:internal?a.C:a.E||'未分类',source:'kapi',note:(internal?a.G:a.L)||'',
    ...(internal?(kind==='transfer'?{to:a.E}:{}):{sub:a.F||'',label:a.G||'',split:a.M||'',originalBook:a.K||'',count:a.I==='是',budget:a.J==='是'})}
   if(!valid(e))throw Error(error)
   out.push(e)
   if(out.length>50000)throw Error('单个文件最多 5 万笔')
  }
 }
 if(!out.length)throw Error('未找到可导入的咔皮记录')
 for(let i=0;i<out.length;i+=256){
   const ids=await Promise.all(keys.slice(i,i+256).map(stable))
   ids.forEach((id,j)=>{out[i+j].id=id})
 }
 return out
}
