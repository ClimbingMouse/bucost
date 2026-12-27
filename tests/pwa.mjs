import {runtime} from './runtime.mjs'
import {chromium,webkit} from 'playwright'
import {createServer} from 'node:http'
import {readFileSync,readdirSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {extname} from 'node:path'
const server=createServer((req,res)=>{
 const file=req.url.slice('/bucost/'.length)||'index.html'
 if(!readdirSync('docs').includes(file)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',({'.js':'application/javascript','.css':'text/css','.webmanifest':'application/manifest+json','.png':'image/png'})[extname(file)]||'text/html')
 res.end(readFileSync('docs/'+file))
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const rt=runtime()
const receipt=await rt.run('SAVE:'+await rt.run('Q:支付成功 ¥28.50'))
let file=''
const choices=[5,-1]
class Menu{addAction(){}addCancelAction(){}presentAlert(){return choices.shift()??-1}}
async function exportFile(){
 await rt.run('HOME',undefined,Menu,{exportString:s=>{file=s}})
 return {name:'phone.json',mimeType:'application/json',buffer:Buffer.from(file)}
}
const original=await exportFile()
choices.push(2,0,0,5,-1)
const reversed=await exportFile()
mkdirSync('test-output',{recursive:true})
try{
 for(const type of [webkit,chromium]){
  const browser=await type.launch(type===webkit?{}:{channel:'msedge'})
  try{
   const page=await browser.newPage({viewport:{width:393,height:825},locale:'zh-CN'})
   page.setDefaultTimeout(7500)
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   const click=t=>page.getByText(t,{exact:true}).first().click()
   const visible=t=>page.getByText(t,{exact:true}).first().waitFor()
   await page.goto(process.env.SITE||'http://127.0.0.1:'+server.address().port+'/bucost/')
   await visible('这页还空着')
   await page.locator('html[data-offline="ready"]').waitFor({state:'attached'})
   await page.reload()
   await click('＋ 记一笔')
   await page.getByLabel('金额').fill('12.34')
   await page.getByPlaceholder('备注（可选）').fill('早餐')
   await click('保存')
   await visible('早餐')
   const select=async file=>{await click('数据');await page.locator('[type=file]').setInputFiles(file)}
   await select(original)
   await click('确认合并')
   await visible('¥40.84')
   await click('未分类')
   assert.ok((await page.innerText('body')).includes(receipt.split(' · ')[1]))
   await page.getByLabel('关闭').click()
   await select(original)
   await visible('没有新增记录')
   await page.getByLabel('关闭').click()
   await page.context().setOffline(true)
   await page.reload({waitUntil:'domcontentloaded'})
   await visible('¥40.84')
   await page.screenshot({path:'test-output/pwa-'+type.name()+'.png'})
   await select(reversed)
   await click('确认合并')
   await visible('¥12.34')
   await select(original)
   await visible('没有新增记录')
   await page.getByLabel('关闭').click()
   await click('设置月预算 ＋')
   await page.getByPlaceholder('留空取消预算').fill('3000')
   await click('保存预算')
   await page.locator('article').waitFor({state:'hidden'})
   await click('＋ 记一笔')
   await click('一句话记账')
   await page.locator('textarea').fill('午餐28，地铁4，工资5000')
   await click('拆分并预览')
   await click('保存')
   await visible('¥44.34')
   await visible('4955.66')
   await click('统计')
   await visible('分类排行')
   await click('账户')
   await visible('微信')
   await click('明细')
   await click('午餐')
   await click('编辑账单')
   await page.getByLabel('金额').fill('29')
   await click('保存')
   await visible('¥45.34')
   await page.setViewportSize({width:320,height:640})
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await page.setViewportSize({width:393,height:825})
   await page.waitForTimeout(3300)
   await page.screenshot({path:'test-output/release-'+type.name()+'.png'})
   await click('数据')
   const secret='my-test-passphrase'
   await page.getByPlaceholder('备份口令，至少 10 位').fill(secret)
   const download=page.waitForEvent('download')
   await click('导出加密备份')
   const encrypted=readFileSync(await (await download).path())
   assert.ok(!encrypted.toString().includes('午餐'))
   const fresh=await browser.newPage()
   fresh.setDefaultTimeout(8000)
   await fresh.goto(page.url())
   await fresh.getByText('数据',{exact:true}).click()
   await fresh.getByPlaceholder('备份口令，至少 10 位').fill(secret)
   await fresh.locator('[type=file]').setInputFiles({name:'copy.json',mimeType:'application/json',buffer:encrypted})
   await fresh.getByText('确认合并',{exact:true}).click()
   await fresh.getByText('¥45.34',{exact:true}).waitFor()
   await fresh.close()
   assert.deepEqual(errors,[])
   console.log(type.name(),'offline reload, Scriptable merge, no duplicates, void replay passed')
  }finally{await browser.close()}
 }
}finally{server.close()}
