// Olho Rápido — treino de velocidade de processamento com atenção dividida (Mundo do Daniel).
// Usa as funções de emily.js (window.OLHO.start recebe a api) e guarda o progresso neste aparelho.
{
const {app,sfx,rnd}=window.LX,KEY='empt-dan-olho',ROUNDS=30,DAYGOAL=5,BASE=10,BOOST=4,MINMS=33,MAXMS=1000,PASS=150;
const ST=[['Foco dividido','Veículo no centro e uma estrela na borda.'],['Com distrações','Agora com triângulos para atrapalhar.'],['Igual ou diferente?','Dois veículos no centro, estrela na borda e triângulos.']];
const fresh=()=>({un:0,st:0,ms:[500,500,500],days:{},hist:[],doneAt:''});
let D=fresh(),R=null,A=null,tok=0;
const load=()=>{try{D=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){D=fresh()}};load();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addM=(s,n)=>{const d=parse(s),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)};
const today=()=>iso(new Date()),full=()=>Object.keys(D.days).filter(k=>D.days[k]>=DAYGOAL).sort();
const mes=s=>parse(s).toLocaleDateString('pt-BR',{month:'long',year:'numeric'});

// plano: 10 dias de treino, depois reforços cerca de 11 e 35 meses mais tarde (mesmo calendário do estudo ACTIVE)
const plan=()=>{const f=full();
 if(!D.doneAt){const last=f[f.length-1],gap=last?Math.round((parse(today())-parse(last))/864e5):0;return{k:'base',n:f.length,gap}}
 const b1=addM(D.doneAt,11),b2=addM(D.doneAt,35),t=today(),c1=f.filter(x=>x>=b1&&x<b2).length,c2=f.filter(x=>x>=b2).length;
 if(t<b1)return{k:'wait',d:b1};
 if(t<b2)return c1<BOOST?{k:'due',i:1,n:c1}:{k:'wait',d:b2};
 return c2<BOOST?{k:'due',i:2,n:c2}:{k:'end'}};
const planText=()=>{const p=plan();
 if(p.k==='base')return`<b>Treino inicial: ${p.n} de ${BASE} dias</b><br>Sugestão: 2 dias por semana, por 5 a 6 semanas.`;
 if(p.k==='wait')return`<b>Treino em dia ✓</b><br>Próximo reforço: ${mes(p.d)}. Pode treinar antes, se quiser.`;
 if(p.k==='due')return`<b>🔔 Hora do reforço ${p.i}: ${p.n} de ${BOOST} dias</b><br>No estudo, só quem fez reforços teve menos diagnósticos.`;
 return'<b>Treino e reforços completos ✓</b><br>Continue quando quiser.'};
const banner=()=>{load();const p=plan(),t=p.k==='due'?`Hora do reforço ${p.i} do Olho Rápido (${p.n} de ${BOOST} dias)`:p.k==='base'&&p.n>0&&p.gap>=4?`Faz ${p.gap} dias desde o último treino do Olho Rápido`:'';
 return t?`<button class="mo" data-e="game" data-g="olho" style="width:100%;margin-bottom:16px;border:2px solid #ffd166"><div style="font-size:28px">🔔</div><div><b>${t}</b><span>Toque para treinar</span></div></button>`:''};

// desenhos
const VEH=[
 '<path d="M4 34v-9q0-3 4-4l9-2 8-9q2-2 5-2h13q3 0 5 2l7 9 5 1q4 1 4 5v9z" fill="#5ec8ff"/><path d="M22 19l6-7h8v7zM39 12h5l6 7H39z" fill="#141833"/><circle cx="17" cy="35" r="6" fill="#f3f4ff"/><circle cx="50" cy="35" r="6" fill="#f3f4ff"/>',
 '<path d="M3 34V8h37v26z" fill="#5ec8ff"/><path d="M42 34V15h11l10 10v9z" fill="#5ec8ff"/><path d="M46 19h6l6 7H46z" fill="#141833"/><circle cx="17" cy="35" r="6" fill="#f3f4ff"/><circle cx="51" cy="35" r="6" fill="#f3f4ff"/>'],VN=['Carro','Caminhão'];
