// Versão em site próprio: tudo fica guardado neste aparelho (localStorage + IndexedDB para as imagens).
{
const abre=new Promise((ok,no)=>{const r=indexedDB.open('meus-cadernos',1);r.onupgradeneeded=()=>r.result.createObjectStore('fotos');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
abre.catch(()=>{});
const faz=async(modo,f)=>{const d=await abre;return new Promise((ok,no)=>{const t=d.transaction('fotos',modo),q=f(t.objectStore('fotos'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no({code:'quota_or_state'})})};
const urls={};
window.SITE={poe:(a,b)=>faz('readwrite',s=>s.put(b,a)),async url(a){if(urls[a])return urls[a];const b=await faz('readonly',s=>s.get(a));return b?urls[a]=URL.createObjectURL(b):null}};
const fotos={async upload(b){const id='f'+crypto.randomUUID().replace(/-/g,'');await SITE.poe(id,b);return{id}},async delete(a){await faz('readwrite',s=>s.delete(a));return{deleted:true}}};
window.claude={use:async n=>n==='assets'?fotos:null};
navigator.storage?.persist?.().catch(()=>{});
const VERSAO=5; // igual à do sw.js
const sw=navigator.serviceWorker?.register('sw.js',{updateViaCache:'none'}).catch(()=>null);
const procura=async()=>{try{await(await sw)?.update()}catch{}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)procura()});
addEventListener('DOMContentLoaded',()=>{const p=document.createElement('p');p.style.cssText='margin:18px 0 0;font-size:14px';const b=document.createElement('button');b.textContent='Buscar novidades';
  b.onclick=async()=>{b.textContent='Buscando…';await procura();setTimeout(()=>location.replace('./?v='+Date.now()),2500)};p.append('Versão '+VERSAO+' ',b);b.style.marginLeft='8px';document.getElementById('copia').append(p)});

/* globo: descrições da Wikipédia e significados do Wikcionário / Dicionário Aberto */
const norma=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const api=async(site,o)=>{const r=await fetch(`https://pt.${site}.org/w/api.php?`+new URLSearchParams({action:'query',format:'json',origin:'*',prop:'extracts|coordinates',explaintext:1,redirects:1,...o}));if(!r.ok)throw 0;return Object.values((await r.json()).query?.pages||{}).sort((a,b)=>(a.index||0)-(b.index||0))};
const frases=t=>t.replace(/\s*\([^()]*\)/g,'').replace(/\s+/g,' ').replace(/ ([.,;])/g,'$1').match(/.+?[.!?](?=\s+[A-ZÁÉÍÓÚÂÊÔÃÕÀÇ]|$)/g)||[];
function resume(t){ // a primeira frase e as que dizem por que o lugar é conhecido
  const f=frases(t).map(x=>x.trim());if(!f.length)return'';
  const bom=/conhecid|famos|turis|patrim|import|berço|cultur|históri|destac|econom|praia|capital|fundad|festa|museu|princip/i,ruim=/habitantes|IBGE|IDH|SUS|densidade|km²|coordenadas|altitude/i;
  const l=[f[0],...f.slice(1).filter(x=>bom.test(x)&&!ruim.test(x))];for(const x of f.slice(1))if(l.length<3&&!l.includes(x))l.push(x);
  let o='';for(const x of f.filter(x=>l.includes(x))){if(o&&(o+x).length>620)break;o+=(o?' ':'')+x}return o}
window.FONTE={
  async lugar(l,pt,pais){let pg;
    if(l.chave[0]==='c'){const perto=p=>{const c=p.coordinates?.[0];return c&&Math.abs(c.lat-pt[1])<.6&&Math.abs(c.lon-pt[0])<.6/Math.max(.2,Math.cos(pt[1]*Math.PI/180))},nome=p=>norma(p.title.replace(/ \(.*| *,.*/,''))===norma(l.nome);
      const ps=await api('wikipedia',{generator:'search',gsrsearch:[l.nome,l.chave.split(':')[3],pais].filter(Boolean).join(' '),gsrlimit:8,exintro:1,exlimit:8,colimit:8});
      pg=ps.find(p=>nome(p)&&perto(p))||(await api('wikipedia',{titles:l.nome,exintro:1})).find(p=>p.extract&&perto(p))||ps.find(p=>nome(p)&&norma(p.extract||'').includes(norma(pais||'')))||ps.find(perto)}
    else pg=(await api('wikipedia',{titles:l.nome,exintro:1})).find(p=>p.extract)||(await api('wikipedia',{generator:'search',gsrsearch:l.nome,gsrlimit:1,exintro:1}))[0];
    const t=pg?.extract&&resume(pg.extract);return t?t+' (Fonte: Wikipédia)':''},
  async palavra(p){
    const mai=p[0]!==p[0].toLowerCase(),m=p.toLowerCase(),tenta=[m];
    if(/ões$/.test(m))tenta.push(m.replace(/ões$/,'ão'));else if(/ais$/.test(m))tenta.push(m.replace(/ais$/,'al'));else if(/(r|z|s)es$/.test(m))tenta.push(m.slice(0,-2));else if(/ns$/.test(m))tenta.push(m.replace(/ns$/,'m'));if(/s$/.test(m))tenta.push(m.slice(0,-1));
    for(const x of[...tenta])if(/a$/.test(x)&&!mai)tenta.push(x.replace(/a$/,'o'));
    const wiki=async()=>{const g=(await api('wikipedia',{titles:p,exintro:1})).find(x=>x.extract);return g?frases(g.extract)[0]||'':''};
    if(mai){const w=await wiki().catch(()=>'');if(w&&!/pode (se )?referir/i.test(w))return w}
    const define=t=>{const b=(t.match(/= Português =\n([\s\S]*?)(\n= [^=]|$)/)||[])[1]||'';for(const s of b.split(/\n== /).slice(1)){if(!/^(Substantivo|Adjetivo|Verbo|Advérbio|Forma|Expressão|Locução|Pronome|Preposição|Numeral|Artigo|Conjunção)/i.test(s))continue;
      const l=s.split('\n').slice(1).map(x=>x.trim()).filter(Boolean),r=[];for(const x of l){if(/^=/.test(x))break;if(/^\S*\.\S*,|, (masculino|feminino|comum|próprio|transitivo|intransitivo|pronominal|invariável|plural)/.test(x)&&!r.length)continue;if(x.length>12&&!/^(Singular|Plural|Masculino|Feminino)/.test(x))r.push(x);if(r.length===2)break}
      if(r.length)return r.map(x=>x[0].toUpperCase()+x.slice(1).replace(/[;,]?$/,x.match(/[.!?]$/)?'':'.')).join(' ')}return''};
    let forma='';
    for(const x of tenta){const g=(await api('wiktionary',{titles:x})).find(q=>q.extract);if(!g)continue;const d=define(g.extract);if(!d)continue;if(/^(plural|feminino|masculino|terceira|primeira|segunda|particípio|forma)/i.test(d)&&d.length<140){forma=d;const base=d.match(/ d[oae]s? (?:verbo |substantivo |adjetivo )?([\p{L}-]+)\.?$/u)?.[1];if(base&&!tenta.includes(base.toLowerCase()))tenta.push(base.toLowerCase());continue}return d}
    for(const x of tenta)try{const r=await(await fetch('https://api.dicionario-aberto.net/word/'+encodeURIComponent(x))).json(),d=(r[0]?.xml.match(/<def>([\s\S]*?)<\/def>/)||[])[1];if(d)return d.trim().split('\n').slice(0,2).join(' ').replace(/[_^]\d*|\[\[|\]\]/g,'')}catch{}
    return forma||(mai?'':await wiki().catch(()=>''))}
};
}
