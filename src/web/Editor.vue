<script setup lang="ts">
import {ref,computed} from 'vue'
import {book,save,month,today,notify,rows,busy} from './store'
import {type Entry,type Kind,base,types,cash,money,infer,parseSentence} from './book'
import {accounts} from '../p1/model'
const props=defineProps<{existing?:Entry}>()
const old=props.existing
const kind=ref<Kind>(old?.kind||'expense')
const category=ref(old?.category||'餐饮')
const account=ref(old?.account||rows.value.find(r=>r.source==='manual')?.account||'微信')
const to=ref(old?.to||'支付宝')
const amount=ref(old?cash(old.cents):'')
const note=ref(old?.note||'')
const day=ref(old?.day||(month.value===today.value.slice(0,7)?today.value:month.value+'-01'))
const count=ref(old?.count!==false),budget=ref(old?.budget!==false)
const phrase=ref(''),split=ref<Entry[]>([]),quick=ref(false)
const accountList=computed(()=>[...new Set([...accounts,'信用卡',...rows.value.flatMap(r=>[r.account,r.to]).filter(Boolean)])])
const categories=computed(()=>[...new Set([...(kind.value==='income'?['工资','奖金','其他']:['餐饮','交通','购物','日用','饮品','医疗','娱乐','人情','居家','学习','旅行','其他']),...rows.value.filter(e=>e.kind===kind.value).map(e=>e.category)])])
function setKind(k:Kind){
 kind.value=k
 category.value=k==='income'?'工资':k==='expense'||k==='refund'?'餐饮':types[k]
 if(k==='transfer'&&to.value===account.value)to.value='银行卡'
}
function parse(){
 try{split.value=parseSentence(phrase.value,book.value,account.value,rows.value)}
 catch(e){notify((e as Error).message)}
}
async function submit(){
 const add=quick.value?split.value:[{...old,...base(book.value),day:day.value,category:category.value.trim(),account:account.value.trim(),kind:kind.value,note:note.value.trim(),cents:money(amount.value),source:old?.source||'manual',to:kind.value==='transfer'?to.value.trim():undefined,count:count.value,budget:budget.value}]
 // Remove optional properties with no value before saving the JSON-compatible event.
 const events:Entry[]=JSON.parse(JSON.stringify(add))
 if(!events.length)return
 if(old&&!rows.value.some(r=>r.id===old.id))return notify('原账单已更改，请重新打开')
 if(await save(old?[{...base(book.value),kind:'void',target:old.id},...events]:events,'已记入 '+events.length+' 笔'))month.value=events[0].day.slice(0,7)
}
</script>
<template>
<form @submit.prevent="submit">
<h2>{{old?'编辑账单':'记一笔'}} <button type="button" v-if="!old" @click="quick=!quick">{{quick?'手动输入':'一句话记账'}}</button></h2>
<template v-if="!quick">
<div class="choices"><button type="button" v-for="(v,k) in types" :key="k" :class="{on:kind===k}" @click="setKind(k)">{{v}}</button></div>
<input aria-label="金额" inputmode="decimal" placeholder="0.00" v-model="amount" maxlength="10" required>
<div class="choices" v-if="['income','expense','refund'].includes(kind)">
<button v-for="c in categories.slice(0,12)" :key="c" type="button" :class="{on:category===c}" @click="category=c">{{c}}</button></div>
<label>分类<input list="categories" v-model="category" required maxlength="50"></label>
<datalist id="categories"><option v-for="c in categories" :key="c">{{c}}</option></datalist>
<label>日期<input type="date" v-model="day" required></label>
</template>
<template v-else>
<textarea v-model="phrase" @input="split=[]" placeholder="可用键盘听写：昨天午餐28，地铁4，今天工资5000"></textarea>
<button type="button" @click="parse">拆分并预览</button>
<label v-for="r in split" :key="r.id">{{r.day.slice(5)}} {{r.note}} · {{types[r.kind]}} {{cash(r.cents)}}<input v-model="r.category" required></label>
</template>
<datalist id="accounts"><option v-for="c in accountList" :key="c">{{c}}</option></datalist>
<label>{{!quick&&kind==='transfer'?'转出账户':'账户'}}<input list="accounts" maxlength="60" v-model="account" required @input="split=[]"></label>
<template v-if="!quick">
<label v-if="kind==='transfer'">转入账户<input v-model="to" list="accounts" required maxlength="60"></label>
<input v-model="note" placeholder="备注（可选）" maxlength="2000">
<button v-if="note&&infer(note,rows)!=='未分类'&&category!==infer(note,rows)" type="button" @click="category=infer(note,rows)">建议分类 · {{infer(note,rows)}}</button>
<details v-if="['expense','refund','income'].includes(kind)"><summary>统计选项</summary>
<label>计入收支<input type="checkbox" v-model="count"></label><label v-if="kind!=='income'">计入预算<input type="checkbox" v-model="budget"></label></details>
<p v-else class="hint">转账、还款和余额调整只改变账户余额。还款请转入信用卡，调增或调减请填差额。</p>
</template>
<button class="primary" :disabled="busy||(quick?!split.length:!money(amount)||!day||!account.trim()||!category.trim()||(kind==='transfer'&&(!to.trim()||account.trim()===to.trim())))">{{busy?'保存中…':'保存'}}</button>
</form>
</template>
