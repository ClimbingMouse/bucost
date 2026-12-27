import {createApp} from 'vue'
import App from './App.vue'
import {reply} from './bridge'
const initial=document.getElementById('initial')!
reply.value=JSON.parse(initial.textContent!)
initial.remove()
const app=createApp(App)
app.config.errorHandler=()=>{(window as any).bootFail('B5')}
app.mount('#app')
if(document.querySelector('#app main footer button'))document.getElementById('boot')!.hidden=true
