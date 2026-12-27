<script setup lang="ts">
import {ref,computed,watch} from 'vue'
import Editor from './Editor.vue'
import Data from './Data.vue'
import {state,rows,book,month,today,modal,toast,busy,refresh,save,notify} from './store'
import {shift,days,totals,balances,cash,base,types,sticker,money,type Entry} from './book'
import {themes} from '../p1/model'
const tab=ref('明细'),fold=ref(false),chosen=ref(''),search=ref(''),all=ref(false),filter=ref(''),category=ref('')
const current=ref<Entry>(),limit=ref(''),newBook=ref(''),max=ref(60)
const monthRows=computed(()=>rows.value.filter(r=>r.day.startsWith(month.value)))
const summary=computed(()=>totals(monthRows.value))
const budget=computed(()=>state.value.limits.get(book.value+'/'+month.value)||0)
const ratio=computed(()=>budget.value?Math.max(0,Math.round(summary.value.used*100/budget.value)):0)
const calendar=computed(()=>{
 const costs=new Map<string,number>()
 for(const r of monthRows.value)costs.set(r.day,(costs.get(r.day)||0)+totals([r]).expense)
 return days(month.value).map(d=>({d,c:costs.get(d)||0}))
})
const filtered=computed(()=>(all.value?rows.value:monthRows.value).filter(r=>
 (!chosen.value||r.day===chosen.value)&&(!filter.value||r.account===filter.value||r.to===filter.value)&&(!category.value||r.category===category.value)&&
 (!search.value||[r.category,r.note,r.label,r.sub,r.account,r.to,r.day,types[r.kind],cash(r.cents)].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))))