const veh=(k,x,y,w)=>`<svg x="${x-w/2}" y="${y-w*.33}" width="${w}" height="${w*.66}" viewBox="0 0 66 43">${VEH[k]}</svg>`;
const POS=Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return[50+42*Math.sin(a),50-42*Math.cos(a)]}),PN=['em cima','em cima à direita','à direita','embaixo à direita','embaixo','embaixo à esquerda','à esquerda','em cima à esquerda'];
const star=(x,y,r=4.6)=>`<polygon fill="#ffd166" points="${Array.from({length:10},(_,i)=>{const q=i%2?r*.45:r,a=i*Math.PI/5;return(x+q*Math.sin(a)).toFixed(1)+','+(y-q*Math.cos(a)).toFixed(1)}).join(' ')}"/>`;
const tri=(x,y,r=4.2)=>`<polygon fill="#ffd166" points="${x},${y-r} ${x+r},${y+r*.8} ${x-r},${y+r*.8}"/>`;
const center=q=>q.b===null?veh(q.a,50,50,20):veh(q.a,39,50,18)+veh(q.b,61,50,18);
const stim=q=>center(q)+star(...POS[q.p])+(R.st>0?POS.map((p,i)=>i===q.p?'':tri(...p)).join('')+POS.map((p,i)=>tri(50+(p[0]-50)*.64,50+(p[1]-50)*.64,3)).join(''):'');
const mask=()=>Array.from({length:150},()=>`<rect x="${rnd(97)}" y="${rnd(97)}" width="${3+rnd(5)}" height="${2+rnd(4)}" fill="${['#2c336b','#3d4685','#56619f'][rnd(3)]}"/>`).join('');
const cross='<path d="M50 46v8M46 50h8" stroke="#f3f4ff" stroke-width="1.4"/>';

const css=document.createElement('style');css.textContent=`
.em .res .big{background:none;box-shadow:none;min-height:0}
.olb{display:block;width:100%;max-width:min(520px,58vh);margin:0 auto;background:#0b0e22;border-radius:22px;touch-action:manipulation}
.olb .spot{fill:#262c5e;stroke:#8d97d8;stroke-width:.8;cursor:pointer}.olb .spot:focus-visible{stroke:#ffd166;stroke-width:1.6;outline:none}
.ola{min-height:118px;margin-top:12px;text-align:center}.ola p{margin:0 0 8px;font-size:19px;font-weight:600}
.olp{background:#1f2550;border-radius:18px;padding:12px 16px;margin:14px 0}
.ols{display:grid;gap:8px}.ols .eb{text-align:left}.ols .eb.on{outline:3px solid #ffd166}.ols .eb:disabled{opacity:.5;cursor:default}.ols span{display:block;font-weight:500;font-size:15px;opacity:.8}
`;document.head.appendChild(css);

const hist=s=>D.hist.filter(h=>h[1]===s).slice(-5).map(h=>h[2]);
const menu=()=>{tok++;R=null;const n=D.days[today()]||0,h=hist(D.st);
 app.innerHTML=`<div class="em">${A.top(['game','olho','Olho Rápido'],'<h2 style="color:#5ec8ff">👁️ Olho Rápido</h2>')}
 <p style="margin:8px 0">Olhe fixo na cruz. Tudo aparece por um instante: veja <b>o que</b> estava no centro e <b>onde</b> estava a estrela.</p>
 <div class="olp">${planText()}<br>Hoje: <b>${n} de ${DAYGOAL} blocos</b>${n>=DAYGOAL?' · dia completo ✓':' (uns 3 minutos cada)'}</div>
 <div class="ols">${ST.map((s,i)=>`<button class="eb ${i===D.st?'on':''}" data-o="st" data-i="${i}" ${i>D.un?'disabled':''}>${i>D.un?'🔒 ':''}${i+1}. ${s[0]}<span>${i>D.un?`Chegue a ${PASS} ms na fase ${i} para abrir.`:s[1]}</span></button>`).join('')}</div>
 ${h.length?`<p>Sua velocidade nesta fase: <b>${h.join(' → ')} ms</b><br><span style="opacity:.75;font-size:15px">Menos é mais rápido.</span></p>`:''}
 <button class="eb go" data-o="go" style="width:100%;margin-top:14px;font-size:20px">Começar bloco</button>
 <p style="opacity:.75;font-size:14px;margin:14px 0 0">É um treino, não um exame. A pontuação varia com sono, tela e cansaço, e não serve para detectar nenhuma doença.</p></div>`;scrollTo({top:0})};

const begin=()=>{load();R={st:D.st,ms:D.ms[D.st],n:0,ok:0,run:0,pts:0,log:[]};
 app.innerHTML=`<div class="em">${A.top(['mode','olho','Parar']).replace('data-g="olho"','data-g="olho" data-m="treino"')}<div class="qh"><span id="oln"></span><span class="pill" id="olm"></span></div><svg class="olb" id="olb" viewBox="0 0 100 100" role="group" aria-label="Área do treino"></svg><div class="ola" id="ola" aria-live="polite"></div></div>`;scrollTo({top:0});round()};
