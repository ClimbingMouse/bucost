import {readFileSync,writeFileSync} from 'node:fs'
const body=readFileSync('node_modules/.bucost.js','utf8')
writeFileSync('BuCost.js','// BuCost P0 · Scriptable · 仅供模拟测试\n'+body+'\nawait runP0();\n')