const visible=computed(()=>filtered.value.slice(0,max.value))
const subtotals=computed(()=>{
 const result=new Map<string,number>()
 for(const r of filtered.value)result.set(r.day,(result.get(r.day)||0)+totals([r]).expense)
 return result
})
const ranks=computed(()=>{
 const a=new Map<string,number>()
 for(const e of monthRows.value){
 const n=totals([e]).expense
 if(n)a.set(e.category,(a.get(e.category)||0)+n)
 }
 return [...a].sort((a,b)=>b[1]-a[1])
})
const trend=computed(()=>Array.from({length:6},(_,i)=>{
 const m=shift(month.value,i-5)
 return {m,...totals(rows.value.filter(e=>e.day.startsWith(m)))}
}))
const accounts=computed(()=>balances(rows.value))
const bookLabel=(v:string)=>v==='daily'?'日常账本':v
const sprite=(n:number)=>({backgroundPosition:((n%4)*100/3)+'% '+(Math.floor(n/4)*100/3)+'%'})
function compact(c:number){
 const n=c/100
 return Math.abs(n)>=10000?+(n/10000).toFixed(1)+'万':String(+n.toFixed(2))
}
function reset(){
 chosen.value='';filter.value='';category.value='';search.value='';all.value=false;max.value=60
}
function go(next:string){
 reset();tab.value=next;window.scrollTo(0,0)
}
function inspect(r:Entry){current.value=r;modal.value='detail'}
function openLimit(){limit.value=budget.value?cash(budget.value):'';modal.value='budget'}
function selectBook(v:string){
 const name=v.trim()
 if(!name)return
 book.value=name;modal.value='';newBook.value='';go('明细')
}
async function share(){
 const url=new URL('./',location.href).href
 try{if(navigator.share)await navigator.share({title:'布记',url})
 else{await navigator.clipboard.writeText(url);notify('安装地址已复制')}}catch{}
}
function add(){current.value=undefined;reset();modal.value='edit'}
function selectDay(d:string){
 filter.value=category.value=search.value='';all.value=false
 chosen.value=d===chosen.value?'':d
}
watch(month,reset)
watch(book,v=>localStorage.setItem('current-book',v))
const previous=localStorage.getItem('current-book')
if(previous&&state.value.books.includes(previous))book.value=previous
watch(filtered,()=>max.value=60)
watch(modal,v=>document.body.style.overflow=v?'hidden':'')
</script>
<template>
<main :data-theme="state.theme" class="journal">
<nav><button class="book" @click="modal='books'"><i class="art" :style="sprite(12)"></i>{{bookLabel(book)}} ▾</button><span></span>
<button class="dataButton" @click="modal='data'">数据</button>
<button aria-label="刷新" :disabled="busy" @click="refresh(true)">↻</button>
<button class="theme" @click="modal='style'">换肤</button></nav>
<template v-if="tab==='明细'||tab==='统计'">
<section class="paper">
<div class="month"><button aria-label="上月" @click="month=shift(month,-1)">‹</button>
<button @click="modal='date'">{{month.slice(0,4)}} 年 {{Number(month.slice(5))}} 月 ▾</button>
<button aria-label="下月" @click="month=shift(month,1)">›</button></div>
<i class="art dog" :style="sprite(0)"></i>
<label>本月支出</label><h1 :class="{long:Math.abs(summary.expense)>=10000000}">¥{{cash(summary.expense)}}</h1>
<div class="pair"><div>收入 <b>{{cash(summary.income)}}</b></div><div>结余 <b>{{cash(summary.net)}}</b></div></div>
<button class="budget" @click="openLimit"><span>预算</span>
<span class="meter"><b :class="{over:ratio>100}" :style="{width:Math.min(ratio,100)+'%'}"></b></span>
<span v-if="budget">{{ratio}}% · {{summary.used>budget?'超出':'剩余'}} {{cash(Math.abs(budget-summary.used))}}</span>
<span v-else>设置月预算 ＋</span></button>
</section></template>
<template v-if="tab==='明细'">
<section v-if="!fold" class="calendar">
<small v-for="s in '一二三四五六日'" :key="s">{{s}}</small>
<template v-for="({d,c},i) of calendar" :key="i">
<button v-if="d" :class="{active:d===chosen,today:d===today}" @click="selectDay(d)">{{Number(d.slice(-2))}}<small>{{c?compact(c):'·'}}</small></button>
<span v-else></span></template>
</section>
<div class="bar"><b>收支明细 <small>{{filtered.length}} 笔</small></b><span></span><button aria-label="搜索" @click="modal='search'">搜索</button>
<button @click="fold=!fold">{{fold?'展开月历':'收起月历'}}</button></div>
<button class="pill" v-if="chosen||filter||category||all||search" @click="reset">{{chosen||filter||category||search||'全部月份'}} ×</button>
<div v-if="!visible.length" class="empty"><b>这页还空着</b><p>点下方「记一笔」，或从「数据」导入账单。</p></div>
<template v-for="(r,i) of visible" :key="r.id">
<h3 v-if="r.day!==visible[i-1]?.day">{{r.day===today?'今天 · ':''}}{{all?r.day:r.day.slice(5).replace('-',' 月 ')+' 日'}}<small>支出 {{cash(subtotals.get(r.day)||0)}}</small></h3>
<button class="row" @click="inspect(r)"><i class="art" :style="sprite(sticker(r))"></i>
<div><b>{{r.note||r.sub||r.category}}</b>
<small>{{r.account}}{{r.to?' → '+r.to:''}} · {{r.source==='shortcut'?'快捷指令':r.category}} · {{(r.clock||new Date(r.at).toTimeString()).slice(0,5)}}</small></div>
<strong :class="{green:['income','refund','plus'].includes(r.kind)}">{{r.kind==='transfer'?'⇄':r.kind==='refund'?'退 ':r.kind==='plus'?'调+':r.kind==='minus'?'调−':r.kind==='income'?'+':'−'}}{{cash(r.cents)}}</strong></button></template>
<button v-if="filtered.length>max" @click="max+=60">查看更多记录</button>
</template>
<template v-if="tab==='统计'">
<h2>近六个月 · 支出</h2><section class="chart">
<button v-for="p in trend" :key="p.m" @click="month=p.m"><small>{{compact(p.expense)}}</small><em :style="{height:Math.max(2,p.expense/Math.max(1,...trend.map(t=>t.expense))*90)+'px'}"></em>{{Number(p.m.slice(5))}}月</button>
</section>
<h2>分类排行</h2>
<p v-if="!ranks.length">当月还没有支出。</p>
<button class="row" v-for="[name,n] in ranks" :key="name" @click="go('明细');category=name;fold=true">
<div><b>{{name}}</b><div class="meter"><b :style="{width:Math.min(100,Math.max(0,100*n/Math.max(1,summary.expense)))+'%'}"></b></div></div>
<strong>{{cash(n)}} <small>{{summary.expense>0?(100*n/summary.expense).toFixed(1)+'%':''}}</small></strong>
</button></template>
<template v-if="tab==='账户'">
<h2>账户合计 · ¥{{cash(accounts.reduce((n,a)=>n+a[1],0))}}</h2>
<p class="hint">按本账本全部流水计算。首次使用可通过调增或调减补齐期初余额。信用卡还款请选转账。</p>
<button class="row" v-for="[name,n] in accounts" :key="name" @click="go('明细');filter=name;all=true;fold=true">
<i class="art" :style="sprite(8)"></i><div>{{name}}</div><b>{{cash(n)}}</b></button>
<button class="primary" @click="add">转账或调整余额</button></template>
<template v-if="tab==='我的'">
<h2>布记 · 1.0</h2>
<button class="row" @click="modal='books'">账本管理 · {{bookLabel(book)}}</button>
<button class="row" @click="modal='style'">手账主题 · {{themes[state.theme]}}</button>
<button class="row" @click="openLimit">{{month}} 月预算 · {{cash(budget)}}</button>
<button class="row" @click="modal='data'">旧账导入、备份与快捷记账</button>
<button class="row" @click="modal='share'">分享布记</button>
<p class="hint">账本保存在本机。请每周导出一次加密副本，换机或卸载前确认副本可用。</p>
<p class="offline"></p></template>
<footer><button v-for="(name,i) in ['明细','统计','＋ 记一笔','账户','我的']" :key="name" :class="{selected:tab===name,plus:i===2}" @click="i===2?add():go(name)">
<i v-if="i!==2" class="art" :style="sprite([11,7,0,8,0][i])"></i>{{name}}</button></footer>
<div class="mask" v-if="modal" @click.self="!busy&&(modal='')">
<article :key="modal" role="dialog" aria-modal="true">
<button class="close" aria-label="关闭" :disabled="busy" @click="modal=''">×</button>
<Data v-if="modal==='data'"/>
<Editor v-if="modal==='edit'" :existing="current"/>
<template v-if="modal==='books'"><h2>切换账本</h2>
<button class="row" v-for="b in state.books" :key="b" @click="selectBook(b)">{{bookLabel(b)}}</button>
<input class="field" placeholder="新账本名称" maxlength="24" v-model="newBook">
<button @click="selectBook(newBook==='日常账本'?'daily':newBook)">新建并切换</button>
<p class="hint">首次保存记录后保留新账本。快捷记录默认进入日常账本。</p></template>
<template v-if="modal==='date'"><h2>选择月份</h2>
<input type="month" class="field" :value="month" @change="e=>{const v=(e.target as HTMLInputElement).value;if(v){month=v;modal=''}}">
<button @click="month=today.slice(0,7);modal=''">回到本月</button></template>
<template v-if="modal==='search'"><h2>搜索账单</h2><input class="field" v-model="search" placeholder="备注、账户、分类、日期或金额" @keyup.enter="modal=''">
<label><input type="checkbox" v-model="all"> 全部月份</label><button class="primary" @click="chosen=filter=category='';modal=''">查看结果</button></template>
<template v-if="modal==='style'"><h2>手账主题</h2><button v-for="(name,i) in themes" :key="name" :data-theme="i" class="swatch" :disabled="busy" @click="save([{...base(),kind:'theme',value:i}],'已更换主题')">{{name}} {{i===state.theme?'✓':''}}</button></template>
<template v-if="modal==='budget'"><h2>{{month}} 月预算</h2>
<input class="field" v-model="limit" inputmode="decimal" placeholder="留空取消预算">
<p>本月已使用 {{cash(summary.used)}} 元</p>
<button class="primary" :disabled="!!limit&&!money(limit)" @click="save([{...base(book),kind:'limit',value:money(limit),month}])">保存预算</button></template>
<template v-if="modal==='detail'&&current"><h2>{{current.category}} {{current.sub}} · ¥{{cash(current.cents)}}</h2>
<p>{{current.day}} · {{current.account}}{{current.to?' → '+current.to:''}} · {{types[current.kind]}}</p>
<p>{{current.source==='shortcut'?'快捷指令':current.source==='kapi'?'咔皮导入':'手动记账'}} · 编号 {{current.id.slice(0,8)}}</p>
<p>{{current.note}}</p><p>{{current.label}} {{current.split}} {{current.originalBook}}</p>
<button class="primary" @click="modal='edit'">编辑账单</button>
<button @click="modal='void'">撤销这笔{{types[current.kind]}}</button></template>
<template v-if="modal==='void'&&current"><h2>确认撤销 ¥{{cash(current.cents)}}？</h2><p>从账本和统计中移除这笔记录。</p>
<button class="primary" @click="save([{...base(book),kind:'void',target:current.id}],'已撤销')">确认撤销</button></template>
<template v-if="modal==='share'"><h2>分享布记</h2><p>朋友安装后拥有自己的空账本，不会附带你的记录。</p>
<button class="primary" @click="share">分享安装链接</button></template>
</article></div>
<aside v-if="toast" role="status">{{toast}}</aside>
</main>
</template>
<style src="../p1/theme.css"></style>
<style src="./journal.css"></style>
