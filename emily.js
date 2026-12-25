// Mundo da Emily — cinco jogos de desafio: geografia, matemática, química, história, filosofia (versão em português).
{
const {app,sfx,rnd,shuf,pop}=window.LX;
const $=id=>document.getElementById(id);
const pick=a=>a[rnd(a.length)],ri=(a,b)=>a+rnd(b-a+1),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mc=(right,wrong)=>{const w=[...new Set(wrong.filter(x=>x!==right))].slice(0,3);const o=shuf([right,...w]);return{opts:o,a:o.indexOf(right)}};

const css=document.createElement('style');css.textContent=`
.em{background:#141833;color:#f3f4ff;border-radius:30px;padding:18px 16px 26px;font-size:17px;line-height:1.45;min-height:70vh}
.em h2{margin:0;font-size:clamp(30px,7vw,44px);line-height:1.05}
.em h3{margin:0 0 4px;font-size:22px}
.em .eb{border:0;border-radius:16px;background:#262c5e;color:#f3f4ff;padding:10px 16px;min-height:48px;font-size:17px;font-weight:600;box-shadow:0 4px 0 #0b0e22}
.em .eb:active{transform:translateY(3px);box-shadow:0 1px 0 #0b0e22}
.em .eb.go{background:#ffd166;color:#241a00}
.etop{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:16px}
.etop .sp{flex:1}
.xp{background:#1f2550;border-radius:20px;padding:14px 16px;margin:14px 0 18px}
.xp .bar{height:12px;background:#0e1129;border-radius:8px;overflow:hidden;margin-top:8px}
.xp .bar i{display:block;height:100%;background:linear-gradient(90deg,#ffd166,#ff6b6b)}
.xp b{font-size:24px}
.eg{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}
.ec{border:0;border-radius:24px;padding:16px;text-align:left;color:#141833;min-height:140px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 6px 0 rgba(0,0,0,.35);font-size:15px}
.ec i{font-style:normal;font-size:44px;line-height:1}
.ec b{font-size:22px;display:block}
.ec:active{transform:translateY(4px)}
.ml{display:grid;gap:12px}
.mo{border:0;border-radius:20px;background:#1f2550;color:#f3f4ff;text-align:left;padding:14px 16px;display:flex;gap:14px;align-items:center;box-shadow:0 4px 0 #0b0e22}
.mo b{font-size:19px;display:block}.mo span{opacity:.75;font-size:15px}.mo em{margin-left:auto;font-style:normal;font-weight:700;color:#ffd166;white-space:nowrap}
.qh{display:flex;gap:10px;align-items:center;justify-content:space-between;font-weight:700;margin-bottom:8px;flex-wrap:wrap}
.em .pill{background:#262c5e;border-radius:12px;padding:4px 10px;font-size:15px}
.tb{height:8px;background:#0e1129;border-radius:6px;overflow:hidden;margin-bottom:14px}
.tb i{display:block;height:100%;background:#2ec4b6;transition:width .1s linear}
.qq{font-size:22px;font-weight:600;margin:10px 0 14px;line-height:1.3}
.qq .sym{font-size:44px;color:#7bdc65}
.qq q{display:block;font-size:19px;font-weight:500;font-style:italic;background:#1f2550;border-left:5px solid #b388ff;padding:12px 14px;border-radius:12px;margin-bottom:10px;quotes:none}
.eo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.eo button{border:0;border-radius:16px;background:#262c5e;color:#f3f4ff;padding:12px;min-height:64px;font-size:17px;font-weight:600;box-shadow:0 4px 0 #0b0e22;text-align:center}
.eo button.ok{background:#2a9d4a}.eo button.no{background:#c0392b}.eo button:disabled{opacity:1}
.eo button.dim{opacity:.45}
.fb{margin-top:14px;background:#1f2550;border-radius:18px;padding:14px 16px}
.fb .v{font-size:20px;font-weight:700;margin-bottom:4px}
.fb .v.ok{color:#7bdc65}.fb .v.no{color:#ff8a80}
.wm{width:100%;display:block;border-radius:16px;background:#173a5e}
.wm path[data-e]{cursor:pointer}
.wm .pulse{animation:pl 1.2s ease-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes pl{to{transform:scale(2.6);opacity:0}}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
.chips .eb{min-height:40px;padding:6px 12px;font-size:15px}
.chips .eb.on{background:#2ec4b6;color:#062b27}
.res{text-align:center;padding:10px 0}
.res .big{font-size:64px;font-weight:700;color:#ffd166;line-height:1}
.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:16px 0}
.stats div{background:#1f2550;border-radius:16px;padding:10px}.stats b{display:block;font-size:26px}
.rq{font-size:clamp(34px,10vw,56px);font-weight:700;text-align:center;margin:18px 0 8px;line-height:1.1}
.rin{font-size:40px;font-weight:700;text-align:center;background:#0e1129;border-radius:16px;min-height:66px;padding:6px;margin-bottom:12px;letter-spacing:1px}
.rin.bad{background:#5c1a1a}.rin.good{background:#1d5c2e}
.kp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;max-width:420px;margin:auto}
.kp button{border:0;border-radius:14px;background:#262c5e;color:#f3f4ff;min-height:58px;font-size:24px;font-weight:700;box-shadow:0 4px 0 #0b0e22}
.kp button:active{transform:translateY(3px)}
.kp .go{background:#ffd166;color:#241a00}
.hint{background:#3a1f2a;border-radius:14px;padding:10px 12px;margin-bottom:10px;font-size:16px;min-height:0}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:420px;margin:16px auto}
.cards button{border:0;border-radius:22px;background:#f3f4ff;color:#141833;min-height:96px;font-size:40px;font-weight:700;box-shadow:0 5px 0 #0b0e22}
.cards button.sel{background:#ffd166;transform:translateY(-4px)}
.ops{display:flex;gap:10px;justify-content:center;margin:8px 0 14px}
.ops button{border:0;border-radius:50%;width:62px;height:62px;font-size:30px;font-weight:700;background:#262c5e;color:#f3f4ff;box-shadow:0 4px 0 #0b0e22}
.ops button.sel{background:#ffd166;color:#241a00}
.tl{display:grid;gap:10px}
.tl button{border:0;border-radius:16px;background:#262c5e;color:#f3f4ff;padding:12px 14px;min-height:60px;text-align:left;font-size:17px;font-weight:600;display:flex;gap:12px;align-items:center;box-shadow:0 4px 0 #0b0e22}
.tl button i{font-style:normal;flex:none;width:36px;height:36px;border-radius:50%;background:#0e1129;display:flex;align-items:center;justify-content:center;font-weight:700}
.tl button.set i{background:#ffd166;color:#241a00}
.tl button.ok{background:#1d5c2e}.tl button.no{background:#5c1a1a}
.tl small{display:block;color:#ffd166;font-size:15px}
.pt{display:grid;grid-template-columns:repeat(18,minmax(0,1fr));gap:2px;margin-top:10px}
.pt button,.pt span{border:0;border-radius:4px;padding:2px 0;font-size:clamp(8px,2.4vw,13px);font-weight:700;color:#141833;text-align:center;line-height:1.1;min-height:22px}
.pt.big button{min-height:40px;font-size:clamp(9px,2.6vw,15px)}
.pt button small{display:block;font-size:.7em;opacity:.7;font-weight:500}
.pt .hi{outline:3px solid #fff;transform:scale(1.25);position:relative;z-index:1}
.lg{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;font-size:13px}.lg span{border-radius:8px;padding:2px 8px;color:#141833;font-weight:600}
.info{background:#1f2550;border-radius:18px;padding:14px 16px;margin-top:12px;min-height:70px}
.info b{font-size:22px}
.elc{flex:none;width:96px;height:104px;border-radius:14px;color:#141833;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 4px 0 #0b0e22;position:relative}.elc .z{position:absolute;top:6px;left:8px;font-weight:700;font-size:16px}.elc .s{font-size:42px;font-weight:700;line-height:1}.elc .n{font-size:12px;font-weight:600;margin-top:4px;text-align:center}
.lb{background:#1f2550;border-radius:14px;padding:10px 14px;margin:10px 0;line-height:1.6}
.lt{width:100%;border-collapse:collapse;font-size:15px;margin:8px 0}.lt th,.lt td{border-bottom:1px solid #2c336b;padding:7px 6px;text-align:left;vertical-align:top}.lt th{color:#ffd166;white-space:nowrap}
.ls{background:#1b2046;border-radius:22px;padding:16px;margin-top:10px;min-height:260px}.ls h3{font-size:24px;color:#ffd166}.ls p{margin:8px 0}
.ldots{display:flex;gap:5px;margin:4px 0 6px}.ldots i{flex:1;height:6px;border-radius:4px;background:#262c5e}.ldots i.on{background:#ffd166}
.lnav{display:flex;justify-content:space-between;gap:10px;margin-top:14px}
`;document.head.appendChild(css);
const LUI=window.LESSONS_UI||{key:'em-les'};let LS={},RELAX=false;
try{LS=JSON.parse(localStorage.getItem(LUI.key)||'{}')||{};RELAX=localStorage.getItem(LUI.key+'-relax')==='1'}catch(e){}
const saveL=()=>{try{localStorage.setItem(LUI.key,JSON.stringify(LS));localStorage.setItem(LUI.key+'-relax',RELAX?'1':'0')}catch(e){}};

// ================= XP & records =================
let XP=0,BEST={};
let PRE='empt',HT='Mundo da Emily',HS='Cinco arenas. As perguntas ficam mais difíceis quando você engata uma sequência. Até onde você consegue ir?';
const loadP=()=>{try{XP=+localStorage.getItem(PRE+'-xp')||0;BEST=JSON.parse(localStorage.getItem(PRE+'-best')||'{}')||{}}catch(e){XP=0;BEST={}}};loadP();
const saveE=()=>{try{localStorage.setItem(PRE+'-xp',XP);localStorage.setItem(PRE+'-best',JSON.stringify(BEST))}catch(e){}};
const RANKS_E=['Novata','Aprendiz','Exploradora','Estudiosa','Especialista','Mente brilhante','Gênia','Lenda'];let RANKS=RANKS_E;
const lvlOf=x=>Math.floor(Math.sqrt(x/150))+1,rankOf=l=>RANKS[Math.min(RANKS.length-1,Math.floor((l-1)/2))];
const gainXP=n=>{const before=lvlOf(XP);XP+=n;saveE();return lvlOf(XP)>before};
const setBest=(k,v)=>{const nb=v>(BEST[k]||0);if(nb){BEST[k]=v;saveE()}return nb};

// ================= games & modes =================
const GE={
geo:{n:'Geografia',ic:'🌍',c:'#2ec4b6',modes:[['learn',LUI.classes,LUI.classesDesc,'learn'],['tour','Volta ao mundo','Países, capitais, continentes e mares, tudo misturado.'],['name','Qual é o país?','Um país acende. Qual é?'],['cap','Capitais','Do fácil ao impossível. Cuidado com as pegadinhas.'],['water','Continentes e mares','Oceanos, mares, golfos e continentes.'],['explore','Explorar o mapa','Toque em qualquer país para aprender. Sem pontos.','explore']]},
math:{n:'Matemática',ic:'⚡',c:'#ffd166',modes:[['learn',LUI.classes,LUI.classesDesc,'learn'],['mix','Corrida da Matemática · misto','60 segundos. Digite as respostas. Combos multiplicam seus pontos.','rush'],['t24','Faça 24','Quatro números, + − × ÷. Chegue exatamente em 24.','t24'],['arith','Corrida · cálculo mental','Somas, tabuada, ordem das operações.','rush'],['neg','Corrida · números negativos','Menos com menos…','rush'],['frac','Corrida · frações e %','Porcentagem, frações, decimais.','rush'],['pow','Corrida · potências e raízes','Quadrados, cubos, raízes, regras de potência.','rush'],['eq','Corrida · equações','Ache o x. Mais rápido.','rush']]},
chem:{n:'Química',ic:'⚗️',c:'#7bdc65',modes:[['learn',LUI.classes,LUI.classesDesc,'learn'],['mix','Desafio do laboratório','Elementos e moléculas misturados.'],['el','Elementos','Símbolos, nomes, números atômicos, famílias.'],['mol','Moléculas e matéria','Fórmulas, átomos, pH, estados físicos.'],['table','Tabela periódica','Toque em qualquer elemento para explorar. Sem pontos.','table']]},
hist:{n:'História',ic:'🏛️',c:'#ff8c42',modes:[['learn',LUI.classes,LUI.classesDesc,'learn'],['quiz','Quiz de história','História do mundo e do Brasil.'],['tl','Linha do tempo','Coloque os acontecimentos em ordem, do mais antigo ao mais recente.','tl']]},
phil:{n:'Filosofia',ic:'🦉',c:'#b388ff',modes:[['learn',LUI.classes,LUI.classesDesc,'learn'],['mix','Grandes pensadores','Pensadores, ideias e falácias.'],['think','Pensadores e ideias','Quem disse? O que significa?'],['fal','Ache a falácia','Encontre a falha no argumento.']]}
};
let G=GE;

// ================= world map =================
const WD=window.WD||[];
const CONT=['África','Ásia','Europa','América do Norte','América do Sul','Oceania'];
const CFACT=['A África tem 54 países, mais do que qualquer outro continente.','A Ásia é o maior continente e o mais populoso.','A Europa é pequena, mas tem cerca de 44 países.','A América do Norte vai do Canadá até o Panamá, mais o Caribe.','A América do Sul tem 12 países. O Brasil ocupa quase metade dela!','A Oceania é a Austrália, a Nova Zelândia e milhares de ilhas do Pacífico.'];
const WDQ=WD.filter(x=>x[7]);
const BASE=WD.map((x,i)=>`<path d="${x[4]}" data-e="cty" data-i="${i}"/>`).join('');
const FULL=[0,0,720,284];
const vbFor=(b,minW)=>{const cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;let w=Math.max((b[2]-b[0])*2.4,(b[3]-b[1])*4.8,minW);w=Math.min(w,720);const h=w/2;return[+clamp(cx-w/2,0,720-w).toFixed(1),+clamp(cy-h/2,0,Math.max(0,284-h)).toFixed(1),+w.toFixed(1),+h.toFixed(1)]};
const wmap=(vb,over='')=>{const sw=(vb[2]/720*.9).toFixed(3);return`<svg class="wm" viewBox="${vb.join(' ')}" aria-label="Mapa-múndi"><rect x="-20" y="-20" width="760" height="330" fill="#173a5e"/><g fill="#41506b" stroke="#0e1a2b" stroke-width="${sw}">${BASE}</g>${over}</svg>`};
const hiC=(i,vb,col='#ffd166')=>{const x=WD[i],s=vb[2]/720,b=x[5],small=(b[2]-b[0])*(b[3]-b[1])<vb[2]*vb[3]*.004;return`<path d="${x[4]}" fill="${col}" stroke="#fff" stroke-width="${(s*1.2).toFixed(3)}" pointer-events="none"/>`+(small?`<circle cx="${((b[0]+b[2])/2).toFixed(1)}" cy="${((b[1]+b[3])/2).toFixed(1)}" r="${(vb[2]*.035).toFixed(2)}" fill="none" stroke="${col}" stroke-width="${(s*2.5).toFixed(3)}" pointer-events="none"/>`:'')};
const CBOX=CONT.map((_,c)=>{const m=WD.filter(x=>x[2]===c&&!['RUS','FJI'].includes(x[0]));const b=[Math.min(...m.map(x=>x[5][0])),Math.min(...m.map(x=>x[5][1])),Math.max(...m.map(x=>x[5][2])),Math.max(...m.map(x=>x[5][3]))];return b});
const WX=lon=>(lon+180)*2,WY=lat=>(84-lat)*2;
const WATER=[['Oceano Pacífico',-140,5,0,'O maior e mais profundo oceano. É maior do que todas as terras do planeta juntas.'],['Oceano Atlântico',-35,15,0,'Separa as Américas da Europa e da África. Todo o litoral do Brasil fica no Atlântico.'],['Oceano Índico',78,-20,0,'O oceano mais quente, entre a África, a Ásia e a Austrália.'],['Oceano Ártico',20,80,0,'O menor e mais raso oceano, quase todo coberto de gelo.'],['Oceano Antártico',40,-56,0,'O oceano que dá a volta na Antártida.'],
['Mar Mediterrâneo',18,34.5,1,'Quase fechado pela Europa, África e Ásia. Encontra o Atlântico no Estreito de Gibraltar.'],['Mar do Caribe',-75,15,1,'Um mar quente cheio de ilhas, ao sul de Cuba.'],['Mar Vermelho',38.5,20,1,'Entre a África e a Arábia. O Canal de Suez o liga ao Mediterrâneo.'],['Mar Negro',34,43.3,1,'Entre a Europa e a Ásia. Turquia, Ucrânia e Romênia ficam nas suas margens.'],['Mar Cáspio',51,42,1,'Chamado de mar, mas na verdade é o maior lago do mundo.'],['Mar Arábico',64,15,1,'A parte do Oceano Índico entre a Índia e a Arábia.'],['Mar da China Meridional',114,12,1,'Entre a China, o Vietnã e as Filipinas.'],['Mar Báltico',19.5,57,1,'No norte da Europa, entre Suécia, Finlândia, Polônia e os países bálticos.'],['Mar do Norte',3,56,1,'Entre a Grã-Bretanha, a Noruega e a Dinamarca.'],['Golfo do México',-90,25,1,'Cercado pelos Estados Unidos, México e Cuba.'],['Mar de Bering',-178,58,1,'Entre a Rússia e o Alasca.'],['Mar de Coral',155,-17,1,'Onde fica a Grande Barreira de Corais, na Austrália.'],['Mar do Japão',134,40,1,'Entre o Japão e a Coreia.'],['Mar da Tasmânia',160,-40,1,'Entre a Austrália e a Nova Zelândia.'],['Golfo Pérsico',51.5,27,1,'Entre o Irã e a Península Arábica.'],['Baía de Bengala',88,15,1,'A leste da Índia: a maior baía do mundo.'],['Baía de Hudson',-85,60,1,'Uma baía enorme no norte do Canadá.']];
const CAPNOTE={AUS:'Não é Sydney! Camberra foi construída como meio-termo entre Sydney e Melbourne.',CAN:'Não é Toronto: é Ottawa.',USA:'Não é Nova York!',BRA:'Brasília foi construída no meio do país e virou capital em 1960.',TUR:'Não é Istambul: é Ancara.',CHE:'Berna é chamada oficialmente de "cidade federal".',BOL:'Sucre é a capital constitucional; o governo fica em La Paz.',ZAF:'A África do Sul tem três capitais: Pretória, Cidade do Cabo e Bloemfontein.',NGA:'Abuja substituiu Lagos como capital em 1991.',MAR:'Não é Casablanca: é Rabat.',NZL:'Não é Auckland: é Wellington.',VNM:'Não é Ho Chi Minh: é Hanói.',PAK:'Não é Karachi: é Islamabad.',KAZ:'Virou Nur-Sultan em 2019 e voltou a se chamar Astana em 2022.',MMR:'Naypyidaw substituiu Yangon em 2005.',TZA:'Dodoma é a capital oficial; Dar es Salaam é a maior cidade.',CIV:'Yamoussoukro é a capital oficial; Abidjan é a maior cidade.',BEN:'Porto-Novo é a capital oficial; Cotonou é a maior cidade.',LKA:'A capital oficial é Sri Jayawardenepura Kotte, vizinha de Colombo.',BDI:'Gitega substituiu Bujumbura como capital em 2019.',ARE:'Não é Dubai: é Abu Dhabi.'};
const pickCountry=d=>{const pool=WDQ.filter(x=>x[3]<=d),hard=pool.filter(x=>x[3]===d);return Math.random()<.6&&hard.length?pick(hard):pick(pool)};
const others=(x,d)=>{let p=WDQ.filter(y=>y!==x&&y[2]===x[2]&&y[3]<=d+1);if(p.length<3)p=WDQ.filter(y=>y!==x&&y[2]===x[2]);if(p.length<3)p=WDQ.filter(y=>y!==x);return shuf(p.slice()).slice(0,5)};
const geoName=d=>{const x=pickCountry(d),i=WD.indexOf(x),vb=vbFor(x[5],d===1?200:120);return{vis:wmap(vb,hiC(i,vb)),q:'Qual país está destacado?',...mc(x[1],others(x,d).map(y=>y[1])),ex:`É <b>${x[1]}</b>, na ${CONT[x[2]]}. A capital é ${x[6]}.`}};
const geoCap=d=>{const x=pickCountry(d),i=WD.indexOf(x),vb=vbFor(x[5],160),note=CAPNOTE[x[0]]?' '+CAPNOTE[x[0]]:'',o=others(x,d);
 const r=Math.random()<.65?{q:`Qual é a capital deste país: <b>${x[1]}</b>?`,...mc(x[6],o.map(y=>y[6]))}:{q:`<b>${x[6]}</b> é a capital de qual país?`,...mc(x[1],o.map(y=>y[1]))};
 return{...r,vis:wmap(vb,hiC(i,vb)),ex:`A capital é <b>${x[6]}</b> (${x[1]}, ${CONT[x[2]]}).${note}`}};
const geoWater=d=>{if(Math.random()<.35){const c=rnd(6);let over='';WD.forEach((x,i)=>{if(x[2]===c)over+=hiC(i,FULL,'#ffd166')});return{vis:wmap(FULL,over),q:'Qual continente está destacado?',...mc(CONT[c],shuf(CONT.filter((_,k)=>k!==c))),ex:CFACT[c]}}
 const pool=d===1?WATER.filter(w=>!w[3]):d===2?WATER.slice(0,15):WATER,w=pick(pool),x=WX(w[1]),y=WY(w[2]),vb=w[3]?vbFor([x-1,y-1,x+1,y+1],230):FULL,r=(vb[2]*.016).toFixed(2);
 const over=`<circle class="pulse" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ff4d6d" stroke-width="${(vb[2]*.004).toFixed(2)}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ff4d6d" stroke="#fff" stroke-width="${(vb[2]*.004).toFixed(2)}"/>`;
 return{vis:wmap(vb,over),q:`O que fica no ponto vermelho?`,...mc(w[0],shuf(WATER.filter(v=>v[3]===w[3]&&v!==w)).map(v=>v[0])),ex:`<b>${w[0]}</b>: ${w[4]}`}};

// ================= chemistry =================
const ELS='H Hidrogênio,He Hélio,Li Lítio,Be Berílio,B Boro,C Carbono,N Nitrogênio,O Oxigênio,F Flúor,Ne Neônio,Na Sódio,Mg Magnésio,Al Alumínio,Si Silício,P Fósforo,S Enxofre,Cl Cloro,Ar Argônio,K Potássio,Ca Cálcio,Sc Escândio,Ti Titânio,V Vanádio,Cr Cromo,Mn Manganês,Fe Ferro,Co Cobalto,Ni Níquel,Cu Cobre,Zn Zinco,Ga Gálio,Ge Germânio,As Arsênio,Se Selênio,Br Bromo,Kr Criptônio,Rb Rubídio,Sr Estrôncio,Y Ítrio,Zr Zircônio,Nb Nióbio,Mo Molibdênio,Tc Tecnécio,Ru Rutênio,Rh Ródio,Pd Paládio,Ag Prata,Cd Cádmio,In Índio,Sn Estanho,Sb Antimônio,Te Telúrio,I Iodo,Xe Xenônio,Cs Césio,Ba Bário,La Lantânio,Hf Háfnio,Ta Tântalo,W Tungstênio,Re Rênio,Os Ósmio,Ir Irídio,Pt Platina,Au Ouro,Hg Mercúrio,Tl Tálio,Pb Chumbo,Bi Bismuto,Po Polônio,At Astato,Rn Radônio'.split(',');
const ZS=[...Array.from({length:57},(_,i)=>i+1),...Array.from({length:15},(_,i)=>i+72)];
const posOf=z=>z===1?[1,1]:z===2?[1,18]:z<=10?[2,z<=4?z-2:z+8]:z<=18?[3,z<=12?z-10:z]:z<=36?[4,z-18]:z<=54?[5,z-36]:z<=57?[6,z-54]:[6,z-68];
const CATS={'Alkali metal':'#ff8a80','Alkaline earth metal':'#ffd180','Transition metal':'#ffe57f','Post-transition metal':'#b9f6ca','Metalloid':'#a7ffeb','Nonmetal':'#80d8ff','Halogen':'#b388ff','Noble gas':'#ea80fc','Lanthanide':'#ffccbc'};
const catOf=(z,g)=>z===57?'Lanthanide':g===18?'Noble gas':g===17?'Halogen':z===1||[6,7,8,15,16,34].includes(z)?'Nonmetal':g===1?'Alkali metal':g===2?'Alkaline earth metal':g<=12?'Transition metal':[5,14,32,33,51,52].includes(z)?'Metalloid':'Post-transition metal';
const EL=ZS.map((z,i)=>{const [s,...n]=ELS[i].split(' '),[p,g]=posOf(z);return{z,s,n:n.join(' '),p,g,c:catOf(z,g)}});
const ELZ=Object.fromEntries(EL.map(e=>[e.z,e]));
const CATN={'Alkali metal':'Metal alcalino','Alkaline earth metal':'Metal alcalinoterroso','Transition metal':'Metal de transição','Post-transition metal':'Metal pós-transição','Metalloid':'Semimetal','Nonmetal':'Ametal','Halogen':'Halogênio','Noble gas':'Gás nobre','Lanthanide':'Lantanídeo'};
const CATQ={'Alkali metal':'um metal alcalino','Alkaline earth metal':'um metal alcalinoterroso','Transition metal':'um metal de transição','Post-transition metal':'um metal pós-transição','Metalloid':'um semimetal','Nonmetal':'um ametal','Halogen':'um halogênio','Noble gas':'um gás nobre'};
const LATIN={11:'natrium',19:'kalium',26:'ferrum',29:'cuprum',47:'argentum',50:'stannum',51:'stibium',74:'wolfram',79:'aurum',80:'hydrargyrum',82:'plumbum'};
const EFACT={1:'O elemento mais leve e o mais comum do universo.',2:'Mais leve que o ar: por isso faz os balões de festa flutuarem.',6:'A base de toda a vida. Diamante e grafite são carbono puro.',7:'Cerca de 78% do ar que você respira.',8:'Cerca de 21% do ar. Você precisa dele para respirar.',10:'Brilha em vermelho-alaranjado nos letreiros de neon.',11:'Reage com violência na água! É metade do sal de cozinha (NaCl).',13:'Metal leve usado em latinhas e aviões.',14:'Usado em chips de computador. Daí vem o nome Vale do Silício.',17:'Usado para limpar piscinas. A outra metade do sal de cozinha.',20:'Forma seus ossos e dentes.',26:'O núcleo da Terra é feito principalmente de ferro.',29:'Ótimo condutor, usado em fios elétricos.',47:'O melhor condutor de eletricidade de todos os elementos.',53:'Sua tireoide precisa dele, por isso é adicionado ao sal.',74:'Tem o maior ponto de fusão de todos os metais: 3422 °C.',78:'Mais raro que o ouro. Usado nos catalisadores dos carros.',79:'Nunca enferruja nem escurece.',80:'O único metal líquido em temperatura ambiente.',82:'Muito pesado e tóxico. Já foi usado em tintas e gasolina.',86:'Um gás radioativo que pode se acumular em porões.',9:'O elemento mais reativo de todos. Está na pasta de dente como flúor.',19:'A banana é famosa por ter potássio.',12:'Queima com uma luz branca ofuscante. Usado em fogos de artifício.',18:'Cerca de 1% do ar. Usado dentro de lâmpadas.',30:'Cobre o aço para ele não enferrujar (galvanização).',50:'Misturado com cobre forma o bronze.',3:'Usado nas baterias de celulares e carros elétricos.'};
const T1=[...Array.from({length:20},(_,i)=>i+1),26,28,29,30,47,50,53,78,79,80,82];
const elPool=d=>d===1?EL.filter(e=>T1.includes(e.z)):d===2?EL.filter(e=>e.z<=56||T1.includes(e.z)):EL;
const ptable=(hi,big)=>`<div class="pt${big?' big':''}">${EL.map(e=>{const st=`grid-row:${e.p};grid-column:${e.g};background:${CATS[e.c]}`;return big?`<button data-e="el" data-z="${e.z}" class="${e.z===hi?'hi':''}" style="${st}">${e.s}<small>${e.z}</small></button>`:`<span class="${e.z===hi?'hi':''}" style="${st}">${e.z===hi||!hi?e.s:''}</span>`}).join('')}</div>`;
const catNm=c=>typeof CATN!=='undefined'?CATN[c]:c;
const elCard=e=>`<div style="display:flex;gap:14px;align-items:center"><div class="elc" style="background:${CATS[e.c]}"><span class="z">${e.z}</span><span class="s">${e.s}</span><span class="n">${e.n}</span></div><div><div style="font-size:22px;font-weight:700">${e.n}</div><div>${LUI.zl||'Atomic number'}: <b style="font-size:22px;color:#ffd166">${e.z}</b> · ${LUI.sl||'Symbol'}: <b style="font-size:22px;color:#ffd166">${e.s}</b></div><div style="opacity:.85">${catNm(e.c)}</div></div></div><div style="margin-top:8px;font-size:15px;opacity:.9">${elInfo(e)}</div>`;
const ptPick=(z=0)=>`<div class="info" id="elcard" style="margin:10px 0">${z&&ELZ[z]?elCard(ELZ[z]):(LUI.tapEl||'Tap any element.')}</div><div class="pt big">${EL.map(e=>`<button data-e="elp" data-z="${e.z}" class="${e.z===z?'hi':''}" style="grid-row:${e.p};grid-column:${e.g};background:${CATS[e.c]}">${e.s}<small>${e.z}</small></button>`).join('')}</div>`;
const legend=()=>`<div class="lg">${Object.entries(CATS).map(([k,c])=>`<span style="background:${c}">${CATN[k]}</span>`).join('')}</div>`;
const elInfo=e=>`<b>${e.n}</b> (${e.s}) · número atômico ${e.z} · ${CATN[e.c]}.${LATIN[e.z]?` O símbolo vem do latim <i>${LATIN[e.z]}</i>.`:''} ${EFACT[e.z]||''}`;
const chemEl=d=>{const pool=elPool(d),e=pick(pool),t=rnd(d===1?3:5),near=pool.filter(x=>x!==e);let r;
 if(t===0)r={q:`Qual elemento tem o símbolo <span class="sym">${e.s}</span>?`,...mc(e.n,shuf(near.filter(x=>x.s[0]===e.s[0]).concat(shuf(near.slice()))).map(x=>x.n))};
 else if(t===1)r={q:`Qual é o símbolo de <b>${e.n}</b>?`,...mc(e.s,shuf(near.filter(x=>x.n[0]===e.n[0]||x.s[0]===e.s[0])).concat(shuf(near.slice())).map(x=>x.s).concat([e.n.slice(0,2),e.n[0]+e.n[2]].map(s=>s[0].toUpperCase()+s.slice(1).toLowerCase())))};
 else if(t===2)r={q:`Qual é o número atômico de <b>${e.n}</b>?`,...mc(e.z,shuf([-3,-2,-1,1,2,3,4,8,-8].map(k=>e.z+k).filter(k=>k>0)))};
 else if(t===3)r={q:`Qual elemento tem número atômico <b>${e.z}</b>?`,...mc(e.n,shuf(EL.filter(x=>Math.abs(x.z-e.z)<=4&&x!==e)).map(x=>x.n))};
 else{const cs=Object.keys(CATS).filter(c=>c!=='Lanthanide'&&pool.some(x=>x.c===c)),c=pick(cs),right=pick(pool.filter(x=>x.c===c));return{q:`Qual destes é <b>${CATQ[c]}</b>?`,...mc(right.n,shuf(pool.filter(x=>x.c!==c)).map(x=>x.n)),ex:elInfo(right),after:ptable(right.z)}}
 return{...r,ex:elInfo(e),after:ptable(e.z)}};
// [question, right, wrongs, explanation, difficulty]
const MOL=[
['O que é H₂O?','Água',['Água oxigenada','Gás oxigênio','Sal'],'Dois átomos de hidrogênio + um de oxigênio = água.',1],
['O que é CO₂?','Gás carbônico',['Monóxido de carbono','Oxigênio','Metano'],'Um carbono + dois oxigênios. Você expira; as plantas absorvem.',1],
['O que é NaCl?','Sal de cozinha',['Açúcar','Bicarbonato de sódio','Giz'],'Sódio (Na) + cloro (Cl) = cloreto de sódio, o sal comum.',1],
['Qual é o pH da água pura?','7',['0','1','14'],'pH 7 é neutro. Abaixo de 7 é ácido, acima de 7 é básico (alcalino).',1],
['O suco de limão tem pH perto de 2. Ele é…','Ácido',['Neutro','Básico (alcalino)','Radioativo'],'Abaixo de 7 é ácido. Quanto menor o número, mais forte o ácido.',1],
['Qual gás forma a maior parte do ar?','Nitrogênio',['Oxigênio','Gás carbônico','Hidrogênio'],'O ar tem cerca de 78% de nitrogênio e só 21% de oxigênio.',1],
['O gelo virando água se chama…','Fusão',['Solidificação','Condensação','Evaporação'],'Sólido → líquido = fusão. Líquido → sólido = solidificação.',1],
['O vapor virando gotinhas num copo gelado é…','Condensação',['Evaporação','Fusão','Sublimação'],'Gás → líquido = condensação. Por isso o copo gelado "sua".',1],
['Ao nível do mar, a água ferve a…','100 °C',['50 °C','90 °C','212 °C'],'100 °C. No alto de uma montanha ela ferve a uma temperatura menor.',1],
['Qual partícula tem carga negativa?','Elétron',['Próton','Nêutron','Núcleo'],'Elétrons são negativos, prótons positivos e nêutrons não têm carga.',1],
['O número atômico de um elemento diz quantos…','Prótons ele tem',['Nêutrons ele tem','Moléculas ele tem','Camadas de elétrons ele tem'],'Os prótons decidem qual é o elemento. 6 prótons é sempre carbono.',2],
['Onde ficam os prótons e os nêutrons?','No núcleo',['Na nuvem de elétrons','Fora do átomo','Só nos metais'],'O núcleo é minúsculo, mas guarda quase toda a massa do átomo.',2],
['Quantos átomos tem uma molécula de CH₄ (metano)?','5',['4','2','6'],'1 carbono + 4 hidrogênios = 5 átomos.',2],
['Quantos átomos tem uma molécula de glicose, C₆H₁₂O₆?','24',['18','12','3'],'6 + 12 + 6 = 24 átomos.',3],
['O gelo seco (CO₂ sólido) vira gás direto. Isso se chama…','Sublimação',['Fusão','Condensação','Deposição'],'Sólido → gás sem passar pelo líquido = sublimação.',2],
['A ferrugem se forma quando o ferro reage com…','Oxigênio e água',['Nitrogênio','Só sal','Hélio'],'Ferrugem é óxido de ferro. Ela precisa de oxigênio e de água.',2],
['Qual destes é uma transformação química?','Madeira queimando',['Gelo derretendo','Papel sendo cortado','Açúcar dissolvendo'],'Queimar cria substâncias novas (cinza, CO₂). Derreter só muda o estado.',2],
['Água com sal é uma…','Mistura',['Elemento','Substância composta','Substância pura'],'Dá para separar o sal da água de novo evaporando, então é uma mistura.',2],
['O diamante e o grafite (do lápis) são feitos de…','Carbono',['Chumbo','Silício','Ferro'],'Mesmo elemento, arrumação diferente dos átomos: são alótropos.',2],
['Por que os gases nobres quase não reagem?','A última camada de elétrons está completa',['São pesados demais','Não têm prótons','Estão sempre frios'],'Com a camada externa completa, o átomo fica estável e não precisa reagir.',3],
['O que é NH₃?','Amônia',['Ácido nítrico','Gás nitrogênio','Metano'],'Um nitrogênio + três hidrogênios. Usado em fertilizantes e produtos de limpeza.',2],
['O que é HCl dissolvido em água?','Ácido clorídrico',['Gás cloro','Sal de cozinha','Água sanitária'],'Um ácido forte. Seu estômago produz para digerir a comida!',2],
['O que é NaHCO₃?','Bicarbonato de sódio',['Sal de cozinha','Vinagre','Giz'],'Misturado com vinagre ele borbulha, soltando CO₂.',3],
['As plantas fazem glicose e liberam oxigênio na…','Fotossíntese',['Respiração','Combustão','Fermentação'],'6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂.',2],
['Um átomo de sódio (Na) perde um elétron. Ele vira…','Na⁺',['Na⁻','Na²⁺','Na neutro'],'Perdendo um elétron negativo, o átomo fica com carga +1.',3],
['Qual destes conduz melhor a eletricidade?','Cobre',['Borracha','Vidro','Madeira'],'Os metais conduzem eletricidade porque seus elétrons se movem livremente.',1],
['Qual tem a menor massa?','Elétron',['Próton','Nêutron','Átomo de hidrogênio'],'Um elétron tem cerca de 1/1836 da massa de um próton.',3],
['Balanceie: 2H₂ + O₂ → ?','2H₂O',['H₂O','H₂O₂','4H₂O'],'4 hidrogênios e 2 oxigênios de cada lado: 2H₂O.',3],
['O elemento mais abundante do universo é…','Hidrogênio',['Oxigênio','Carbono','Hélio'],'Cerca de três quartos de toda a matéria comum do universo (em massa) é hidrogênio.',2],
['Uma base (substância alcalina) tem pH…','Acima de 7',['Exatamente 7','Abaixo de 7','Igual a 0'],'Sabão e água sanitária são básicos. Ácidos ficam abaixo de 7.',1]
];

// ================= history =================
const HIS=[
['Quem declarou a independência do Brasil em 1822?','Dom Pedro I',['Dom Pedro II','Tiradentes','Getúlio Vargas'],'Em 7 de setembro de 1822, às margens do Ipiranga, em São Paulo, Dom Pedro I declarou a independência de Portugal.',1],
['Qual lei acabou com a escravidão no Brasil em 1888?','Lei Áurea',['Lei do Ventre Livre','Constituição de 1824','Lei Eusébio de Queirós'],'A Princesa Isabel assinou a Lei Áurea em 13 de maio de 1888. O Brasil foi o último país das Américas a abolir a escravidão.',2],
['Qual foi a primeira capital do Brasil?','Salvador',['Rio de Janeiro','São Paulo','Recife'],'Salvador foi capital de 1549 a 1763, depois o Rio de Janeiro, e Brasília a partir de 1960.',2],
['Quem liderou a Inconfidência Mineira e é lembrado todo 21 de abril?','Tiradentes',['Zumbi dos Palmares','Dom Pedro I','Duque de Caxias'],'Joaquim José da Silva Xavier, o Tiradentes, foi executado em 1792 e é herói nacional.',2],
['A República foi proclamada no Brasil em…','1889',['1822','1888','1930'],'Em 15 de novembro de 1889, o Marechal Deodoro da Fonseca proclamou a República, acabando com o Império.',2],
['Qual arquiteto projetou os prédios famosos de Brasília?','Oscar Niemeyer',['Lúcio Costa','Burle Marx','Santos Dumont'],'Niemeyer projetou os prédios; Lúcio Costa fez o plano da cidade. Brasília foi inaugurada em 1960.',2],
['Qual brasileiro voou com o 14-bis em Paris em 1906?','Santos Dumont',['Oswaldo Cruz','Rui Barbosa','Carlos Chagas'],'Alberto Santos Dumont é chamado de "pai da aviação" no Brasil.',1],
['Zumbi dos Palmares liderou…','Um quilombo de pessoas que fugiram da escravidão',['A marinha portuguesa','Os fazendeiros de café','A primeira república'],'Palmares foi o maior quilombo do Brasil colonial. O 20 de novembro, Dia da Consciência Negra, homenageia Zumbi.',2],
['Qual europeu chegou ao Brasil em 1500?','Pedro Álvares Cabral',['Cristóvão Colombo','Vasco da Gama','Fernão de Magalhães'],'A frota de Cabral chegou ao que hoje é a Bahia em 22 de abril de 1500.',1],
['O Tratado de Tordesilhas (1494) dividiu as novas terras entre…','Portugal e Espanha',['Inglaterra e França','Espanha e Itália','Portugal e Holanda'],'Uma linha imaginária dividiu o "novo mundo". É por isso que o Brasil fala português.',2],
['Por que a família real portuguesa veio para o Brasil em 1808?','Para fugir da invasão de Napoleão a Portugal',['Para achar ouro','Para começar a República','Para acabar com a escravidão'],'O Rio de Janeiro virou a sede do império português, um momento único na história.',3],
['A Constituição atual do Brasil é de…','1988',['1946','1967','2002'],'Chamada de "Constituição Cidadã", veio depois do fim do regime militar em 1985.',2],
['A Grande Pirâmide de Gizé foi construída pelos…','Antigos egípcios',['Romanos','Gregos','Maias'],'Construída por volta de 2560 a.C. para o faraó Quéops. Foi a construção mais alta do mundo por cerca de 3.800 anos.',1],
['Qual cidade antiga é chamada de berço da democracia?','Atenas',['Esparta','Roma','Babilônia'],'Por volta de 508 a.C., os cidadãos de Atenas começaram a votar diretamente as leis.',1],
['Qual civilização construiu Machu Picchu?','Os incas',['Os astecas','Os maias','Os olmecas'],'Construída nos anos 1400, no alto dos Andes, no Peru.',1],
['A capital asteca Tenochtitlán hoje é…','A Cidade do México',['Lima','Cusco','Havana'],'Foi construída numa ilha dentro de um lago. Os conquistadores espanhóis a destruíram em 1521.',2],
['A Mesopotâmia, a "terra entre dois rios", ficava entre o…','Tigre e o Eufrates',['Nilo e o Congo','Amazonas e o Paraná','Ganges e o Indo'],'No atual Iraque. A escrita, a roda e as primeiras cidades surgiram ali.',2],
['Quem inventou a escrita cuneiforme, uma das primeiras do mundo?','Os sumérios',['Os romanos','Os chineses','Os vikings'],'Por volta de 3200 a.C., marcando formas de cunha em tabletes de argila.',3],
['Júlio César foi um líder de…','Roma Antiga',['Grécia Antiga','Egito','Pérsia'],'Foi assassinado em 44 a.C. Logo depois Roma virou um império com Augusto.',1],
['Quem pintou a Mona Lisa?','Leonardo da Vinci',['Michelangelo','Rafael','Van Gogh'],'Pintada no começo dos anos 1500, durante o Renascimento italiano.',1],
['Em qual país começou o Renascimento?','Itália',['França','Inglaterra','Espanha'],'Começou em Florença, nos séculos XIV e XV: um renascer da arte e da ciência.',2],
['Quem criou na Europa a primeira prensa com tipos móveis de metal?','Johannes Gutenberg',['Galileu Galilei','Isaac Newton','Leonardo da Vinci'],'Por volta de 1440. Os livros ficaram baratos e as ideias se espalharam rápido.',2],
['Quem chegou primeiro à Índia navegando em volta da África (1498)?','Vasco da Gama',['Colombo','Cabral','Fernão de Magalhães'],'A rota marítima portuguesa para a Índia mudou o comércio mundial.',2],
['A Revolução Industrial começou na…','Grã-Bretanha',['Estados Unidos','Alemanha','Japão'],'Por volta de 1760, com máquinas a vapor, fábricas e carvão.',2],
['A Segunda Guerra Mundial terminou em…','1945',['1918','1939','1950'],'Terminou em 1945. A ONU foi criada no mesmo ano para evitar novas guerras.',1],
['A Guerra Fria foi uma rivalidade entre…','EUA e União Soviética',['França e Alemanha','China e Japão','Inglaterra e Espanha'],'De cerca de 1947 a 1991: corrida espacial e corrida armamentista, mas sem guerra direta entre os dois.',2],
['O Muro de Berlim caiu em…','1989',['1961','1975','2001'],'Ele dividiu Berlim de 1961 a 1989. A Alemanha se reunificou em 1990.',2],
['Quem foi o primeiro ser humano no espaço (1961)?','Yuri Gagarin',['Neil Armstrong','Buzz Aldrin','Valentina Tereshkova'],'O cosmonauta soviético deu uma volta na Terra em 108 minutos.',2],
['Quem foi a primeira pessoa a pisar na Lua?','Neil Armstrong',['Buzz Aldrin','Yuri Gagarin','Michael Collins'],'Apollo 11, 20 de julho de 1969. "Um pequeno passo para o homem…"',1],
['Nelson Mandela se tornou o primeiro presidente eleito democraticamente da África do Sul em…','1994',['1964','1980','2004'],'Depois de 27 anos preso, ajudou a acabar com o apartheid, o sistema de segregação racial.',3],
['Quem fez o discurso "Eu tenho um sonho" em 1963?','Martin Luther King Jr.',['Malcolm X','Abraham Lincoln','Barack Obama'],'Um líder do movimento pelos direitos civis nos EUA, que defendia o protesto sem violência.',2],
['Galileu teve problemas por defender a ideia de que…','A Terra gira em volta do Sol',['A Terra é plana','A Lua é feita de queijo','As estrelas são furos no céu'],'Copérnico propôs isso em 1543; o telescópio de Galileu trouxe provas.',2],
['Marco Polo ficou famoso por viajar até a…','China',['Brasil','Austrália','Antártida'],'No fim dos anos 1200 ele passou anos na corte de Kublai Khan.',2],
['A Rota da Seda ligava…','A China ao Mediterrâneo',['O Brasil a Portugal','A Índia à Austrália','O Egito à América do Sul'],'Uma rede de rotas de comércio de seda, especiarias, ideias e também doenças.',2],
['A Peste Negra (1347–1351) matou cerca de um terço da Europa. Ela foi causada por…','Bactérias espalhadas por pulgas',['Um vulcão','Água envenenada','Um cometa'],'A bactéria da peste, Yersinia pestis, viajava em pulgas levadas por ratos.',3],
['Quem foi a última governante ativa do reino ptolemaico do Egito antigo?','Cleópatra VII',['Nefertiti','Tutancâmon','Ramsés II'],'Ela morreu em 30 a.C., e o Egito passou a fazer parte do Império Romano.',3],
['O Titanic afundou em…','1912',['1898','1929','1945'],'Na primeira viagem, depois de bater num iceberg no Atlântico Norte.',1],
['Carlos Magno foi coroado imperador no ano…','800',['476','1066','1492'],'Ele uniu boa parte da Europa Ocidental. Muitos o chamam de "pai da Europa".',3],
['A Revolução Francesa começou em…','1789',['1776','1815','1848'],'O lema: liberdade, igualdade, fraternidade.',2],
['Qual guerra aconteceu de 1914 a 1918?','Primeira Guerra Mundial',['Segunda Guerra Mundial','Guerra Fria','Guerra dos Cem Anos'],'Começou depois do assassinato do arquiduque Francisco Ferdinando em Sarajevo.',1]
];
const TLE=[[-2560,'É construída a Grande Pirâmide de Gizé',1],[-776,'Os primeiros Jogos Olímpicos registrados, na Grécia'],[-753,'Fundação de Roma (segundo a lenda)'],[-221,'Qin Shi Huang unifica a China como primeiro imperador'],[-44,'Júlio César é assassinado'],[476,'Cai o Império Romano do Ocidente'],[800,'Carlos Magno é coroado imperador'],[1066,'Os normandos conquistam a Inglaterra'],[1215,'A Magna Carta é assinada na Inglaterra'],[1347,'A Peste Negra chega à Europa'],[1440,'Gutenberg cria sua prensa',1],[1453,'Constantinopla cai nas mãos dos otomanos'],[1492,'Colombo chega à América'],[1500,'Cabral chega ao Brasil'],[1517,'Martinho Lutero começa a Reforma Protestante'],[1519,'A frota de Fernão de Magalhães parte para dar a volta ao mundo'],[1543,'Copérnico diz que a Terra gira em volta do Sol'],[1549,'Salvador vira a primeira capital do Brasil'],[1687,'Newton publica suas leis do movimento'],[1776,'Os Estados Unidos declaram independência'],[1789,'Começa a Revolução Francesa'],[1808,'A família real portuguesa chega ao Brasil'],[1815,'Napoleão é derrotado em Waterloo'],[1822,'O Brasil declara independência'],[1859,'Darwin publica A Origem das Espécies'],[1869,'Mendeleiev publica sua tabela periódica'],[1876,'Graham Bell patenteia o telefone'],[1888,'A Lei Áurea abole a escravidão no Brasil'],[1889,'O Brasil vira uma república'],[1903,'O primeiro voo motorizado dos irmãos Wright'],[1906,'Santos Dumont voa com o 14-bis em Paris'],[1914,'Começa a Primeira Guerra Mundial'],[1928,'Fleming descobre a penicilina'],[1939,'Começa a Segunda Guerra Mundial'],[1945,'É criada a ONU'],[1957,'O Sputnik, primeiro satélite, é lançado'],[1960,'Brasília vira a capital do Brasil'],[1961,'Yuri Gagarin é o primeiro ser humano no espaço'],[1969,'A Apollo 11 pousa na Lua'],[1985,'Acaba o regime militar no Brasil'],[1988,'É escrita a atual Constituição do Brasil'],[1989,'Cai o Muro de Berlim'],[1991,'A World Wide Web fica aberta ao público'],[1994,'O Real vira a moeda do Brasil']];
const yr=e=>(e[2]?'c. ':'')+(e[0]<0?(-e[0])+' a.C.':e[0]);

// ================= philosophy =================
const PHI=[
['"Penso, logo existo." Quem disse?','René Descartes',['Platão','Immanuel Kant','Aristóteles'],'Descartes duvidou de tudo, até perceber que não podia duvidar de que estava duvidando. Então ele existia.',1],
['Sócrates ensinava principalmente…','Fazendo perguntas',['Escrevendo livros','Dando ordens','Fazendo experimentos'],'O método socrático: perguntar até as ideias escondidas aparecerem. Sócrates nunca escreveu nada.',1],
['Quem foi o professor de Platão?','Sócrates',['Aristóteles','Pitágoras','Confúcio'],'Sócrates ensinou Platão, Platão ensinou Aristóteles, e Aristóteles foi tutor de Alexandre, o Grande.',1],
['Aristóteles foi tutor de qual governante famoso?','Alexandre, o Grande',['Júlio César','Cleópatra','Napoleão'],'A corrente de professores: Sócrates → Platão → Aristóteles → Alexandre.',2],
['O Mito da Caverna, de Platão, fala principalmente sobre…','A diferença entre aparência e realidade',['Como construir casas','Por que cavernas são perigosas','A história da Grécia'],'Os prisioneiros só veem sombras e acham que elas são reais. Filosofar é sair da caverna e ver a verdade.',2],
['O "justo meio" de Aristóteles diz que a virtude é…','O meio-termo entre dois extremos',['Sempre fazer o máximo','Seguir a maioria','Ser rico'],'A coragem é o meio-termo entre a covardia e a imprudência.',2],
['Os estoicos, como Marco Aurélio e Epicteto, ensinavam a…','Focar no que você pode controlar',['Evitar todos os amigos','Buscar a fama','Nunca sentir nada'],'Você não controla os acontecimentos, mas controla como reage a eles.',1],
['Marco Aurélio foi…','Um imperador romano que escreveu "Meditações"',['Um escultor grego','Um faraó egípcio','Um monge medieval'],'Ele escrevia anotações para si mesmo sobre manter a calma e cumprir o dever. Até hoje são campeãs de venda.',2],
['O utilitarismo diz que a ação certa é a que…','Gera mais felicidade para mais pessoas',['Segue a tradição','Te deixa rico','Obedece ao rei'],'Desenvolvido por Jeremy Bentham e John Stuart Mill.',2],
['O "imperativo categórico" de Kant diz: aja só de um jeito que…','Você gostaria que todos agissem',['Te faça feliz','Ninguém perceba','Seus amigos aprovem'],'Antes de mentir, pergunte: e se todo mundo mentisse? Se isso não funciona, não faça.',3],
['John Locke dizia que, ao nascer, a mente é uma…','Folha em branco (tábula rasa)',['Biblioteca cheia','Cópia de Deus','Máquina'],'Para Locke, aprendemos tudo pela experiência.',2],
['Quem escreveu que a vida sem governo seria "sórdida, embrutecida e curta"?','Thomas Hobbes',['John Locke','Jean-Jacques Rousseau','Karl Marx'],'Hobbes usou essa ideia para defender que as pessoas precisam de um governo forte.',3],
['"O homem nasce livre, e por toda parte está acorrentado." Quem escreveu?','Jean-Jacques Rousseau',['Thomas Hobbes','Voltaire','Platão'],'De "O Contrato Social" (1762), que inspirou a Revolução Francesa.',3],
['Confúcio ensinava principalmente sobre…','Respeito, família e bom caráter',['Construir pirâmides','Matemática','Viagens espaciais'],'Seus ditos, reunidos nos "Analectos", moldaram a cultura chinesa por mais de 2.000 anos.',1],
['Qual livro é a base do taoismo?','Tao Te Ching',['A República','Os Analectos','Meditações'],'Tradicionalmente atribuído a Lao-Tsé. Ensina a viver em harmonia com o Tao, o "Caminho".',3],
['"Ninguém entra duas vezes no mesmo rio." Quem disse?','Heráclito',['Sócrates','Descartes','Confúcio'],'Tudo está sempre mudando: o rio, e você também.',2],
['Qual filósofo morava num grande barril e pediu a Alexandre, o Grande, que saísse da frente do seu sol?','Diógenes',['Aristóteles','Platão','Epicuro'],'Diógenes, o Cínico, achava que as pessoas precisavam de muito pouco para ser felizes.',2],
['A navalha de Ockham diz que…','A explicação mais simples costuma ser a melhor',['Você deve se barbear todo dia','Conhecimento é poder','Tudo é ilusão'],'Não acrescente mais suposições do que o necessário.',2],
['O Navio de Teseu pergunta: se você trocar todas as peças de um navio, ele…','Ainda é o mesmo navio?',['Fica mais rápido?','Vale mais?','É feito de madeira?'],'Um quebra-cabeça famoso sobre identidade. As células do seu corpo também são trocadas com o tempo…',2],
['Qual área da filosofia estuda o certo e o errado?','Ética',['Lógica','Metafísica','Estética'],'Ética = certo e errado. Lógica = raciocínio. Metafísica = realidade. Estética = beleza.',1],
['Qual área estuda o conhecimento: o que sabemos e como sabemos?','Epistemologia',['Ética','Estética','Política'],'Vem do grego "episteme", que quer dizer conhecimento.',3],
['Qual área estuda a beleza e a arte?','Estética',['Ética','Lógica','Epistemologia'],'A beleza está no objeto ou nos olhos de quem vê?',2],
['Sartre disse que "a existência precede a essência". Ele quis dizer que…','Primeiro existimos, depois criamos quem somos com nossas escolhas',['Nascemos com um propósito fixo','Só os objetos existem de verdade','A vida não tem escolhas'],'Esse é o centro do existencialismo: você é responsável por quem se torna.',3],
['David Hume mostrou que, só porque o sol nasceu todos os dias, não dá para provar pela lógica que…','Ele vai nascer amanhã',['O sol é quente','A Terra é redonda','O dia tem 24 horas'],'O "problema da indução": o passado não garante logicamente o futuro.',3],
['Epicuro ensinava que a felicidade vem de…','Prazeres simples, amigos e viver sem medo',['Festas sem fim','Ser famoso','Ter muitas coisas'],'Apesar da fama, Epicuro vivia de forma bem simples.',2],
['Qual educador brasileiro escreveu "Pedagogia do Oprimido"?','Paulo Freire',['Machado de Assis','Rui Barbosa','Darcy Ribeiro'],'Freire acreditava que a educação deve ser um diálogo que ajude as pessoas a pensar criticamente sobre o mundo.',2],
['Hipátia de Alexandria foi uma famosa…','Filósofa e matemática',['Rainha','General','Marinheira'],'Ensinava filosofia e astronomia por volta do ano 400.',3],
['Nietzsche escreveu: "O que não me mata…"','Me fortalece',['Me enfraquece','Não importa','Vai voltar'],'Do livro "Crepúsculo dos Ídolos". Ele acreditava que a luta nos faz crescer.',2]
];
const FALL={'Ad hominem':'Atacar a pessoa em vez do argumento dela.','Espantalho':'Distorcer o argumento do outro numa versão mais fraca, fácil de atacar.','Ladeira escorregadia':'Dizer que um pequeno passo vai levar a resultados extremos, sem provas.','Falso dilema':'Fingir que só existem duas opções quando existem mais.','Efeito manada':'Dizer que algo é verdade ou bom só porque muita gente acredita ou faz.','Raciocínio circular':'Usar a própria conclusão como prova.','Generalização apressada':'Tirar uma grande conclusão a partir de pouquíssimos exemplos.','Apelo à autoridade':'Acreditar em algo só porque uma pessoa famosa disse, mesmo fora da área dela.','Pista falsa':'Mudar de assunto para desviar do problema real.','Falsa causa':'Achar que, porque B aconteceu depois de A, A causou B.'};
const FAL=[["Não dá para confiar na opinião do Léo sobre clima. Ele reprovou duas vezes na autoescola!",'Ad hominem',1],["Mãe: 'Arruma o quarto, por favor.' Eu: 'Então você quer que eu passe a vida inteira arrumando e nunca me divirta?'",'Espantalho',2],["Se deixarmos usar o celular no intervalo, logo vão usar em todas as aulas, ninguém vai aprender nada e a escola vai fechar.",'Ladeira escorregadia',1],["Ou você entra no time de vôlei, ou não liga para a nossa escola.",'Falso dilema',1],["Todo mundo da minha sala tem esse app, então ele deve ser seguro.",'Efeito manada',1],["Esse é o melhor livro de todos porque é melhor que todos os outros livros.",'Raciocínio circular',2],["Conheci dois turistas grosseiros daquela cidade, então todo mundo de lá é grosso.",'Generalização apressada',1],["Um jogador de futebol famoso diz que essa pasta de dente deixa os dentes brancos, então deve ser verdade.",'Apelo à autoridade',1],["Por que se preocupar com as minhas notas? Olha quanto plástico tem no oceano!",'Pista falsa',2],["Usei minha meia da sorte e ganhamos o jogo. A meia fez a gente ganhar!",'Falsa causa',1],["A ideia da professora sobre mais lição de casa está errada. Ela nem tem filhos.",'Ad hominem',2],["Quem quer um recreio mais longo basicamente quer que a escola seja um intervalo gigante.",'Espantalho',2],["Ou você ama matemática, ou você é ruim nela.",'Falso dilema',2],["Milhões de pessoas assistem essa série, então ela deve ser a melhor de todas.",'Efeito manada',2],["Ele está falando a verdade porque ele me disse que nunca mente.",'Raciocínio circular',3],["Desde que pegamos um gato novo, chove todo fim de semana. O gato traz a chuva!",'Falsa causa',2],["O celular do meu primo daquela marca quebrou, então essa marca sempre quebra.",'Generalização apressada',2],["Quando o técnico perguntou por que perdemos, o capitão começou a reclamar do horário do ônibus.",'Pista falsa',3],["Se você faltar um dia no treino, vai começar a faltar todo dia e nunca mais vai jogar.",'Ladeira escorregadia',2],["Um ator famoso diz que essa vitamina cura gripe, então vou confiar nele mais do que no meu médico.",'Apelo à autoridade',3],["Não devemos ouvir as ideias dela para a festa da escola. Ela só está no 7º ano.",'Ad hominem',3],["Meu irmão diz que videogame às vezes não faz mal. Então ele acha que criança deve jogar o dia todo e nunca estudar?",'Espantalho',3]];

// bank picker without repeats in a round
let USED=new Set();
const fromBank=(bank,d,key)=>{let pool=bank.filter((b,i)=>(b[4]||b[2])<=d&&!USED.has(key+i));if(!pool.length){pool=bank.filter((b,i)=>!USED.has(key+i))}if(!pool.length){[...USED].filter(k=>k.startsWith(key)).forEach(k=>USED.delete(k));pool=bank}const hard=pool.filter(b=>(b[4]||b[2])===d);const b=Math.random()<.5&&hard.length?pick(hard):pick(pool);USED.add(key+bank.indexOf(b));return b};
const bankQ=(bank,key)=>d=>{const b=fromBank(bank,d,key);return{q:b[0],...mc(b[1],b[2]),ex:b[3]}};
const falQ=d=>{const b=fromBank(FAL,d,'f');return{q:`<q>“${b[0]}”</q>Qual é a falácia?`,...mc(b[1],shuf(Object.keys(FALL).filter(k=>k!==b[1]))),ex:`<b>${b[1]}</b>: ${FALL[b[1]]}`}};

const GEN={
'geo:tour':d=>pick([geoName,geoCap,geoCap,geoWater])(d),'geo:name':geoName,'geo:cap':geoCap,'geo:water':geoWater,
'chem:el':chemEl,'chem:mol':bankQ(MOL,'m'),'chem:mix':d=>Math.random()<.55?chemEl(d):bankQ(MOL,'m')(d),
'hist:quiz':bankQ(HIS,'h'),
'phil:think':bankQ(PHI,'p'),'phil:fal':falQ,'phil:mix':d=>Math.random()<.5?bankQ(PHI,'p')(d):falQ(d)
};

// ================= common views =================
let V={view:'home'},TMR=null;
const stopT=()=>{if(TMR){clearInterval(TMR);TMR=null}};
const tick=fn=>{stopT();TMR=setInterval(()=>{if(!app.querySelector('.em')){stopT();return}fn()},100)};
const top=(back,title)=>`<div class="etop">${back?`<button class="eb" data-e="${back[0]}" data-g="${back[1]||''}">← ${back[2]}</button>`:''}<span class="sp"></span><span class="pill" style="font-weight:700">⚡ ${XP} XP</span></div>${title||''}`;
const home=()=>{stopT();V={view:'home'};const l=lvlOf(XP),lo=(l-1)**2*150,hi=l**2*150;
 app.innerHTML=`<div class="em">${top(null,`<h2>${HT}</h2><p style="margin:6px 0 0;opacity:.8">${HS}</p>`)}<div class="xp"><b>Nível ${l} · ${rankOf(l)}</b><div style="opacity:.75;font-size:15px">${XP-lo} / ${hi-lo} XP para o nível ${l+1}${l<15?` · próximo título (${rankOf(Math.floor((l-1)/2)*2+3)}) no nível ${Math.floor((l-1)/2)*2+3}`:''}</div><div class="bar"><i style="width:${Math.round((XP-lo)/(hi-lo)*100)}%"></i></div></div>${G===GD&&window.OLHO?window.OLHO.banner():''}<div class="eg">${Object.entries(G).map(([k,g])=>`<button class="ec" data-e="game" data-g="${k}" style="background:${g.c}"><i>${g.ic}</i><div><b>${g.n}</b>${g.modes.length} modos</div></button>`).join('')}</div></div>`};
const game=g=>{stopT();V={view:'game',g};const G0=G[g];
 app.innerHTML=`<div class="em">${top(['ehome','',HT],`<h2 style="color:${G0.c}">${G0.ic} ${G0.n}</h2>${g==='olho'?'':`<button class="eb" data-e="relax" data-g="${g}" style="margin-top:12px">${RELAX?LUI.timerOff:LUI.timerOn}</button>`}`)}<div class="ml" style="margin-top:16px">${G0.modes.map(([m,n,d,k])=>`<button class="mo" data-e="mode" data-g="${g}" data-m="${m}"><div><b>${n}</b><span>${d}</span></div>${k==='learn'?`<em>✓ ${(les()[g]||[]).filter((_,i)=>LS[g+i]).length}/${(les()[g]||[]).length}</em>`:k==='explore'||k==='table'?'':`<em>${BEST[g+':'+m]?'🏆 '+BEST[g+':'+m]:''}</em>`}</button>`).join('')}</div></div>`};
const startMode=(g,m)=>{const k=G[g].modes.find(x=>x[0]===m)[3];USED=new Set();if(k==='learn')return lessonList(g);if(k==='olho')return window.OLHO.start({top,gainXP,setBest});if(k==='rush')return rush.start(m);if(k==='t24')return t24.start();if(k==='tl')return tl.start(g);if(k==='explore')return explore();if(k==='table')return table();quiz.start(g,m)};

// ================= quiz engine =================
const quiz={
 start(g,m){V={view:'quiz',g,m,n:0,total:12,score:0,streak:0,best:0,right:0,d:1,up:0};this.next()},
 next(){if(V.n>=V.total)return this.end();V.cur=GEN[V.g+':'+V.m](V.d);V.t=40;V.done=false;this.draw();if(RELAX){V.t=0;const b=$('etb');if(b)b.parentNode.style.display='none';return}tick(()=>{V.t-=.1;const b=$('etb');if(b)b.style.width=Math.max(0,V.t/40*100)+'%';if(V.t<=0&&!V.done)this.answer(-1)})},
 draw(){const c=V.cur,G0=G[V.g];app.innerHTML=`<div class="em">${top(['game',V.g,G0.n])}<div class="qh"><span>${G0.ic} ${V.n+1} / ${V.total}</span><span class="pill">Nível ${'★'.repeat(V.d)}${'☆'.repeat(3-V.d)}</span><span class="pill">🔥 ${V.streak}</span><span class="pill">${V.score} pts</span></div><div class="tb"><i id="etb" style="width:100%"></i></div>${c.vis||''}<div class="qq">${c.q}</div><div class="eo">${c.opts.map((o,k)=>`<button data-e="ans" data-k="${k}">${o}</button>`).join('')}</div><div id="efb"></div></div>`},
 answer(k){if(V.done)return;V.done=true;stopT();const c=V.cur,ok=k===c.a,bs=app.querySelectorAll('.eo button');
  bs.forEach((b,i)=>{b.disabled=true;if(i===c.a)b.classList.add('ok');else if(i===k)b.classList.add('no');else b.classList.add('dim')});
  let msg;if(ok){const pts=Math.round((100+Math.max(0,V.t)*5)*(1+Math.min(V.streak,10)*.1));V.score+=pts;V.streak++;V.right++;V.best=Math.max(V.best,V.streak);V.up++;if(V.up>=3&&V.d<3){V.d++;V.up=0;msg='Subiu de nível! As perguntas ficam mais difíceis.'}sfx.good();msg=`<div class="v ok">✓ Certo! +${pts}${V.streak>2?` · 🔥 sequência de ${V.streak}`:''}</div>${msg?`<div style="color:#ffd166;font-weight:600">${msg}</div>`:''}`}
  else{V.streak=0;V.up=0;if(V.d>1)V.d--;sfx.bad();msg=`<div class="v no">${k<0?'⏰ Acabou o tempo!':'✗ Não foi dessa vez.'} Resposta: ${c.opts[c.a]}</div>`}
  $('efb').innerHTML=`<div class="fb">${msg}<div>${c.ex}</div>${c.after||''}<div style="margin-top:12px;text-align:right"><button class="eb go" data-e="next">${V.n+1>=V.total?'Ver resultado':'Próxima'} →</button></div></div>`;
  $('efb').scrollIntoView({behavior:'smooth',block:'nearest'})},
 end(){stopT();const key=V.g+':'+V.m,nb=setBest(key,V.score),xp=Math.round(V.score/10),up=gainXP(xp);if(nb||up)sfx.win();
  app.innerHTML=`<div class="em">${top(['game',V.g,G[V.g].n])}<div class="res"><div style="font-size:48px">${V.right>=10?'🏆':V.right>=7?'🔥':'💪'}</div><div class="big">${V.score}</div><div>pontos${nb?' · <b style="color:#7bdc65">NOVO RECORDE!</b>':` · recorde ${BEST[key]||0}`}</div><div class="stats"><div><b>${V.right}/${V.total}</b>acertos</div><div><b>🔥 ${V.best}</b>melhor sequência</div><div><b>+${xp}</b>XP</div></div>${up?`<p style="color:#ffd166;font-size:20px;font-weight:700">SUBIU DE NÍVEL! Agora você é nível ${lvlOf(XP)} · ${rankOf(lvlOf(XP))}</p>`:''}<p style="opacity:.8">${V.right===V.total?'Rodada perfeita. Inacreditável.':V.right>=9?'Excelente. Consegue fazer uma rodada perfeita?':V.right>=6?'Mandou bem. Leia as explicações: elas deixam a próxima rodada mais fácil.':'Cada erro te mostrou algo novo. Bora de novo!'}</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="eb go" data-e="mode" data-g="${V.g}" data-m="${V.m}">Jogar de novo</button><button class="eb" data-e="game" data-g="${V.g}">Outros modos</button></div></div></div>`}
};

// ================= math rush =================
const dc=v=>String(v).replace('.',',');
const sN=n=>n<0?'−'+(-n):''+n,pN=n=>n<0?'('+sN(n)+')':sN(n),sup=n=>`<sup>${n}</sup>`;
const signed=n=>n>=0?'+ '+n:'− '+(-n);
const M={
 arith(L){if(L===1){if(Math.random()<.5){const a=ri(12,99),b=ri(11,99),t=b-b%10;return{q:`${a} + ${b}`,a:a+b,h:`${a} + ${t} = ${a+t}, depois + ${b%10} = ${a+b}`}}const a=ri(30,99),b=ri(11,a),t=b-b%10;return{q:`${a} − ${b}`,a:a-b,h:`${a} − ${t} = ${a-t}, depois − ${b%10} = ${a-b}`}}
  if(L===2){const a=ri(3,12),b=ri(3,12);return{q:`${a} × ${b}`,a:a*b,h:`${a} × ${b} = ${a} × ${b-1} + ${a} = ${a*(b-1)} + ${a}`}}
  if(L===3){const b=ri(3,12),c=ri(3,15);return{q:`${b*c} ÷ ${b}`,a:c,h:`Pense ao contrário: ${b} × ${c} = ${b*c}`}}
  if(L===4){if(Math.random()<.5){const a=ri(13,99),b=ri(3,9),t=a-a%10;return{q:`${a} × ${b}`,a:a*b,h:`${t} × ${b} = ${t*b}, ${a%10} × ${b} = ${a%10*b}, total ${a*b}`}}const a=ri(120,999),b=ri(101,a);return Math.random()<.5?{q:`${a} − ${b}`,a:a-b,h:`Centenas, depois dezenas, depois unidades: ${a} − ${b} = ${a-b}`}:{q:`${a} + ${b}`,a:a+b,h:`${a} + ${b-b%100} = ${a+b-b%100}, + ${b%100} = ${a+b}`}}
  const t=rnd(3),a=ri(2,20),b=ri(2,9),c=ri(2,9),d=ri(2,6);
  if(t===0)return{q:`${a} + ${b} × ${c}`,a:a+b*c,h:`× antes do +: ${b} × ${c} = ${b*c}, depois + ${a} = ${a+b*c}`};
  if(t===1)return{q:`(${a} + ${b}) × ${c}`,a:(a+b)*c,h:`Parênteses primeiro: ${a+b}, depois × ${c} = ${(a+b)*c}`};
  return{q:`${b} × ${c} − ${d} × ${b}`,a:b*c-d*b,h:`${b*c} − ${d*b} = ${b*c-d*b} (ou: ${b} × (${c} − ${d}))`}},
 neg(L){const r=L<=2?10:L<=4?20:40,nz=()=>{let v=0;while(!v)v=ri(-r,r);return v};const op=L===1?pick(['+','−']):pick(['+','−','×',L>=4?'÷':'×']);let a=nz(),b=nz();
  if(op==='×'){a=nz()%13||3;b=nz()%13||-4}
  if(op==='÷'){b=ri(2,9)*(Math.random()<.5?-1:1);const q=ri(1,12)*(Math.random()<.5?-1:1);a=b*q;return{q:`${sN(a)} ÷ ${pN(b)}`,a:q,h:'Sinais iguais → positivo. Sinais diferentes → negativo.'}}
  const v=op==='+'?a+b:op==='−'?a-b:a*b;
  const h=op==='×'?'Sinais iguais → positivo. Sinais diferentes → negativo.':op==='−'&&b<0?`Menos com menos dá mais: ${sN(a)} + ${-b} = ${sN(v)}`:op==='+'&&b<0?`Somar um negativo é subtrair: ${sN(a)} − ${-b} = ${sN(v)}`:`Use a reta numérica: comece em ${sN(a)} e ande ${Math.abs(b)} para a ${op==='+'?'direita':'esquerda'}.`;
  return{q:`${sN(a)} ${op} ${pN(b)}`,a:v,h}},
 frac(L){if(L===1){const p=pick([10,50]),n=ri(2,20)*10;return{q:`${p}% de ${n}`,a:p*n/100,h:p===50?`50% = metade: ${n} ÷ 2`:`10% = dividir por 10: ${n} ÷ 10`}}
  if(L===2){const p=pick([5,15,20,25,30,40,75]),n=ri(2,15)*20;return{q:`${p}% de ${n}`,a:p*n/100,h:`10% de ${n} é ${n/10}, então ${p}% é ${dc(p/10)} × ${n/10} = ${dc(p*n/100)}`}}
  if(L===3){const m=pick([2,3,4,5,6,8]),k=ri(1,m-1),n=m*ri(2,12);return{q:`${k}/${m} de ${n}`,a:n/m*k,h:`${n} ÷ ${m} = ${n/m}, depois × ${k} = ${n/m*k}`}}
  if(L===4){const f=pick([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10],[1,20],[1,8],[3,8]]),v=f[0]/f[1]*100;return{q:`${f[0]}/${f[1]} = ?%`,a:v,h:`${f[0]} ÷ ${f[1]} = ${dc(v/100)}, × 100 = ${dc(v)}%`}}
  const t=rnd(3);if(t===0){const a=ri(1,9)/10,b=ri(1,19)/20;return{q:`${dc(a)} + ${dc(b)}`,a:+(a+b).toFixed(2),h:`Alinhe as vírgulas: ${dc(a.toFixed(2))} + ${dc(b.toFixed(2))}`}}
  if(t===1){const p=pick([10,20,25,50]),n=ri(2,12)*20;return{q:`${n} com aumento de ${p}%`,a:n*(1+p/100),h:`${p}% de ${n} = ${n*p/100}, então ${n} + ${n*p/100} = ${n*(1+p/100)}`}}
  const n=ri(2,9)*2;return{q:`0,5 × ${n*3}`,a:n*1.5,h:`× 0,5 é o mesmo que a metade: ${n*3} ÷ 2`}},
 pow(L){if(L===1){const n=ri(2,10);return{q:`${n}${sup(2)}`,a:n*n,h:`${n} × ${n}`}}
  if(L===2){const n=ri(4,15);return Math.random()<.5?{q:`${n}${sup(2)}`,a:n*n,h:`${n} × ${n} = ${n*n}`}:{q:`√${n*n}`,a:n,h:`Qual número vezes ele mesmo dá ${n*n}? ${n} × ${n}`}}
  if(L===3){return Math.random()<.5?(n=>({q:`${n}${sup(3)}`,a:n**3,h:`${n} × ${n} × ${n} = ${n*n} × ${n}`}))(ri(2,5)):(n=>({q:`2${sup(n)}`,a:2**n,h:'Vá dobrando: 2, 4, 8, 16, 32, 64, 128, 256…'}))(ri(3,8))}
  if(L===4){const t=rnd(3);if(t===0){const n=ri(2,6);return{q:`10${sup(n)}`,a:10**n,h:`1 seguido de ${n} zeros`}}if(t===1){const n=ri(11,20);return{q:`√${n*n}`,a:n,h:`${n} × ${n} = ${n*n}`}}const n=ri(6,10);return{q:`2${sup(n)}`,a:2**n,h:`2${sup(10)} = 1024. Vá dividindo por 2 a partir daí.`}}
  const t=rnd(3),a=ri(2,6),b=ri(2,5);if(t===0)return{q:`2${sup(a)} × 2${sup(b)} = 2<sup>?</sup>`,a:a+b,h:'Multiplicação de mesma base → some os expoentes.'};if(t===1)return{q:`(3${sup(a)})${sup(b)} = 3<sup>?</sup>`,a:a*b,h:'Potência de potência → multiplique os expoentes.'};return{q:`10${sup(a+b)} ÷ 10${sup(b)} = 10<sup>?</sup>`,a:a,h:'Divisão de mesma base → subtraia os expoentes.'}},
 eq(L){const x=ri(L>=3?-5:1,12);if(L===1){const a=ri(1,20);return{q:`x + ${a} = ${x+a}`,a:x,h:`Tire ${a} dos dois lados: x = ${x+a} − ${a}`}}
  if(L===2){const a=ri(2,12),y=ri(2,12);return{q:`${a}x = ${a*y}`,a:y,h:`Divida os dois lados por ${a}`}}
  if(L===3){const a=ri(2,9),b=ri(1,20);return{q:`${a}x + ${b} = ${a*x+b}`,a:x,h:`− ${b}: ${a}x = ${a*x}, depois ÷ ${a}: x = ${x}`}}
  if(L===4){const a=ri(2,6),b=ri(1,9);return Math.random()<.5?{q:`${a}(x − ${b}) = ${a*(x-b)}`,a:x,h:`÷ ${a}: x − ${b} = ${x-b}, depois + ${b}: x = ${x}`}:eq4b()}
  const a=ri(3,9),c=ri(1,a-1),b=ri(-10,20),d=(a-c)*x+b;return{q:`${a}x ${signed(b)} = ${c===1?'':c}x ${signed(d)}`,a:x,h:`Junte os x de um lado: ${a-c}x = ${d-b}, então x = ${x}`}},
};
// fix the x/a form so it is always a whole-number equation
const eq4b=()=>{const a=ri(2,6),k=ri(1,9),b=ri(1,9);return{q:`x/${a} + ${b} = ${k+b}`,a:a*k,h:`− ${b}: x/${a} = ${k}, depois × ${a}: x = ${a*k}`}};
const mathQ=(topic,L)=>{if(topic==='mix')topic=pick(['arith','neg','frac','pow','eq'].slice(0,Math.min(5,1+L)));const r=M[topic](L);return{...r,eq:topic==='eq'}};
const RNAME={mix:'Misto',arith:'Cálculo mental',neg:'Negativos',frac:'Frações e %',pow:'Potências e raízes',eq:'Equações'};
const rush={
 start(topic){V={view:'rush',topic,score:0,streak:0,best:0,right:0,wrong:0,lvl:1,inp:'',miss:[],t:RELAX?120:60,T0:RELAX?120:60,lock:false};this.newQ();this.draw();tick(()=>{V.t-=.1;const b=$('etb');if(b)b.style.width=Math.max(0,V.t/V.T0*100)+'%';const s=$('rt');if(s)s.textContent=Math.ceil(Math.max(0,V.t))+'s';if(V.t<=0)this.end()})},
 newQ(){V.cur=mathQ(V.topic,V.lvl);V.inp=''},
 draw(){const c=V.cur;app.innerHTML=`<div class="em">${top(['game','math','Matemática'])}<div class="qh"><span>⚡ ${RNAME[V.topic]}</span><span class="pill" id="rt">${Math.ceil(V.t)}s</span><span class="pill">Nv ${V.lvl}</span><span class="pill">🔥 ×${(1+Math.min(V.streak,10)*.2).toFixed(1)}</span><span class="pill" id="rs">${V.score}</span></div><div class="tb"><i id="etb" style="width:${V.t/V.T0*100}%;background:#ffd166"></i></div><div class="rq" id="rq">${c.q}${c.eq||c.q.includes('?')?'':' = ?'}</div>${c.eq?'<div style="text-align:center;opacity:.8;margin-top:-4px;font-size:22px">x = ?</div>':''}<div id="rh"></div><div class="rin" id="rin">${V.inp||'&nbsp;'}</div><div class="kp">${['7','8','9','⌫','4','5','6','−','1','2','3',',','0','',''].map(k=>k?`<button data-e="key" data-k="${k}">${k}</button>`:'').join('')}<button class="go" data-e="key" data-k="ok" style="grid-column:span 2">OK ✓</button></div></div>`},
 key(k){if(V.view!=='rush'||V.lock)return;if(k==='ok')return this.check();if(k==='⌫')V.inp=V.inp.slice(0,-1);else if(k==='−'){V.inp=V.inp.startsWith('−')?V.inp.slice(1):'−'+V.inp}else if(V.inp.length<8)V.inp+=k;const e=$('rin');if(e)e.innerHTML=V.inp||'&nbsp;'},
 check(){if(!V.inp)return;const v=parseFloat(V.inp.replace('−','-').replace(',','.')),c=V.cur,e=$('rin');
  if(Math.abs(v-c.a)<1e-6){V.right++;V.streak++;V.best=Math.max(V.best,V.streak);const p=Math.round(10*V.lvl*(1+Math.min(V.streak,10)*.2));V.score+=p;V.lvl=Math.min(5,1+Math.floor(V.right/3));sfx.good();e.classList.add('good');V.lock=true;setTimeout(()=>{V.lock=false;this.newQ();this.draw()},350)}
  else{V.wrong++;V.streak=0;sfx.bad();V.miss.push(c);e.classList.add('bad');V.lock=true;$('rh').innerHTML=`<div class="hint">✗ É <b>${dc(c.a)}</b>. ${c.h}</div>`;setTimeout(()=>{V.lock=false;this.newQ();this.draw()},2600)}},
 end(){stopT();V.view='rushend';const key='math:'+V.topic,nb=setBest(key,V.score),xp=Math.round(V.score/4),up=gainXP(xp);if(nb||up)sfx.win();
  app.innerHTML=`<div class="em">${top(['game','math','Matemática'])}<div class="res"><div style="font-size:48px">⏱️</div><div class="big">${V.score}</div><div>pontos${nb?' · <b style="color:#7bdc65">NOVO RECORDE!</b>':` · recorde ${BEST[key]||0}`}</div><div class="stats"><div><b>${V.right}</b>acertos</div><div><b>🔥 ${V.best}</b>melhor sequência</div><div><b>+${xp}</b>XP</div></div>${up?`<p style="color:#ffd166;font-size:20px;font-weight:700">SUBIU DE NÍVEL! Nível ${lvlOf(XP)} · ${rankOf(lvlOf(XP))}</p>`:''}</div>${V.miss.length?`<h3>Aprenda com seus erros</h3>${V.miss.slice(-6).map(c=>`<div class="hint"><b>${c.q} → ${c.eq?'x = ':''}${dc(c.a)}</b><br>${c.h}</div>`).join('')}`:'<p style="text-align:center">Nenhum erro. Tente um tema mais difícil!</p>'}<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px"><button class="eb go" data-e="mode" data-g="math" data-m="${V.topic}">De novo</button><button class="eb" data-e="game" data-g="math">Outros modos</button></div></div>`}
};
addEventListener('keydown',e=>{if(V.view!=='rush')return;const k=e.key;if(/^[0-9]$/.test(k))rush.key(k);else if(k==='.'||k===',')rush.key(',');else if(k==='-')rush.key('−');else if(k==='Backspace')rush.key('⌫');else if(k==='Enter')rush.key('ok');else return;e.preventDefault()});

