import {build} from 'vite'
import vue from '@vitejs/plugin-vue'
import {build as bundle} from 'esbuild'
import {writeFileSync} from 'node:fs'
const [result]=await build({configFile:false,plugins:[vue()],define:{'process.env.NODE_ENV':'"production"'},
  build:{write:false,target:'safari16',lib:{entry:'src/p1/main.ts',name:'BuCostUI',formats:['iife']}}})
const js=result.output.find(x=>x.type==='chunk').code
const css=result.output.find(x=>x.fileName.endsWith('.css')).source
const html=`<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline';script-src 'unsafe-inline';img-src data:;base-uri 'none';form-action 'none'"><style>${css}</style></head><body><div id="app"></div><script>${js.replaceAll('</script','<\\/script')}</script></body></html>`
const host=await bundle({entryPoints:['src/p1/host.ts'],bundle:true,format:'iife',globalName:'BuCost',target:'safari16',write:false,charset:'utf8',define:{PAGE:JSON.stringify(html)}})
writeFileSync('BuCost-P1.js','// BuCost P1.0 · 离线试用版 · 仅模拟数据\n'+host.outputFiles[0].text+'\nawait BuCost.main();\n')