const el=id=>document.getElementById(id);
const alive=t=>t===tok&&R&&el('olb');
const wait=(ms,t,f)=>setTimeout(()=>{if(alive(t))f()},ms);
const round=()=>{const t=++tok,a=rnd(2);R.q={a,b:R.st===2?rnd(2):null,p:rnd(8)};R.phase='show';
 el('oln').textContent=`Rodada ${R.n+1} / ${ROUNDS}`;el('olm').textContent=`${Math.round(R.ms)} ms`;
 el('ola').innerHTML='<p>Olhe para a cruz…</p>';el('olb').innerHTML=cross;
 wait(800+rnd(500),t,()=>{const b=el('olb'),s=stim(R.q),m=mask();
  requestAnimationFrame(()=>{if(!alive(t))return;b.innerHTML=s;let t0=0;
   const f=now=>{if(!alive(t))return;if(!t0)t0=now;const el0=now-t0;
    if(el0<R.ms-9)return requestAnimationFrame(f);
    b.innerHTML=m;
    if(document.hidden||el0>R.ms+60)return wait(500,t,round); // tela travou ou app saiu da frente: repete sem contar
    wait(260,t,ask)};
   requestAnimationFrame(f)})})};
const ask=()=>{R.phase='c';el('olb').innerHTML=cross;const o=R.st===2?['Iguais','Diferentes']:VN;
 el('ola').innerHTML=`<p>${R.st===2?'Os dois veículos eram…':'O que estava no centro?'}</p><div class="eo">${o.map((x,i)=>`<button data-o="c" data-i="${i}">${x}</button>`).join('')}</div>`};
const ask2=()=>{R.phase='p';el('ola').innerHTML='<p>Onde estava a estrela?</p><span style="opacity:.8">Toque em um dos círculos.</span>';
 el('olb').innerHTML=cross+POS.map((p,i)=>`<circle class="spot" data-o="p" data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="7.4" tabindex="0" role="button" aria-label="${PN[i]}"/>`).join('')};
const judge=i=>{const q=R.q,right=R.st===2?(q.a===q.b?0:1):q.a,c=R.c===right,p=i===q.p,ok=c&&p,t=tok;R.phase='f';R.log.push(R.ms);R.n++;
 if(ok){R.ok++;R.pts+=(R.st+1)*(5+Math.max(0,Math.round((500-R.ms)/25)));sfx.step();if(++R.run>=2){R.run=0;R.ms=Math.max(MINMS,R.ms*.82)}}
 else{sfx.bump();R.run=0;R.ms=Math.min(MAXMS,R.ms*1.22)}
 el('olb').innerHTML=center(q)+star(...POS[q.p])+(p?'':`<circle cx="${POS[i][0]}" cy="${POS[i][1]}" r="7" fill="none" stroke="#ff8a80" stroke-width="1.2"/>`);
 el('ola').innerHTML=`<p style="color:${ok?'#7bdc65':'#ff8a80'}">${ok?'✓ Certo!':c?'Centro certo. A estrela estava '+PN[q.p]+'.':p?'Estrela certa. O centro era: '+(R.st===2?['iguais','diferentes']:VN)[right].toLowerCase()+'.':'Não foi dessa vez.'}</p>`;
 wait(ok?750:1500,t,()=>R.n>=ROUNDS?end():round())};
const end=()=>{tok++;const last=R.log.slice(-12),v=Math.round(Math.exp(last.reduce((s,x)=>s+Math.log(x),0)/last.length)),st=R.st,prev=hist(st),d=today(),wasFull=full().length;
 load();D.ms[st]=Math.min(MAXMS,Math.round(v*1.25));D.hist=[...D.hist,[d,st,v]].slice(-300);D.days[d]=(D.days[d]||0)+1;
 const opened=v<=PASS&&D.un===st&&st<2;if(opened){D.un=st+1;D.st=st+1}
 if(!D.doneAt&&full().length>=BASE)D.doneAt=d;save();
 const dayDone=full().length>wasFull,rec=!prev.length||v<Math.min(...D.hist.slice(0,-1).filter(h=>h[1]===st).map(h=>h[2])),xp=Math.round(R.pts/8),nb=A.setBest('olho:treino',R.pts),up=A.gainXP(xp),ok=R.ok;const pts=R.pts;R=null;(rec||opened||dayDone?sfx.win:sfx.good)();
 app.innerHTML=`<div class="em">${A.top(['mode','olho','Olho Rápido']).replace('data-g="olho"','data-g="olho" data-m="treino"')}<div class="res"><div style="font-size:48px">👁️</div><div class="big">${v} ms</div><div>sua velocidade neste bloco${prev.length&&rec?' · <b style="color:#7bdc65">NOVO RECORDE!</b>':prev.length?` · bloco anterior: ${prev[prev.length-1]} ms`:''}</div>
 <div class="stats"><div><b>${ok}/${ROUNDS}</b>certas</div><div><b>${pts}</b>pontos${nb?' 🏆':''}</div><div><b>+${xp}</b>XP</div></div>
 ${opened?`<p style="color:#ffd166;font-weight:700">🔓 Fase nova: ${ST[st+1][0]}</p>`:''}${up?'<p style="color:#ffd166;font-weight:700">SUBIU DE NÍVEL!</p>':''}
 <div class="olp" style="text-align:left">Hoje: <b>${D.days[d]} de ${DAYGOAL} blocos</b>${D.days[d]>=DAYGOAL?' · dia completo ✓':''}<br>${planText()}</div>
 <p style="opacity:.75;font-size:15px">Acertar cerca de 7 em 10 é o esperado: o jogo acelera até ficar difícil.</p>
 <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="eb go" data-o="go">Próximo bloco</button><button class="eb" data-o="menu">Parar por aqui</button></div></div></div>`;scrollTo({top:0})};

