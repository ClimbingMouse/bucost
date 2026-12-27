import {createApp} from 'vue'
import App from '../p1/App.vue'
import {reply,connect} from '../p1/bridge'
import {execute,merge,ledger} from './storage'

async function start(){
  reply.value=await execute({op:'refresh'})
  connect({
    execute,merge,
    backup:()=>ledger(events=>JSON.stringify({format:'bucost-events-v1',events}))
  })
  createApp(App).mount('#app')
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready)
      .then(()=>{document.documentElement.dataset.offline='ready'})
      .catch(()=>{document.documentElement.dataset.offline='failed'})
  }
}
start().catch(()=>{document.getElementById('app')!.textContent='无法打开本机数据库。请检查网页存储权限，不要清除已有数据。'})