// ================= make 24 =================
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)||1,R=(n,d=1)=>{if(d<0){n=-n;d=-d}const k=gcd(n,d);return{n:n/k,d:d/k}};
const OPS={'+':(a,b)=>R(a.n*b.d+b.n*a.d,a.d*b.d),'−':(a,b)=>R(a.n*b.d-b.n*a.d,a.d*b.d),'×':(a,b)=>R(a.n*b.n,a.d*b.d),'÷':(a,b)=>b.n===0?null:R(a.n*b.d,a.d*b.n)};
const showR=r=>r.d===1?''+r.n:`${r.n}/${r.d}`;
const solve=arr=>{if(arr.length===1)return Math.abs(arr[0].v-24)<1e-6?arr[0].e:null;for(let i=0;i<arr.length;i++)for(let j=0;j<arr.length;j++){if(i===j)continue;const a=arr[i],b=arr[j],rest=arr.filter((_,k)=>k!==i&&k!==j);const c=[];if(i<j){c.push({v:a.v+b.v,e:`(${a.e} + ${b.e})`},{v:a.v*b.v,e:`${a.e} × ${b.e}`})}c.push({v:a.v-b.v,e:`(${a.e} − ${b.e})`});if(b.v!==0)c.push({v:a.v/b.v,e:`${a.e} ÷ ${b.e}`});for(const x of c){const s=solve([...rest,x]);if(s)return s}}return null};
const stripP=s=>{if(s[0]!=='(')return s;let d=0;for(let i=0;i<s.length;i++){if(s[i]==='(')d++;else if(s[i]===')')d--;if(d===0&&i<s.length-1)return s}return s.slice(1,-1)};
const t24={
 start(){V={view:'t24',solved:0,streak:0,best:0,given:0};this.newP()},
 newP(){let ns,sol,d=V.solved<3?1:V.solved<7?2:3;do{ns=Array.from({length:4},()=>d===1?ri(1,9):d===2?ri(1,10):ri(1,13));sol=solve(ns.map(n=>({v:n,e:''+n})))}while(!sol||(d===1&&/÷/.test(sol)));V.orig=ns;V.sol=stripP(sol);V.t0=Date.now();this.reset()},
 reset(){V.nums=V.orig.map((n,i)=>({r:R(n),id:i}));V.sel=null;V.op=null;V.hist=[];V.win=false;V.gave=false;this.draw()},
 draw(msg=''){app.innerHTML=`<div class="em">${top(['game','math','Matemática'])}<div class="qh"><span>🎯 Faça 24</span><span class="pill">Resolvidos ${V.solved}</span><span class="pill">🔥 ${V.streak}</span></div><p style="margin:4px 0;opacity:.85">Toque num número, numa operação e em outro número. Use os quatro números para chegar exatamente em <b>24</b>.</p><div class="cards">${V.nums.map((x,i)=>`<button data-e="card" data-i="${i}" class="${V.sel===i?'sel':''}">${showR(x.r)}</button>`).join('')}</div><div class="ops">${Object.keys(OPS).map(o=>`<button data-e="op" data-o="${o}" class="${V.op===o?'sel':''}">${o}</button>`).join('')}</div><div id="tm" style="text-align:center;min-height:28px;font-weight:600">${msg}</div><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px">${V.win||V.gave?`<button class="eb go" data-e="t24next">Próximo desafio →</button>`:`<button class="eb" data-e="t24undo">↶ Desfazer</button><button class="eb" data-e="t24reset">Recomeçar</button><button class="eb" data-e="t24give">Ver resposta</button>`}<button class="eb" data-e="t24end">Terminar</button></div></div>`},
 card(i){if(V.win||V.gave)return;if(V.sel===null||V.op===null||V.sel===i){V.sel=V.sel===i?null:i;sfx.tap();return this.draw()}
  const a=V.nums[V.sel].r,b=V.nums[i].r,r=OPS[V.op](a,b);if(!r){sfx.bad();return this.draw('Não dá para dividir por zero!')}
  V.hist.push(V.nums.map(x=>({...x})));const nn=V.nums.map((x,k)=>k===i?{r,id:x.id}:x).filter((_,k)=>k!==V.sel);V.nums=nn;V.sel=nn.findIndex(x=>x.r===r);V.op=null;sfx.step();
  if(nn.length===1){if(r.n===24&&r.d===1){V.win=true;V.solved++;V.streak++;V.best=Math.max(V.best,V.streak);const s=(Date.now()-V.t0)/1000,xp=40+(s<30?20:0);gainXP(xp);sfx.win();this.draw(`🎉 24! Resolvido em ${Math.round(s)}s · +${xp} XP`);const r2=app.querySelector('.cards').getBoundingClientRect();pop(r2.left+r2.width/2,r2.top,['🎯','✨','🔥']);return}
   sfx.bad();return this.draw(`Isso dá ${showR(r)}, não 24. Desfaça e tente outro caminho.`)}
  this.draw()},
 op(o){if(V.win||V.gave)return;V.op=V.op===o?null:o;sfx.tap();this.draw()},
 undo(){if(V.hist.length){V.nums=V.hist.pop();V.sel=null;V.op=null;this.draw()}},
 give(){V.gave=true;V.streak=0;this.draw(`Uma resposta: <b>${V.sol} = 24</b>`)},
 end(){const nb=setBest('math:t24',V.best);app.innerHTML=`<div class="em">${top(['game','math','Matemática'])}<div class="res"><div style="font-size:48px">🎯</div><div class="big">${V.solved}</div><div>desafios resolvidos · melhor sequência ${V.best}${nb?' · <b style="color:#7bdc65">NOVO RECORDE!</b>':''}</div><div style="margin-top:14px;display:flex;gap:10px;justify-content:center"><button class="eb go" data-e="mode" data-g="math" data-m="t24">Jogar de novo</button><button class="eb" data-e="game" data-g="math">Outros modos</button></div></div></div>`}
};

