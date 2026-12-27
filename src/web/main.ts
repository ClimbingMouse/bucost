import {createApp} from 'vue'
import App from './Journal.vue'
import {refresh,log,notify} from './store'
import {snapshot} from './storage'
async function start(){
  log.value=await snapshot()
  createApp(App).mount('#app')
  void refresh()
  if(log.value.length&&Date.now()-Number(localStorage.getItem('lastBackupReminder')||0)>7*86400000){
    notify('请在「数据」里保存加密备份')
    localStorage.setItem('lastBackupReminder',String(Date.now()))
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refresh()})
  window.addEventListener('online',()=>void refresh())
  if('serviceWorker' in navigator){
    if(navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>notify('新版已就绪，请保存后重新打开'))
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready)
      .then(()=>{document.documentElement.dataset.offline='ready'})
      .catch(()=>{document.documentElement.dataset.offline='failed'})
  }
}
start().catch(()=>{document.getElementById('app')!.textContent='无法打开本机数据库。请检查网页存储权限，不要清除已有数据。'})
