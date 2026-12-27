<script setup lang="ts">
import {ref,shallowRef} from 'vue'
import {excel} from './excel'
import {csv,download,encrypt,decrypt} from './backup'
import {cash,type Event as Change,isEntry,totals,types,base} from './book'
import {state,log,save,notify,link,receive,syncInfo,busy,book,month} from './store'
import {write,snapshot} from './storage'
import {credentials} from '../sync'
const localStorage=window.localStorage
const pass=ref(''),preview=ref(''),problem=ref(''),loading=ref(false)
const pending=shallowRef<Change[]>([])
const checked=ref<string[]>([])
async function archive(){
 const list=state.value.rows.filter(e=>e.book==='daily'&&e.source!=='kapi'&&checked.value.includes(e.id))
 if(!list.length||!confirm('把已选 '+list.length+' 笔移入「试用记录」？日常收支和账户统计会相应更新。'))return
 await save(list.flatMap(e=>[{...base(),kind:'void' as const,target:e.id},{...e,book:'试用记录',id:crypto.randomUUID()}]),'已移入试用记录')
}
const existing=ref('')
const url=ref(''),token=ref(''),code=ref(''),paired=ref(!!localStorage.getItem(link))
const backupAt=ref(localStorage.getItem('exportAt')||'尚未导出')
async function guard(fn:()=>Promise<void>){
 if(loading.value)return
 problem.value='';loading.value=true
 try{await fn()}catch(e){problem.value=e instanceof Error?e.message:'操作失败'}
 finally{loading.value=false}
}
function select(ev:Event){
 const el=ev.target as HTMLInputElement,f=el.files?.[0]
 el.value=''
 if(!f)return
 guard(async()=>{
  preview.value='';pending.value=[]
  if(f.size>16000000)throw Error('请选择 16 MB 以内的副本')
  const isX=/\.xlsx$/i.test(f.name)
  const data=isX?{format:'bucost-events-v1',events:await excel(await f.arrayBuffer())}:await decrypt(await f.text(),pass.value)
  if(data.format!=='bucost-events-v1')throw Error('请选择咔皮 .xlsx 或布记 JSON')
  const {incoming}=await write(data.events,true)
  pending.value=incoming
  const list=incoming.filter(isEntry)
  const s=totals(list)
  const adjustments=list.filter(r=>r.kind==='minus'||r.kind==='plus')
  const lines=['新增 '+incoming.length+' 项 · 已有 '+(data.events.length-incoming.length)+' 项',
   '收入 '+list.filter(e=>e.kind==='income').length+' 笔 ¥'+cash(s.income),
   '净支出 '+list.filter(e=>e.kind==='expense'||e.kind==='refund').length+' 笔 ¥'+cash(s.expense),
   '转账 '+list.filter(e=>e.kind==='transfer').length+' 笔 · 调整 '+adjustments.length+' 笔 · 撤销 '+incoming.filter(e=>e.kind==='void').length+' 笔']
  if(isX)lines.push('将合并至日常账本，保留原账本名。请核对余额调整方向。')
  for(const e of adjustments.slice(0,5))lines.push(e.day+' '+e.account+' '+types[e.kind]+' ¥'+cash(e.cents))
  preview.value=incoming.length?lines.join('\n'):'没有新增记录'
 })
}
async function backup(){
 guard(async()=>{
  const data=await snapshot()
  const result=await encrypt(JSON.stringify({format:'bucost-events-v1',events:data}),pass.value)
  download(result,'json')
  backupAt.value=new Date().toLocaleDateString()
  localStorage.setItem('exportAt',backupAt.value)
  localStorage.setItem('lastBackupReminder',String(Date.now()))
  notify('已生成，请确认副本保存在「文件」中')
 })
}
async function confirmMerge(){
 const first=pending.value.filter(isEntry).sort((a,b)=>b.day.localeCompare(a.day))[0]
 if(await save(pending.value,'已合并至本机账本')){
   if(first){book.value=first.book;month.value=first.day.slice(0,7)}
 }
}
function connect(){
 guard(async()=>{
  const key=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('')
  const config=JSON.stringify(credentials(existing.value.trim()||JSON.stringify({url:url.value.trim().replace(/\/$/,''),token:token.value.trim(),key})))
  await receive(config)
  localStorage.setItem(link,config)
  code.value=config;paired.value=true
  token.value='';existing.value=''
 })
}
</script>
<template>
<h2>本机数据</h2><p class="offline"></p>
<p class="hint">全部账本 · {{state.rows.length}} 笔。删除网页 App 或清理网站数据可能丢账，请定期备份。</p>
<h3>迁移与恢复</h3>
<label class="file">咔皮 Excel / 布记副本<input type="file" accept=".json,.xlsx" :disabled="loading" @change="select"></label>
<div v-if="preview" class="preview" role="status">{{preview}}</div>
<button v-if="pending.length" class="primary" :disabled="loading||busy" @click="confirmMerge">{{busy?'正在保存，请勿关闭…':'确认合并'}}</button>
<small>合并按记录编号去重，不覆盖同编号的不同内容。导入加密副本前，先填下方口令。</small>
<h3>备份与导出</h3>
<input class="field" v-model="pass" type="password" placeholder="备份口令，至少 10 位" autocomplete="off">
<button class="primary" :disabled="loading" @click="backup">导出加密备份</button>
<p class="hint">上次生成：{{backupAt}}。口令不保存，遗失无法恢复。副本包含已撤销记录和设置，不含配对码。</p>
<button @click="download(csv(state.rows),'csv')">导出 CSV（明文）</button>
<details><summary>整理试用记录</summary>
<p class="hint">勾选日常账本中要移出的模拟记录。移入单独账本后不再计入日常统计，原记录不会从 Scriptable 删除。</p>
<label class="check" v-for="r of state.rows.filter(r=>r.book==='daily'&&r.source!=='kapi').slice(0,100)" :key="r.id"><input type="checkbox" v-model="checked" :value="r.id">{{r.day}} · {{r.note||r.category}} · {{cash(r.cents)}}</label>
<button class="primary" :disabled="!checked.length||busy" @click="archive">移入试用记录（{{checked.length}}）</button>
</details>
<details><summary>快捷记账互通 · {{paired?'已配对':'可选'}}</summary>
<p class="hint">默认从 Scriptable 导出 JSON 后在上方合并。自动收取需个人 Worker 中转，仅上传已加密的快捷账本。网页新增记录不回传。<a href="https://github.com/ClimbingMouse/bucost/tree/main/relay" target="_blank" rel="noopener noreferrer">部署说明</a></p>
<template v-if="!paired">
<input class="field" v-model="url" placeholder="https://名称.账号.workers.dev">
<input class="field" type="password" v-model="token" placeholder="个人中转令牌" autocomplete="off">
<input class="field" type="password" v-model="existing" placeholder="或在此恢复原配对码" autocomplete="off">
<button @click="connect" :disabled="loading">连接并生成配对码</button></template>
<template v-else>
<p>{{syncInfo}}</p>
<button @click="code=code?'':(localStorage.getItem(link)||'')">{{code?'隐藏配对码':'显示配对码'}}</button>
<p v-if="code">配对码含密钥，仅粘贴至本机脚本的「私人中转」。</p>
<textarea v-if="code" readonly :value="code" @focus="($event.target as HTMLTextAreaElement).select()"></textarea>
<button @click="paired=false;code='';localStorage.removeItem(link);syncInfo=''">断开网页收取</button></template>
</details>
<p v-if="problem" role="alert">{{problem}}</p>
<p v-if="loading">正在处理，请稍候…</p>
<small>布记 1.0 · 本机共 {{log.length}} 项变动</small>
</template>
