import {chromium,webkit} from 'playwright'
import {runtime} from './runtime.mjs'
import {mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
mkdirSync('test-output',{recursive:true})
const browser=process.env.BROWSER_CHANNEL==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true})
try{
 const page=await browser.newPage({viewport:{width:402,height:840},offline:true,locale:'zh-CN'})
 page.setDefaultTimeout(5000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('request',r=>errors.push('unexpected request '+r.url()))
 const {run,files}=runtime()
 let dismiss,ready
 class View{
   async loadHTML(html){
     await page.setContent(html)
     assert.ok(await page.locator('#app main footer button').isVisible())
     assert.ok(await page.locator('#boot').isHidden())
     assert.equal(await page.locator('#initial').count(),0)
   }
   async evaluateJavaScript(s,callback){
     if(callback)return page.evaluate('new Promise(completion=>{'+s+'})')
     return page.evaluate(s)
   }
   present(){ready();return new Promise(r=>{dismiss=r})}
 }
 let task
 async function open(){
   const loaded=new Promise(r=>{ready=r})
   let launched=false
   class Menu {
     addAction(){} addCancelAction(){}
     presentAlert(){if(launched)return -1;launched=true;return 4}
   }
   task=run('HOME',View,Menu)
   await Promise.race([loaded,task])
 }
 const click=text=>page.getByText(text,{exact:true}).click()
 const visible=text=>page.getByText(text,{exact:true}).first().waitFor()
 const shot=name=>page.screenshot({path:'test-output/'+name+'.png'})
 await open()
 await visible('这页还空着')
 await visible('P1.2 试用')
 await click('＋ 记一笔')
 await page.getByLabel('金额').fill('12.34')
 await page.getByPlaceholder('备注（可选）').fill('早餐')
 await click('保存')
 await visible('早餐')
 await click('＋ 记一笔')
 await click('收入')
 await page.getByLabel('金额').fill('5000')
 await click('保存')
 await visible('工资')
 const receipt=await run('SAVE:'+await run('Q:支付成功 ¥28.50'))
 await page.getByLabel('刷新').click()
 await visible('未分类')
 await visible('4959.16')
 await click('未分类')
 assert.ok((await page.innerText('body')).includes(receipt.split(' · ')[1]))
 await page.getByLabel('关闭').click()
 await page.waitForTimeout(3300)
 await shot('cream')
 await click('换肤')
 await click('薄荷森林')
 await page.locator('main[data-theme="1"]').waitFor()
 dismiss()
 await task
 await open()
 await page.locator('main[data-theme="1"]').waitFor()
 await visible('早餐')
 await page.setViewportSize({width:320,height:640})
 await shot('mint')
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await click('早餐')
 await click('撤销这笔支出')
 await visible('4971.50')
 await page.getByLabel('上月').click()
 await visible('这页还空着')
 await page.getByLabel('下月').click()
 await visible('未分类')
 await click('换肤')
 await click('蓝莓邮局')
 await page.locator('main[data-theme="2"]').waitFor()
 assert.equal(files.size,6)
 const note="</script><b>账本</b> $& $' __BUCOST_SNAPSHOT__"
 await click('＋ 记一笔')
 await page.getByLabel('金额').fill('1')
 await page.getByPlaceholder('备注（可选）').fill(note)
 await click('保存')
 await visible(note)
 dismiss()
 await task
 await open()
 await visible(note)
 assert.deepEqual(errors,[])
 dismiss()
 await task
 console.log('Offline UI / Scriptable bridge test passed')
}finally{await browser.close()}
