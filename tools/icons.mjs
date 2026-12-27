import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
const browser=await chromium.launch({channel:'msedge'})
try{
 const page=await browser.newPage({offline:true})
 const svg=readFileSync('src/p1/App.vue','utf8').match(/<svg[^]*?<\/svg>/)[0]
 await page.setContent('<style>body{margin:0;display:grid;place-items:center;background:linear-gradient(145deg,#fff2c6,#ffc56e);height:100vh}svg{width:94%}</style>'+svg)
 for(const size of [180,192,512]){
   await page.setViewportSize({width:size,height:size})
   await page.screenshot({path:'src/web/public/'+(size===180?'apple-touch-icon':'icon-'+size)+'.png'})
 }
}finally{await browser.close()}
