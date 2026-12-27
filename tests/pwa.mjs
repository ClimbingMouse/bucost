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
   assert.deepEqual(errors,[])
   console.log(type.name(),'offline reload, Scriptable merge, no duplicates, void replay passed')
  }finally{await browser.close()}
 }
}finally{server.close()}
