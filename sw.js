// Funciona offline: guarda todos os arquivos do jogo no aparelho.
// Ao atualizar o jogo, mude a versão abaixo (v1 → v2) para os aparelhos baixarem a nova.
const CACHE='explorador-v4';
const FILES=['./','index.html','world.js','lessons.js','daniel.js','olho.js','emily.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','fredoka-500.woff2','fredoka-600.woff2','fredoka-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match('index.html'))))});
