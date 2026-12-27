import {build} from 'vite'
import vue from '@vitejs/plugin-vue'
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
await build({configFile:false,root:'src/web',base:'./',plugins:[vue()],build:{outDir:'../../docs',emptyOutDir:false,target:'safari16',rollupOptions:{output:{entryFileNames:'app.js',assetFileNames:'[name][extname]'}}}})
const files=readdirSync('docs').filter(f=>/^(index\.html|app\.js|[a-z]+\.css|manifest\.webmanifest|stickers\.png|apple-touch-icon\.png|icon-(192|512)\.png)$/.test(f)).sort()
const worker=readFileSync('src/web/worker.js','utf8')
const hash=createHash('sha256').update(worker)
for(const f of files)hash.update(readFileSync('docs/'+f))
writeFileSync('docs/sw.js',worker.replace('__CACHE__',hash.digest('hex').slice(0,16)).replace('__FILES__',JSON.stringify(files)))
writeFileSync('docs/.nojekyll','')