// ================= timeline =================
const tl={
 start(g){V={view:'tl',g,n:0,total:6,score:0,perfect:0};this.newR()},
 newR(){const k=V.n<3?4:5,set=[];const pool=shuf((TLS[V.g]||TLE).slice());for(const e of pool){if(set.length<k&&!set.some(s=>s[0]===e[0]))set.push(e)}V.set=set;V.order=[];V.checked=false;this.draw()},
 draw(){const done=V.checked,sorted=V.set.slice().sort((a,b)=>a[0]-b[0]);app.innerHTML=`<div class="em">${top(['game',V.g,G[V.g].n])}<div class="qh"><span>🏛️ Linha do tempo ${V.n+1} / ${V.total}</span><span class="pill">${V.score} pts</span></div><p class="qq" style="font-size:19px">Toque nos acontecimentos do <b>mais antigo</b> para o <b>mais recente</b>.</p><div class="tl">${V.set.map((e,i)=>{const p=V.order.indexOf(i);const cls=done?(sorted.indexOf(e)===p?'ok':'no'):p>=0?'set':'';return`<button data-e="tle" data-i="${i}" class="${cls}"><i>${p>=0?p+1:''}</i><span>${e[1]}${done?`<small>${yr(e)} · posição certa: #${sorted.indexOf(e)+1}</small>`:''}</span></button>`}).join('')}</div><div id="tlf" style="margin-top:14px;text-align:right">${done?`<button class="eb go" data-e="tlnext">${V.n+1>=V.total?'Ver resultado':'Próxima'} →</button>`:'<button class="eb" data-e="tlclear">Limpar</button>'}</div></div>`},
 tap(i){if(V.checked)return;const p=V.order.indexOf(i);if(p>=0)V.order.splice(p,1);else V.order.push(i);sfx.tap();if(V.order.length===V.set.length)return this.check();this.draw()},
 check(){V.checked=true;const sorted=V.set.slice().sort((a,b)=>a[0]-b[0]);let ok=0;V.order.forEach((i,p)=>{if(sorted[p]===V.set[i])ok++});const all=ok===V.set.length;V.score+=ok*25+(all?75:0);if(all){V.perfect++;sfx.win()}else sfx.bad();this.draw();$('tlf').insertAdjacentHTML('afterbegin',`<div class="fb" style="text-align:left;margin-bottom:10px"><div class="v ${all?'ok':'no'}">${all?'✓ Ordem perfeita! +'+(ok*25+75):`${ok} de ${V.set.length} no lugar certo · +${ok*25}`}</div></div>`)},
 next(){V.n++;if(V.n>=V.total)return this.end();this.newR()},
 end(){const nb=setBest(V.g+':tl',V.score),xp=Math.round(V.score/8),up=gainXP(xp);app.innerHTML=`<div class="em">${top(['game',V.g,G[V.g].n])}<div class="res"><div style="font-size:48px">🏛️</div><div class="big">${V.score}</div><div>pontos${nb?' · <b style="color:#7bdc65">NOVO RECORDE!</b>':` · recorde ${BEST[V.g+':tl']||0}`}</div><div class="stats"><div><b>${V.perfect}/${V.total}</b>perfeitas</div><div><b>+${xp}</b>XP</div><div><b>${lvlOf(XP)}</b>nível</div></div>${up?`<p style="color:#ffd166;font-size:20px;font-weight:700">SUBIU DE NÍVEL! ${rankOf(lvlOf(XP))}</p>`:''}<div style="display:flex;gap:10px;justify-content:center"><button class="eb go" data-e="mode" data-g="${V.g}" data-m="tl">Jogar de novo</button><button class="eb" data-e="game" data-g="${V.g}">Outros modos</button></div></div></div>`}
};

