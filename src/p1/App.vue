<script setup lang="ts">
import {computed,ref,watch} from 'vue'
import {reply,dispatch,pending,web} from './bridge'
import {themes,accounts,kinds,cash,localDay,monthSummary,type Draft,type Row} from './model'
import {money} from './recognition'
const page=ref<'add'|'style'|'detail'|'data'|''>('')
const selected=ref('')
const preview=ref('')
const transferStatus=ref('')
function openData(){
 selected.value='';preview.value='';transferStatus.value=''
 page.value='data'
}
async function transfer(file?:File){
 if(!web||pending.value)return
 pending.value=true
 transferStatus.value=''
 try{
   if(file){
     selected.value='';preview.value=''
     if(file.size>16000000)throw Error('文件太大')
     selected.value=await file.text()
   }
   const result=await web.merge(selected.value,!file)
   if(file){
     preview.value=result.changes?'待合并 '+result.changes+' 项，含 '+result.voids+' 次撤销。合并后共 '+result.state.rows.length+' 笔。':'没有新增记录'
     if(!result.changes)selected.value=''
   }else{
     reply.value={state:result.state,message:'已合并 '+result.changes+' 项'}
     selected.value='';preview.value=''
   }
 }catch{selected.value='';preview.value='';transferStatus.value='无法合并，文件格式、编号或存储异常。未写入。'}
 finally{pending.value=false}
}
async function download(){
 if(!web)return
 try{
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([await web.backup()],{type:'application/json'}))
   a.download='BuCost-Web-'+Date.now()+'.json'
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }catch{transferStatus.value='导出失败，请检查存储权限'}
}
const today=localDay()
const month=ref(today.slice(0,7))
const current=ref<Row>()
const state=computed(()=>reply.value?.state)
const summary=computed(()=>monthSummary(state.value?.rows??[],month.value))
const form=ref<Draft>({kind:'expense',account:'微信',category:'餐饮',note:'',day:today})
const total=ref('')
const notice=ref('')
const icons:Record<string,string>={餐饮:'🍜',交通:'🚕',购物:'🛍️',居家:'🪴',娱乐:'🎨',工资:'💰',奖金:'🎁',未分类:'🧾',其他:'🌰'}
function shift(n:number){
 const d=new Date(month.value+'-01T12:00:00')
 d.setMonth(d.getMonth()+n)
 month.value=localDay(d).slice(0,7)
}
function openAdd(){
 total.value=''
 form.value={kind:'expense',account:'微信',category:'餐饮',note:'',day:month.value===today.slice(0,7)?today:month.value+'-01'}
 page.value='add'
}
function submit(){
 if(money(total.value)&&form.value.day)dispatch({op:'add',draft:form.value,amount:total.value.trim()})
}
let timer:number
watch(reply,r=>{
 if(!r)return
 if(r.message.startsWith('已记入'))month.value=form.value.day.slice(0,7)
 if(r.message.startsWith('已'))page.value=''
 notice.value=r.message
 clearTimeout(timer)
 timer=window.setTimeout(()=>notice.value='',3200)
})
</script>
<template>
<main v-if="state" :data-theme="state.theme">
<nav><b>🥐 日常账本</b><small v-if="!web">P1.2 试用</small><span></span>
<button v-if="web" class="dataButton" @click="openData">数据</button>
<button aria-label="刷新" :disabled="pending" @click="dispatch({op:'refresh'})">↻</button>
<button class="theme" @click="page='style'">换肤</button></nav>
<section class="paper">
<div class="month"><button aria-label="上月" @click="shift(-1)">‹</button>
<button @click="month=today.slice(0,7)">{{month.slice(0,4)}} 年 {{Number(month.slice(5))}} 月</button>
<button aria-label="下月" @click="shift(1)">›</button></div>
<svg viewBox="0 0 146 127" aria-hidden="true">
<g stroke="#744733" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
<path fill="#fff9ec" d="M39 75 Q15 72 23 50 Q17 35 40 32 Q46 16 62 21 Q77 6 89 21 Q109 17 115 34 Q137 35 129 54 Q140 72 115 79 Q111 95 79 94 Q47 98 39 75Z"/>
<path fill="#f2c699" d="M39 35 Q27 21 16 41 Q5 55 13 64 Q19 79 31 66 Q43 67 39 35ZM114 34 Q130 22 137 43 Q150 66 128 69 Q111 66 114 34Z"/>
<path fill="#fff9ec" d="M48 30q-11 4-7 12 M94 27q10 0 11 8"/>
<g fill="#553325"><ellipse cx="56" cy="52" rx="2.5" ry="3.5"/><ellipse cx="97" cy="52" rx="2.5" ry="3.5"/><path d="M73 57q3-2 7 0l-4 3Z"/></g>
<path fill="none" d="M69 61q2 6 7 0q4 6 7 0"/>
<path stroke="#f8ac92" stroke-width="5" d="M46 61l6 1 M102 62l6-1"/>
<path fill="#ffbd59" d="M31 107Q26 89 47 85Q48 74 59 78Q75 65 91 78Q103 74 105 85Q125 88 120 109L96 102Q77 110 56 102Z"/>
<path fill="none" d="M48 86l9 16M61 78l6 24M90 78l-6 24M104 86l-9 16"/>
<path fill="#fff9ec" d="M43 101q10-14 20 1q5 16-13 14q-13-2-7-15ZM89 102q12-16 21 2q3 15-12 12q-13-1-9-14Z"/>
</g></svg>
<label>本月支出</label><h1 :class="{long:summary.expense>=10000000}">¥{{cash(summary.expense)}}</h1>
<div class="pair"><div>收入 <b>{{cash(summary.income)}}</b></div><div>结余 <b>{{cash(summary.net)}}</b></div></div>
</section>
<p v-if="state.bad" role="alert">发现 {{state.bad}} 份异常文件，暂停写入。请勿删除应用。</p>
<h2>收支明细 <small>{{summary.items.length}} 笔</small></h2>
<div v-if="!summary.items.length" class="empty"><b>这页还空着</b><p>点下方「记一笔」，写下第一笔收支。</p></div>
<template v-for="(r,i) of summary.items" :key="r.id">
<h3 v-if="r.day!==summary.items[i-1]?.day">{{r.day===today?'今天 · ':''}}{{r.day.slice(5).replace('-',' 月 ')}} 日</h3>
<button class="row" @click="current=r;page='detail'">
<i>{{icons[r.category]}}</i><div><b>{{r.note||r.category}}</b><small>{{r.account}} · {{r.source==='shortcut'?'快捷指令':r.category}} · {{new Date(r.at).toTimeString().slice(0,5)}}</small></div>
<strong :class="{green:r.kind==='income'}">{{r.kind==='income'?'+':'−'}}{{cash(r.cents)}}</strong></button></template>
<footer><button class="primary" :disabled="!!state.bad||pending" @click="openAdd">＋ 记一笔</button></footer>
<div v-if="page" class="mask" @click.self="!pending&&(page='')">
<article role="dialog" aria-modal="true"><button class="close" aria-label="关闭" :disabled="pending" @click="page=''">×</button>
<template v-if="page==='data'">
<h2>本机数据</h2>
<p class="offline"></p>
<p>试用版 · 仅用模拟账单。网页与 Scriptable 分开存储，需要手动合并。清除网站数据前请导出。</p>
<label class="file">选择布记 JSON 副本<input type="file" accept=".json,application/json" :disabled="pending" @change="e=>{const el=e.target as HTMLInputElement;if(el.files?.[0])transfer(el.files[0]);el.value=''}"></label>
<p role="status">{{transferStatus||preview}}</p>
<button v-if="selected" class="primary" :disabled="pending" @click="transfer()">确认合并</button>
<button :disabled="pending" @click="download">导出网页副本（明文）</button>
</template>
<template v-if="page==='style'"><h2>手账主题</h2><button v-for="(name,i) in themes" :key="name" :data-theme="i" class="swatch" :disabled="pending" @click="dispatch({op:'theme',value:i})">{{name}} {{i===state.theme?'✓':''}}</button></template>
<template v-if="page==='detail'&&current"><h2>{{current.category}} · ¥{{cash(current.cents)}}</h2>
<p>{{current.day}} · {{current.account}}</p><p>{{current.source==='shortcut'?'快捷指令':'手动记账'}} · 编号 {{current.id.slice(0,8)}}</p><p>{{current.note}}</p>
<button class="primary" :disabled="pending" @click="dispatch({op:'void',id:current.id})">撤销这笔{{current.kind==='expense'?'支出':'收入'}}</button></template>
<form v-if="page==='add'" @submit.prevent="submit">
<button type="button" v-for="(label,key) in {expense:'支出',income:'收入'}" :key="key" :class="{on:form.kind===key}" @click="form.kind=key;form.category=kinds[key][0]">{{label}}</button>
<input aria-label="金额" inputmode="decimal" placeholder="0.00" v-model="total" maxlength="10" required>
<label>分类<select v-model="form.category"><option v-for="c in kinds[form.kind]" :key="c">{{c}}</option></select></label>
<label>账户<select v-model="form.account"><option v-for="c in accounts" :key="c">{{c}}</option></select></label>
<label>日期<input type="date" required v-model="form.day"></label>
<input placeholder="备注（可选）" maxlength="80" v-model="form.note">
<button class="primary" :disabled="!money(total)||!form.day||pending">{{pending?'保存中…':'保存'}}</button>
</form></article></div>
<aside v-if="notice" role="status">{{notice}}</aside>
</main>
<p v-else>正在读取本机账本…</p>
</template>
<style src="./theme.css"></style>
