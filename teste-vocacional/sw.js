// Só do teste vocacional (separado do jogo): busca sempre a versão nova e usa a guardada quando está sem internet.
const CACHE='teste-vocacional';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
    if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put(e.request,c)))}
    return r;
  }).catch(()=>caches.open(CACHE).then(k=>k.match(e.request,{ignoreSearch:true})).then(r=>r||Response.error())));
});