// ================= explore views =================
const explore=(c=-1,sel=-1)=>{stopT();V={view:'explore',c,sel};const vb=c<0?FULL:vbFor(CBOX[c],200),x=WD[sel];
 const labels=c<0?WATER.filter(w=>!w[3]).map(w=>`<text x="${WX(w[1])}" y="${WY(w[2])}" font-size="7" fill="#9ec9f0" text-anchor="middle" font-style="italic" pointer-events="none">${w[0]}</text>`).join(''):'';
 app.innerHTML=`<div class="em">${top(['game','geo','Geografia'],'<h3>🗺️ Explore o mapa</h3>')}<div class="chips"><button class="eb ${c<0?'on':''}" data-e="zoom" data-c="-1">Mundo</button>${CONT.map((n,k)=>`<button class="eb ${c===k?'on':''}" data-e="zoom" data-c="${k}">${n}</button>`).join('')}</div>${wmap(vb,(sel>=0?hiC(sel,vb):'')+labels)}<div class="info">${x?`<b>${x[1]}</b><br>Capital: ${x[6]||'—'} · ${CONT[x[2]]}${CAPNOTE[x[0]]?`<br><span style="opacity:.8">${CAPNOTE[x[0]]}</span>`:''}`:'Toque em um país. Aproxime um continente para alcançar os pequenos.'}</div></div>`};
