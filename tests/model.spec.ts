import {test,expect} from 'vitest'
import {randomUUID} from 'node:crypto'
import {manual,monthSummary,reduce,valid} from '../src/p1/model'
const meta=()=>({v:1 as const,book:'daily' as const,id:randomUUID(),at:Date.now()})
const draft={kind:'expense' as const,category:'餐饮',account:'现金',note:'早餐',day:'2026-12-31'}
test('checks dates, amounts, category and account',()=>{
 for(const value of ['0','1.999','-2','NaN','99999999'])expect(()=>manual(draft,value,meta())).toThrow()
 const row=manual(draft,'0.01',meta())
 expect(row.cents).toBe(1)
 for(const bad of [{day:'2026-02-29'},{category:'工资'},{account:'未知'}])expect(valid({...row,...bad})).toBe(false)
})
test('ledger replay, month boundaries and reversal use integer cents',()=>{
 const a=manual(draft,'0.10',meta())
 const b=manual({...draft,kind:'income',category:'工资'},'2.30',meta())
 const c=manual({...draft,day:'2027-01-01'},'5',meta())
 expect(monthSummary(reduce([a,b,c]).rows,'2026-12').net).toBe(220)
 const state=reduce([{...meta(),kind:'void',target:a.id},a,b,c,{...meta(),kind:'theme',value:2}])
 expect(state.theme).toBe(2)
 expect(monthSummary(state.rows,'2026-12').net).toBe(230)
 expect(monthSummary(state.rows,'2027-01').net).toBe(-500)
})
