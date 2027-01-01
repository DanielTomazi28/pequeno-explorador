// Meus cadernos: funciona sem internet. Ao atualizar, mude a versão (só apaga os caches dos cadernos, nunca os do jogo).
const VERSAO=7, CACHE='cadernos-v'+VERSAO;
const FIXOS=['./','index.html','site.js','desenhos.js','manifest.webmanifest','icone-192.png','icone-512.png','globo/globo.js',...['mapa.json','cidades.json','mares.json','internmap.min.js','d3-array.min.js','d3-geo.min.js','topojson-client.min.js'].map(f=>'globo/'+f),...['arabesco','bolinhas','jardim','espirais','diario','estrelas','campo','xadrez','floral','ursinhos','lilases'].map(f=>'capas/'+f+'.jpg')];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FIXOS.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cadernos-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())
  // versão nova: recarrega os cadernos que estiverem abertos (o texto já está salvo a cada letra)
  .then(()=>self.clients.matchAll({type:'window'})).then(l=>{l.forEach(c=>{const u=new URL(c.url);if(!u.href.startsWith(self.registration.scope)||u.searchParams.get('v')===String(VERSAO))return;u.searchParams.set('v',VERSAO);c.navigate(u.href).catch(()=>{})})}))); // sem esperar: a página nova só abre depois que esta ativação termina
const guarda=(q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(x=>x.put(q,c))}return r};
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),meu=u.origin===location.origin,letra=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=='GET'||!(meu||letra))return;
  const pesado=letra||/\/(capas|globo)\/.*\.(jpg|json|min\.js)$/.test(u.pathname);
  e.respondWith((async()=>{
    const tem=await caches.match(e.request,{ignoreSearch:true,cacheName:CACHE});
    if(pesado&&tem)return tem;
    if(!tem)return fetch(e.request).then(r=>guarda(e.request,r));
    return Promise.race([fetch(e.request.url,{cache:'no-cache'}).then(r=>guarda(e.request,r)),new Promise((_,n)=>setTimeout(n,3500))]).catch(()=>tem)
  })());
});