const table=(z=0)=>{stopT();V={view:'table'};const e=ELZ[z];app.innerHTML=`<div class="em">${top(['game','chem','Química'],'<h3>⚗️ Tabela periódica</h3>')}<p style="opacity:.8;margin:4px 0">Elementos 1 a 57 e 72 a 86. Os lantanídeos (58 a 71) e os elementos mais pesados ficaram de fora.</p>${ptPick(z)}${legend()}</div>`};

// ================= classes =================
let LES=null;
const les=()=>LES||(LES=Object.assign({},window.LESSONS?window.LESSONS({ptable,ptPick,legend,wmap,FULL,WD,CONT}):{},window.DANIEL?window.DANIEL.lessons({}):{}));
const lessonList=g=>{stopT();V={view:'ll',g};const L=les()[g]||[];app.innerHTML=`<div class="em">${top(['game',g,G[g].n],`<h2 style="color:${G[g].c}">${LUI.classes}</h2>`)}<div class="ml" style="margin-top:16px">${L.map((l,i)=>`<button class="mo" data-e="les" data-g="${g}" data-i="${i}"><div style="font-size:34px;min-width:44px;text-align:center">${l.ic}</div><div><b>${i+1}. ${l.t}</b><span>${l.s.length} ${LUI.pages} · ${l.q.length} ${LUI.questions}</span></div><em>${LS[g+i]?'✓':''}</em></button>`).join('')}</div></div>`};
const lesson=(g,i)=>{stopT();V={view:'les',g,i,k:0};drawL()};
const drawL=()=>{const l=les()[V.g][V.i],n=l.s.length+l.q.length,k=V.k;let body;
 if(k<l.s.length){const sl=l.s[k];body=`<h3>${sl[0]}</h3>${typeof sl[1]==='function'?sl[1]():sl[1]}`}
 else{const q=l.q[k-l.s.length];if(!V.cq||V.cq.k!==k)V.cq={k,...mc(q[1],q[2]),ex:q[3],ans:null};const c=V.cq;
  body=`<h3>${LUI.check} ${k-l.s.length+1}/${l.q.length}</h3><div class="qq">${q[0]}</div><div class="eo">${c.opts.map((o,j)=>`<button data-e="lq" data-k="${j}" ${c.ans!==null?'disabled':''} class="${c.ans===null?'':j===c.a?'ok':j===c.ans?'no':'dim'}">${o}</button>`).join('')}</div>${c.ans!==null?`<div class="fb"><div class="v ${c.ans===c.a?'ok':'no'}">${c.ans===c.a?LUI.right:LUI.wrong+' '+c.opts[c.a]}</div>${c.ex}</div>`:''}`}
 const canNext=k<l.s.length||(V.cq&&V.cq.ans!==null);
 app.innerHTML=`<div class="em">${top(['learn',V.g,LUI.lessons])}<div style="display:flex;align-items:center;gap:10px"><span style="font-size:30px">${l.ic}</span><b style="font-size:18px">${l.t}</b></div><div class="ldots">${Array.from({length:n},(_,j)=>`<i class="${j<=k?'on':''}"></i>`).join('')}</div><div class="ls">${body}</div><div class="lnav">${k>0?`<button class="eb" data-e="lprev">${LUI.prev}</button>`:'<span></span>'}${canNext?`<button class="eb go" data-e="lnext">${LUI.next}</button>`:''}</div></div>`};
