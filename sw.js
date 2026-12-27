const prefix='bucost-web:'+self.registration.scope
const cacheName=prefix+'efd324795edf7479'
const assets=["app.js","apple-touch-icon.png","icon-192.png","icon-512.png","index.css","index.html","manifest.webmanifest","stickers.png"].map(f=>new URL(f,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url)
 url.search=''
 if(url.href===self.registration.scope)url.pathname+='index.html'
 if(assets.includes(url.href))e.respondWith(caches.open(cacheName).then(async c=>(await c.match(url.href))||fetch(e.request)))
})