const act=b=>{const a=b.dataset.o,i=+b.dataset.i;
 if(a==='st'){sfx.tap();D.st=i;save();menu()}
 else if(a==='go'){sfx.tap();begin()}
 else if(a==='menu'){sfx.tap();menu()}
 else if(a==='c'&&R&&R.phase==='c'){R.c=i;ask2()}
 else if(a==='p'&&R&&R.phase==='p')judge(i)};
app.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(b)act(b)});
app.addEventListener('keydown',e=>{const b=e.target.closest('.spot');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();act(b)}});
window.OLHO={start:api=>{A=api;load();menu()},banner,_test:{plan,get R(){return R},get D(){return D}}};

// ================= entrada no Mundo do Daniel =================
const DN=window.DANIEL;
DN.G.olho={n:'Olho Rápido',ic:'👁️',c:'#5ec8ff',modes:[['treino','Treinar agora','Velocidade com atenção dividida. Fica mais rápido conforme você acerta.','olho']]};
const old=DN.lessons,box=(t,c='#ffd166')=>`<div class="lb" style="border-left:5px solid ${c}">${t}</div>`,tbl=r=>`<table class="lt">${r.map(x=>`<tr><th style="white-space:normal">${x[0]}</th><td>${x[1]}</td></tr>`).join('')}</table>`;
DN.lessons=h=>Object.assign(old(h),{olho:[{t:'O que este treino faz',ic:'👁️',practice:'treino',s:[
 ['Velocidade de processamento','<p>É o tempo que o cérebro leva para captar o que vê e decidir. Aqui você treina isso com <b>atenção dividida</b>: identificar o centro e, ao mesmo tempo, localizar algo na borda.</p>'+box('Não persiga a estrela com os olhos. Fique na cruz e deixe a visão periférica trabalhar.')],
 ['O que a pesquisa mostrou',tbl([['Estudo ACTIVE','2.802 pessoas de 65 anos ou mais, acompanhadas por até 20 anos'],['Velocidade + reforços','25% menos diagnósticos de demência que o grupo sem treino'],['Velocidade sem reforços','Sem diferença significativa'],['Memória ou raciocínio','Sem diferença significativa']])+box('Fonte: Coe et al., Alzheimer’s & Dementia: TRCI, 2026.','#5ec8ff')],
 ['Os limites','<p>Isto é <b>inspirado</b> no treino do estudo, não é o mesmo programa. Lá, as sessões duravam de 60 a 75 minutos. Também não se sabe se o efeito vale para quem começa antes dos 65.</p>'+box('Nenhum jogo comprovadamente previne demência. Pressão, colesterol, diabetes, audição, cigarro, exercício e convívio também contam (Comissão Lancet, 2024).','#ef476f')],
 ['O plano',tbl([['Treino inicial','10 dias, 2 por semana, 5 blocos por dia'],['Reforço 1','4 dias, uns 11 meses depois'],['Reforço 2','4 dias, uns 35 meses depois']])+box('Reforço é uma dose curta de treino para reativar o que foi aprendido. O jogo avisa quando abrir o seu mundo.')]],
 q:[['Onde você deve fixar os olhos?','Na cruz do centro',['Na estrela','Nos triângulos','Na borda da tela'],'A visão periférica cuida da estrela.'],['No estudo, quem teve menos diagnósticos?','Quem treinou velocidade e fez reforços',['Quem treinou memória','Quem treinou raciocínio','Quem treinou velocidade sem reforços'],'Por isso o jogo lembra você dos reforços.'],['Sua pontuação serve para detectar uma doença?','Não, é só treino',['Sim, se for baixa','Sim, depois de 10 dias','Só na fase 3'],'Qualquer preocupação com a memória é assunto para o médico.']]}]});
}