const finishL=()=>{const g=V.g,i=V.i,l=les()[g][i],first=!LS[g+i];if(first){LS[g+i]=1;saveL();gainXP(30);sfx.win()}const nx=les()[g][i+1],pm=G[g].modes.find(m=>m[0]===l.practice);
 app.innerHTML=`<div class="em">${top(['learn',g,LUI.lessons])}<div class="res"><div style="font-size:56px">🎓</div><div class="big" style="font-size:36px">${LUI.done}</div><p>${l.ic} ${l.t}</p><p style="color:#ffd166;font-weight:700">${first?'+30 '+LUI.xp:LUI.again}</p><div style="display:grid;gap:10px;max-width:420px;margin:16px auto"><button class="eb go" data-e="mode" data-g="${g}" data-m="${l.practice}">🎮 ${LUI.practice}: ${pm?pm[1]:''}</button>${nx?`<button class="eb" data-e="les" data-g="${g}" data-i="${i+1}">${LUI.nextLesson} ${nx.ic} ${nx.t}</button>`:''}<button class="eb" data-e="learn" data-g="${g}">📚 ${LUI.back}</button></div></div></div>`};

// ================= events =================
app.addEventListener('click',ev=>{const b=ev.target.closest('[data-e]');if(!b||!app.querySelector('.em'))return;const a=b.dataset.e,d=b.dataset;
 if(a==='ehome'){sfx.tap();home()}
 else if(a==='game'){sfx.tap();game(d.g)}
 else if(a==='mode'){sfx.tap();startMode(d.g,d.m)}
 else if(a==='learn'){sfx.tap();lessonList(d.g)}
 else if(a==='les'){sfx.tap();lesson(d.g,+d.i);scrollTo({top:0})}
 else if(a==='lnext'){const l=les()[V.g][V.i];sfx.tap();if(V.k+1>=l.s.length+l.q.length)finishL();else{V.k++;drawL()}scrollTo({top:0})}
 else if(a==='lprev'){sfx.tap();V.k--;drawL()}
 else if(a==='lq'){if(V.cq.ans!==null)return;V.cq.ans=+d.k;V.cq.ans===V.cq.a?sfx.good():sfx.bad();drawL()}
 else if(a==='relax'){sfx.tap();RELAX=!RELAX;saveL();game(d.g)}
 else if(a==='ans')quiz.answer(+d.k);
 else if(a==='next'){V.n++;quiz.next();scrollTo({top:0})}
 else if(a==='key')rush.key(d.k);
 else if(a==='card')t24.card(+d.i);
 else if(a==='op')t24.op(d.o);
 else if(a==='t24undo')t24.undo();
 else if(a==='t24reset')t24.reset();
 else if(a==='t24give')t24.give();
 else if(a==='t24next')t24.newP();
 else if(a==='t24end')t24.end();
 else if(a==='tle')tl.tap(+d.i);
 else if(a==='tlclear'){V.order=[];tl.draw()}
 else if(a==='tlnext'){tl.next();scrollTo({top:0})}
 else if(a==='zoom'){sfx.tap();explore(+d.c,-1)}
 else if(a==='cty'&&V.view==='explore'){sfx.tap();explore(V.c,+d.i)}
 else if(a==='el'){sfx.tap();table(+d.z)}
 else if(a==='elp'){sfx.tap();const e=ELZ[+d.z],c=$('elcard');if(c&&e){c.innerHTML=elCard(e);app.querySelectorAll('.pt .hi').forEach(x=>x.classList.remove('hi'));b.classList.add('hi');c.scrollIntoView({behavior:'smooth',block:'nearest'})}}
});

// ================= second profile: Daniel =================
const DN=window.DANIEL,GD={},TLS={};
if(DN){for(const [k,g] of Object.entries(DN.G)){g.modes.unshift(['learn',LUI.classes,LUI.classesDesc,'learn']);GD[k]=g}
 for(const [k,b] of Object.entries(DN.banks))GEN[k]=bankQ(b,k);
 for(const [k,f] of Object.entries(DN.gens))GEN[k]=d=>f(d,{mc,ri,pick,rnd});
 Object.assign(TLS,DN.tl)}
const setProf=p=>{if(p==='dan'&&DN){G=GD;RANKS=DN.ranks;PRE='empt-'+DN.prefix;HT=DN.title;HS=DN.sub}else{G=GE;RANKS=RANKS_E;PRE='empt';HT='Mundo da Emily';HS='Cinco arenas. As perguntas ficam mais difíceis quando você engata uma sequência. Até onde você consegue ir?'}loadP()};
window.EMILY={home:()=>{setProf('emi');home()},daniel:()=>{setProf('dan');home()},_test:{GEN,mathQ,solve,EL,WDQ,TLE,les,setProf,getG:()=>G}};
}
