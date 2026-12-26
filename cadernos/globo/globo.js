// Globo dos lugares: gira, dá zoom e conta sobre o lugar tocado. Dados: Natural Earth (domínio público).
window.Globo=(()=>{
const $=i=>document.getElementById(i), T=topojson, D=d3;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'), norma=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{return{}}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
/* textos prontos das cidades mais tocadas; os outros lugares o Claude conta na hora */
const PRONTO={
'São Paulo':'É a maior cidade do Brasil e um grande centro de negócios. É famosa pela Avenida Paulista, pelos museus, como o MASP, e pela comida do mundo inteiro, trazida por imigrantes italianos, japoneses, árabes e de muitos outros povos.',
'Rio de Janeiro':'É conhecida pelo Cristo Redentor, pelo Pão de Açúcar e pelas praias de Copacabana e Ipanema. O Carnaval, com o desfile das escolas de samba, atrai visitantes do mundo todo. Já foi a capital do Brasil, até 1960.',
'Brasília':'É a capital do Brasil, inaugurada em 1960. Foi planejada por Lúcio Costa, e muitos prédios são do arquiteto Oscar Niemeyer. Vista de cima, a cidade lembra um avião.',
'Nova York':'É famosa pela Estátua da Liberdade, pelos arranha-céus, pela Times Square e pelo Central Park. É um dos maiores centros de negócios, arte e teatro do mundo, e a sede das Nações Unidas fica lá.',
'Cidade do México':'É a capital do México, construída sobre Tenochtitlán, a antiga capital dos astecas. É conhecida pelos museus, pela comida e pelas pirâmides de Teotihuacán, que ficam perto dali.',
'Bogotá':'É a capital da Colômbia e fica no alto dos Andes, a cerca de 2.600 metros de altitude. É conhecida pelo Museu do Ouro, com milhares de peças de povos antigos, e pelo morro de Monserrate.',
'Lima':'É a capital do Peru, à beira do Oceano Pacífico. É famosa pela culinária, principalmente o ceviche, feito de peixe com limão, e pelo centro histórico do tempo da colonização espanhola.',
'Buenos Aires':'É a capital da Argentina e o berço do tango, uma dança e um estilo de música. É conhecida pelas casas coloridas do bairro La Boca, pelo Obelisco e pela paixão pelo futebol.',
'Santiago':'É a capital do Chile e fica num vale ao lado da Cordilheira dos Andes. No inverno, muita gente vai para lá para esquiar nas montanhas próximas.',
'Londres':'É a capital do Reino Unido. É conhecida pelo Big Ben, pela Torre de Londres, pelos ônibus vermelhos de dois andares e pelo Palácio de Buckingham, residência oficial da monarquia.',
'Paris':'É a capital da França, famosa pela Torre Eiffel e pelo Museu do Louvre, onde está o quadro da Mona Lisa. Também é conhecida pela moda, pela arte e pelos pães e doces.',
'Roma':'É a capital da Itália e foi o centro do Império Romano. É famosa pelo Coliseu, pela Fontana di Trevi e por ter dentro dela um país inteiro: o Vaticano.',
'Madri':'É a capital da Espanha. É conhecida pelo Museu do Prado, com obras de grandes pintores, pelo Palácio Real e pelas praças cheias de gente até tarde da noite.',
'Lisboa':'É a capital de Portugal. É conhecida pelos bondinhos amarelos, pelas ladeiras e pela Torre de Belém. De lá saíram muitas das navegações dos séculos 15 e 16.',
'Berlim':'É a capital da Alemanha. Por 28 anos, um muro dividiu a cidade em duas partes, e ele começou a ser derrubado em 1989. O Portão de Brandemburgo é um dos seus símbolos.',
'Atenas':'É a capital da Grécia e uma das cidades mais antigas do mundo. Lá fica a Acrópole, com o templo Partenon. É lembrada como o lugar onde nasceu a democracia.',
'Moscou':'É a capital da Rússia. É famosa pela Praça Vermelha, pelo Kremlin, sede do governo, e pela Catedral de São Basílio, com cúpulas coloridas.',
'Istambul':'É a maior cidade da Turquia e fica em dois continentes ao mesmo tempo: Europa e Ásia. É conhecida pela Hagia Sophia, pela Mesquita Azul e pelo Grande Bazar, um mercado enorme e antigo.',
'Cairo':'É a capital do Egito, às margens do rio Nilo. Bem perto dela ficam as pirâmides de Gizé e a Esfinge, construídas há mais de 4 mil anos.',
'Lagos':'É a maior cidade da Nigéria e uma das maiores da África. É conhecida por Nollywood, a grande indústria de cinema do país, e pela música afrobeat.',
'Luanda':'É a capital de Angola, um país onde também se fala português. Fica no litoral do Oceano Atlântico e é conhecida pelo porto, pela orla da baía e pela música, como o semba e o kuduro.',
'Cidade do Cabo':'É uma das capitais da África do Sul. É conhecida pela Montanha da Mesa, que tem o topo reto, e pela Ilha Robben, onde Nelson Mandela ficou preso por muitos anos.',
'Nairóbi':'É a capital do Quênia. É conhecida por ter um parque nacional ao lado da cidade, onde vivem leões, girafas e rinocerontes.',
'Dubai':'Fica nos Emirados Árabes Unidos, no meio de uma região de deserto. É famosa pelo Burj Khalifa, o prédio mais alto do mundo, e por ilhas artificiais em forma de palmeira.',
'Mumbai':'É uma das maiores cidades da Índia. É conhecida por Bollywood, a grande indústria de cinema do país, e pelo monumento Portal da Índia, à beira do mar.',
'Pequim':'É a capital da China. É famosa pela Cidade Proibida, antigo palácio dos imperadores, e por ficar perto de alguns dos trechos mais visitados da Muralha da China.',
'Tóquio':'É a capital do Japão e forma com os arredores uma das maiores áreas urbanas do mundo. É conhecida pela tecnologia, pelos animes, pelos templos antigos e pelo cruzamento de Shibuya.',
'Seul':'É a capital da Coreia do Sul. É conhecida pelos palácios antigos, pela tecnologia e por ser o centro do K-pop e das séries coreanas.',
'Bangkok':'É a capital da Tailândia. É famosa pelos templos dourados, como o do Buda de Esmeralda, pelos mercados e pela comida de rua.',
'Sydney':'É a maior cidade da Austrália. É famosa pela Ópera de Sydney, com o telhado que lembra velas de barco, pela ponte da baía e pelas praias de surfe.'};
const GLOS={capital:'Cidade onde fica o governo de um país ou de um estado.',populacao:'Quantidade de pessoas que moram em um lugar.',fronteira:'Linha que separa um país ou estado do outro.',continente:'Cada uma das grandes partes de terra do planeta, como a África e a América.',area:'Tamanho da superfície de um lugar.',litoral:'Faixa de terra que fica à beira do mar.',porto:'Lugar onde os navios param para embarcar e desembarcar pessoas e mercadorias.',altitude:'Altura de um lugar em relação ao nível do mar.',colonizacao:'Quando um povo ocupa e passa a controlar a terra de outro povo.',imigrantes:'Pessoas que saíram do seu país para morar em outro.',democracia:'Forma de governo em que o povo escolhe seus representantes, pelo voto.',monarquia:'Forma de governo em que há um rei ou uma rainha.',imperio:'Conjunto de terras e povos governados por um imperador.',templo:'Construção feita para as pessoas rezarem ou fazerem cerimônias religiosas.',templos:'Construções feitas para as pessoas rezarem ou fazerem cerimônias religiosas.',culinaria:'O jeito de cozinhar e os pratos típicos de um lugar.',arquipelago:'Conjunto de ilhas próximas umas das outras.',cordilheira:'Uma longa sequência de montanhas.',peninsula:'Pedaço de terra cercado de água por quase todos os lados.',deserto:'Região muito seca, onde quase não chove.',cupulas:'Tetos arredondados, em forma de meia bola.',cupula:'Teto arredondado, em forma de meia bola.',berco:'Aqui quer dizer o lugar onde algo nasceu ou começou.',orla:'Faixa de terra na beira do mar, de um rio ou de um lago.',urbana:'Que é da cidade.',arredores:'Os lugares que ficam em volta, bem perto.',territorio:'Área de terra que pertence a um país, estado ou povo.',sede:'Lugar principal onde uma organização funciona.',semba:'Estilo de música e dança tradicional de Angola.',kuduro:'Estilo de música e dança animado, criado em Angola.'};
let topo,alto,baixo,cid,mares,info,cv,cx,W=0,H=0,dpr=1,pronto=false,aberto=false,perguntar=null;
let lon=-48,lat=-8,k=1,kAlvo=1,subida=0,vx=0,vy=0,voo=null,mexeu=0,sujo=true,ultimo=0,visiveis=[],sel=null,ponto=null,nitido=false,caixas=[];
const proj=D.geoOrthographic().clipAngle(90).precision(.5), grade=D.geoGraticule10(), RAD=Math.PI/180;
const lim=(v,a,b)=>Math.min(b,Math.max(a,v)), raio=()=>Math.min(W,H*.92)*.46*k, deitado=()=>W>H*1.1&&W>760;
function camada(t){const o=t.objects.p;return{terra:T.merge(t,o.geometries),linhas:T.mesh(t,o),paises:T.feature(t,o).features}}
async function carrega(){
  const j=async f=>{const r=await fetch('globo/'+f);if(!r.ok)throw 0;return r.json()};
  const[m,c,s]=await Promise.all([j('mapa.json'),j('cidades.json'),j('mares.json')]);
  info=m.info;baixo=camada(m.baixo);alto=camada(m.alto);cid=c.map(x=>{const a=x[3]*RAD,b=x[4]*RAD;return{n:x[0],e:x[1],p:x[2],lon:x[3],lat:x[4],pop:x[5],t:x[6],x:Math.cos(b)*Math.cos(a),y:Math.cos(b)*Math.sin(a),z:Math.sin(b),v:x[5]*(x[6]===1?8:x[6]===2?1.5:1)*(x[7]?.08:1),b:norma(x[0])}}).sort((a,b)=>b.v-a.v); // capitais ganham preferência
  mares=T.feature(s,s.objects.p).features.map(f=>({f,a:D.geoArea(f)})).sort((a,b)=>a.a-b.a).map(x=>x.f);pronto=true;
}
/* placa de vídeo: mar, terra (textura) e linhas a 60 quadros; o canvas 2D por cima leva cidades, nomes e o país escolhido */
let gl=null,PG={},nSeg=0,nGra=0;
function preparaGl(){
  const c=$('gGl');gl=c.getContext('webgl2',{antialias:true,alpha:false});if(!gl)return;
  const pr=(v,f)=>{const p=gl.createProgram();for(const[t,x]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+x);gl.compileShader(o);gl.attachShader(p,o)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);return{p,u:n=>gl.getUniformLocation(p,n)}};
  const U='uniform vec3 e,n,o;uniform vec2 c,t;uniform float r;';
  PG.bola=pr('in vec2 a;void main(){gl_Position=vec4(a,0,1);}',U+`uniform sampler2D m;out vec4 k;void main(){vec2 q=(gl_FragCoord.xy-c)/r;float d=length(q);vec3 f=vec3(.004,.008,.027);if(d<1.){vec3 p=e*q.x+n*q.y+o*sqrt(1.-d*d);float l=texture(m,vec2(atan(p.y,p.x)/6.2831853+.5,.5-asin(clamp(p.z,-1.,1.))/3.14159265)).r;float w=clamp(r/652./6.,.0,.45);vec3 g=mix(vec3(.039,.106,.212),vec3(.094,.204,.302),smoothstep(.0+w,1.-w,l));f=mix(f,g,clamp((1.-d)*r,0.,1.));f=mix(f,vec3(.37,.55,.69),clamp(1.6-abs(1.-d)*r,0.,1.)*.8);}k=vec4(f,1);}`);
  PG.linha=pr(U+'in vec3 a,b;uniform float g;out float z;void main(){vec3 p=gl_VertexID<2?a:b;vec2 A=vec2(dot(a,e),dot(a,n))*r,B=vec2(dot(b,e),dot(b,n))*r,D=B-A;float L=max(length(D),.001);vec2 N=vec2(-D.y,D.x)/L;z=dot(p,o);vec2 s=(gl_VertexID<2?A:B)+N*g*.5*(gl_VertexID%2==0?1.:-1.)+c;gl_Position=vec4(s/t*2.-1.,min(dot(a,o),dot(b,o))<0.?2.:0.,1);}','in float z;uniform vec4 h;out vec4 k;void main(){k=vec4(h.rgb,h.a*smoothstep(0.,.12,z));}');
  const seg=ls=>{const v=[],u=q=>{const a=q[0]*RAD,b=q[1]*RAD;return[Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)]};for(const l of ls)for(let i=1,p=u(l[0]);i<l.length;i++){const q=u(l[i]);v.push(...p,...q);p=q}return new Float32Array(v)};
  const buf=(prog,d)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);['a','b'].forEach((n,i)=>{const l=gl.getAttribLocation(prog.p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,24,i*12);gl.vertexAttribDivisor(l,1)});return v};
  const A=seg(alto.linhas.coordinates),G=seg(grade.coordinates.map(l=>l.flatMap((q,i)=>{if(!i)return[q];const p=l[i-1],n=Math.max(1,Math.ceil(Math.max(Math.abs(q[0]-p[0]),Math.abs(q[1]-p[1]))/3));return Array.from({length:n},(_,j)=>[p[0]+(q[0]-p[0])*(j+1)/n,p[1]+(q[1]-p[1])*(j+1)/n])})));nSeg=A.length/6;nGra=G.length/6;PG.vA=buf(PG.linha,A);PG.vG=buf(PG.linha,G);
  PG.vB=gl.createVertexArray();gl.bindVertexArray(PG.vB);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(PG.bola.p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  const w=Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)),m=document.createElement('canvas');m.width=w;m.height=w/2;const x=m.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,w,w/2);x.fillStyle='#fff';x.beginPath();D.geoPath(D.geoEquirectangular().scale(w/2/Math.PI).translate([w/2,w/4]).precision(0),x)(alto.terra);x.fill();
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  c.addEventListener('webglcontextlost',()=>{gl=null;sujo=true});
}
function pintaGl(){
  const c=gl.canvas,a=lon*RAD,b=lat*RAD,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),tr=proj.translate();gl.viewport(0,0,c.width,c.height);
  const usa=P=>{gl.useProgram(P.p);gl.uniform3f(P.u('e'),-sa,ca,0);gl.uniform3f(P.u('n'),-sb*ca,-sb*sa,cb);gl.uniform3f(P.u('o'),cb*ca,cb*sa,sb);gl.uniform2f(P.u('c'),tr[0]*dpr,c.height-tr[1]*dpr);gl.uniform2f(P.u('t'),c.width,c.height);gl.uniform1f(P.u('r'),raio()*dpr)};
  usa(PG.bola);gl.bindVertexArray(PG.vB);gl.drawArrays(gl.TRIANGLES,0,3);
  usa(PG.linha);const risca=(v,n,g,h)=>{gl.bindVertexArray(v);gl.uniform1f(PG.linha.u('g'),g*dpr);gl.uniform4f(PG.linha.u('h'),...h);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)};
  risca(PG.vG,nGra,1,[.18,.29,.42,.6]);risca(PG.vA,nSeg,k>3?1.2:.95,[.663,.796,.902,.95]);
}
function mede(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);const q=$('gGl');q.width=cv.width=W*dpr;q.height=cv.height=H*dpr;sujo=true;nitido=false}
function posiciona(){const c=!$('gFicha').hidden;proj.rotate([-lon,-lat]).scale(raio()).translate(deitado()?[W/2-subida*W*.18,H/2]:[W/2,H/2-subida*H*.2]);return c}
function escolhe(){ // cidades espalhadas conforme o zoom, as maiores primeiro
  const a=lon*RAD,b=lat*RAD,vx=Math.cos(b)*Math.cos(a),vy=Math.cos(b)*Math.sin(a),vz=Math.sin(b),esp=k<1.6?46:52,piso=5e5/k/k,g=new Map(),out=[];
  for(const c of cid){if(c.t===3&&k<3||c.t!==1&&c.v<piso)continue;if(c.x*vx+c.y*vy+c.z*vz<.12)continue;const p=proj([c.lon,c.lat]);if(!p||p[0]<-10||p[1]<-10||p[0]>W+10||p[1]>H+10)continue;
    const i=Math.floor(p[0]/esp),j=Math.floor(p[1]/esp);let perto=false;
    for(let u=i-1;u<=i+1&&!perto;u++)for(let v=j-1;v<=j+1;v++){for(const q of g.get(u+','+v)||[])if(Math.hypot(q[0]-p[0],q[1]-p[1])<esp){perto=true;break}if(perto)break}
    if(perto)continue;const h=i+','+j;(g.get(h)||g.set(h,[]).get(h)).push(p);out.push(c)}
  return out}
function pinta(parado){
  posiciona();const c=parado?alto:baixo,path=D.geoPath(proj,cx);cx.setTransform(dpr,0,0,dpr,0,0);cx.lineJoin='round';
  if(gl){pintaGl();cx.clearRect(0,0,W,H);if(sel?.pais){const f=c.paises.find(f=>f.id===sel.pais);if(f){cx.beginPath();path(f);cx.fillStyle='#4aa3d480';cx.fill();cx.strokeStyle='#d5ecfb';cx.lineWidth=1.4;cx.stroke()}}}else{
  cx.fillStyle='#010207';cx.fillRect(0,0,W,H);
  cx.beginPath();path({type:'Sphere'});cx.fillStyle='#0a1b36';cx.fill();
  cx.beginPath();path(grade);cx.strokeStyle='#1d3049';cx.lineWidth=1;cx.stroke();
  cx.beginPath();path(c.terra);cx.fillStyle='#18344d';cx.fill();
  if(sel?.pais){const f=c.paises.find(f=>f.id===sel.pais);if(f){cx.beginPath();path(f);cx.fillStyle='#2f6b8f';cx.fill()}}
  cx.beginPath();path(c.linhas);cx.strokeStyle='#a9cbe6';cx.lineWidth=k>3?1.1:.8;cx.stroke();
  cx.beginPath();path({type:'Sphere'});cx.strokeStyle='#5f8cb0';cx.lineWidth=1.2;cx.stroke();}
  if(parado)visiveis=escolhe();
  const a=lon*RAD,b=lat*RAD,ux=Math.cos(b)*Math.cos(a),uy=Math.cos(b)*Math.sin(a),uz=Math.sin(b);cx.font='500 14px Figtree,system-ui,sans-serif';cx.textBaseline='middle';caixas=[];
  for(const c of visiveis){if(c.x*ux+c.y*uy+c.z*uz<.06)continue;const p=proj([c.lon,c.lat]);if(!p)continue;cx.fillStyle='#fff';const t=c.t===1?6:5;cx.fillRect(p[0]-t/2,p[1]-t/2,t,t);
    if(1){const w=c.w??=cx.measureText(c.n).width,q=[p[0]-6,p[1]-9,p[0]+w+12,p[1]+9];if(caixas.some(o=>o[0]<q[2]&&o[2]>q[0]&&o[1]<q[3]&&o[3]>q[1]))continue;q.push(c);caixas.push(q);cx.lineWidth=3;cx.strokeStyle='#08162bcc';cx.strokeText(c.n,p[0]+8,p[1]);cx.fillStyle='#eaf4fc';cx.fillText(c.n,p[0]+8,p[1])}}
  if(ponto&&D.geoDistance(ponto,[lon,lat])<1.5){const p=proj(ponto);if(p){cx.beginPath();cx.arc(p[0],p[1],10,0,7);cx.strokeStyle='#ffd15c';cx.lineWidth=3;cx.stroke();cx.beginPath();cx.arc(p[0],p[1],3.500,0,7);cx.fillStyle='#ffd15c';cx.fill()}}
}
function passo(t){
  if(!aberto)return;requestAnimationFrame(passo);const dt=Math.min(50,t-ultimo||16);ultimo=t;let anda=false;
  if(voo){const u=lim((t-voo.t)/voo.d,0,1),e=u<.5?4*u*u*u:1-(-2*u+2)**3/2,p=voo.i(e);lon=p[0];lat=lim(p[1],-85,85);k=kAlvo=Math.exp(voo.k0+(voo.k1-voo.k0)*e);if(u===1)voo=null;anda=true}
  else if(!dedos.size&&(Math.abs(vx)+Math.abs(vy)>.0015)){lon+=vx*dt;lat=lim(lat+vy*dt,-85,85);const f=Math.exp(-dt/650);vx*=f;vy*=f;anda=true}
  if(Math.abs(kAlvo-k)>k*.002){k+=(kAlvo-k)*(1-Math.exp(-dt/110));anda=true}else k=kAlvo;
  const alvoS=$('gFicha').hidden?0:1;if(Math.abs(alvoS-subida)>.004){subida+=(alvoS-subida)*(1-Math.exp(-dt/160));anda=true}else subida=alvoS;
  if(anda||sujo){pinta(false);sujo=false;nitido=false;mexeu=t}else if(!nitido&&t-mexeu>130){pinta(true);nitido=true}
}
/* dedos */
const dedos=new Map();let toque=null,pinca=0;
function gira(dx,dy){const r=raio(),c=Math.max(.35,Math.cos(lat*RAD));lon-=dx/r/RAD/c;lat=lim(lat+dy/r/RAD,-85,85);if(lon>180)lon-=360;if(lon<-180)lon+=360;sujo=true}
function liga(){
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);dedos.set(e.pointerId,[e.clientX,e.clientY]);voo=null;vx=vy=0;toque=dedos.size===1?{x:e.clientX,y:e.clientY,t:e.timeStamp,u:e.timeStamp}:null;if(dedos.size===2){const[a,b]=[...dedos.values()];pinca=Math.hypot(a[0]-b[0],a[1]-b[1])}});
  cv.addEventListener('pointermove',e=>{const a=dedos.get(e.pointerId);if(!a)return;const dx=(e.clientX-a[0])/dedos.size,dy=(e.clientY-a[1])/dedos.size;
    if(toque){if(Math.hypot(e.clientX-toque.x,e.clientY-toque.y)<8)return;toque.longe=true}
    dedos.set(e.pointerId,[e.clientX,e.clientY]);gira(dx,dy);
    if(dedos.size===1&&toque){const dt=Math.max(6,e.timeStamp-toque.u),r=raio(),c=Math.max(.35,Math.cos(lat*RAD));vx=vx*.6-.4*dx/r/RAD/c/dt;vy=vy*.6+.4*dy/r/RAD/dt;toque.u=e.timeStamp}
    if(dedos.size===2){const[p,q]=[...dedos.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(pinca){k=kAlvo=lim(k*d/pinca,.8,30)}pinca=d;sujo=true}});
  const solta=e=>{if(!dedos.delete(e.pointerId))return;if(toque&&!toque.longe&&e.type==='pointerup'&&e.timeStamp-toque.t<600)toca(e.clientX,e.clientY);else if(toque&&e.timeStamp-toque.u>90)vx=vy=0;toque=null;pinca=0};
  cv.addEventListener('pointerup',solta);cv.addEventListener('pointercancel',solta);
  cv.addEventListener('wheel',e=>{e.preventDefault();voo=null;kAlvo=lim(kAlvo*Math.exp(-e.deltaY*.0016),.8,30)},{passive:false});
  cv.addEventListener('keydown',e=>{const m={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[e.key];if(m){e.preventDefault();gira(...m)}else if(e.key==='Enter'){const p=proj.translate(),r=cv.getBoundingClientRect();toca(p[0]+r.left,p[1]+r.top)}else if(e.key==='+')$('gMais').click();else if(e.key==='-')$('gMenos').click()});
  $('gMais').onclick=()=>{voo=null;kAlvo=lim(kAlvo*1.7,.8,30)};$('gMenos').onclick=()=>{voo=null;kAlvo=lim(kAlvo/1.7,.8,30)};
  $('gX').onclick=fecha;new ResizeObserver(()=>{if(aberto)mede()}).observe(cv);
  $('gFicha').addEventListener('click',e=>{const w=e.target.closest('[data-w]');if(w)return palavra(w);const b=e.target.closest('button');if(b?.dataset.c)vaiCidade(cid[b.dataset.c]);else if(b?.dataset.p)vaiPais(b.dataset.p)});
  const q=$('gQ'),res=$('gRes');
  q.oninput=()=>{const t=norma(q.value.trim());if(!pronto||t.length<2){res.hidden=true;return}
    const nota=n=>n===t?3:n.startsWith(t)?2:(' '+n).includes(' '+t)?1:0,l=[];
    for(const id in info){const s=nota(norma(info[id].n));if(s)l.push({s:s+.5,v:1e12,id})}
    cid.forEach((c,i)=>{if(c.t===3)return;const s=nota(c.b);if(s)l.push({s,v:c.v,i})});
    l.sort((a,b)=>b.s-a.s||b.v-a.v);res.hidden=false;
    res.innerHTML=l.slice(0,7).map(o=>o.id?`<button data-p="${esc(o.id)}">${esc(info[o.id].n)}<small>País ou território</small></button>`:`<button data-c="${o.i}">${esc(cid[o.i].n)}<small>${esc([cid[o.i].e,info[cid[o.i].p]?.n].filter(Boolean).join(', '))}</small></button>`).join('')||'<p>Não achei esse lugar no mapa.</p>'};
  const escolheu=b=>{res.hidden=true;q.value='';q.blur();b.dataset.p?vaiPais(b.dataset.p):vaiCidade(cid[b.dataset.c])};
  res.onclick=e=>{const b=e.target.closest('button');if(b)escolheu(b)};
  q.onkeydown=e=>{if(e.key==='Enter'){const b=res.querySelector('button');if(b&&!res.hidden)escolheu(b)}else if(e.key==='Escape')res.hidden=true};
  cv.addEventListener('pointerdown',()=>{res.hidden=true;q.blur()});
}
function toca(X,Y){
  const r=cv.getBoundingClientRect(),x=X-r.left,y=Y-r.top;posiciona();const o=proj.translate();if(Math.hypot(x-o[0],y-o[1])>raio()){fecha();return}
  const ll=proj.invert([x,y]);let c=null,m=26;for(const v of visiveis){if(D.geoDistance([v.lon,v.lat],[lon,lat])>1.5)continue;const p=proj([v.lon,v.lat]),d=Math.hypot(p[0]-x,p[1]-y);if(d<m){m=d;c=v}}
  c??=caixas.find(q=>x>q[0]&&x<q[2]&&y>q[1]-4&&y<q[3]+4)?.[4]; // tocou no nome
for(const v of cid){if(v.v<1e6)break;if(v===c||D.geoDistance([v.lon,v.lat],ll)*raio()>24)continue;const p=proj([v.lon,v.lat]),d=Math.hypot(p[0]-x,p[1]-y)+5;if(d<m){m=d;c=v}} // cidade importante bem perto, mesmo sem pontinho
  if(c)return mostra(deCidade(c),[c.lon,c.lat]);
  const f=alto.paises.find(f=>D.geoContains(f,ll));if(f)return mostra(dePais(f.id),ll);
  const s=mares.find(f=>D.geoContains(f,ll));mostra(deMar(s?.id||'Oceano'),ll);
}
const vaiCidade=c=>mostra({...deCidade(c),zoom:c.pop>1e6||c.t===1?1.8:4},[c.lon,c.lat]);
function vaiPais(id){const f=alto.paises.find(f=>f.id===id),o=f.geometry.type==='MultiPolygon'?f.geometry.coordinates.map(c=>({type:'Polygon',coordinates:c})).sort((a,b)=>D.geoArea(b)-D.geoArea(a))[0]:f.geometry,r=Math.sqrt(D.geoArea(o));mostra({...dePais(id),zoom:lim(.75/r,1,7)},D.geoCentroid(o))}
/* o que se sabe de cada lugar */
const num=n=>n>=1e9?(n/1e9).toFixed(1).replace('.',',')+' bilhões':n>=1.95e6?(n/1e6).toFixed(n<2e7?1:0).replace('.',',').replace(',0','')+' milhões':n>=1e6?(n/1e6).toFixed(1).replace('.',',').replace(',0','')+' milhão':n>=1e4?Math.round(n/1e3)+' mil':n.toLocaleString('pt-BR');
const junta=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l.at(-1);
function dePais(id){const i=info[id],ant=id==='ATA';return{chave:'p:'+id,pais:id,nome:i.n,tipo:ant?'Continente':i.s&&i.s!==i.n?'Território ligado a '+i.s:/Disputed|Indeterminate/.test(i.t)?'Território com situação em disputa':'País',linhas:[
  ['População',ant?'Não tem moradores fixos, só pesquisadores que passam um tempo lá.':`Cerca de ${num(i.p)} de pessoas`.replace(/(mil|\d) de pessoas/,'$1 pessoas')+` (estimativa de ${i.y})`],
  ['Onde fica',ant?'No extremo sul do planeta, em volta do polo Sul.':`${i.r[0].toUpperCase()+i.r.slice(1)}.`+(i.b.length?` Faz fronteira com ${junta(i.b)}.`:' Não tem fronteira por terra com outro país.')],
  ...(i.c.length?[[i.c.length>1?'Capitais':'Capital',junta(i.c)]]:[]),...(i.a?[['Área',i.a.toLocaleString('pt-BR')+' km²']]:[])],cidades:cid.filter(c=>c.p===id&&c.t!==3&&c.pop>0).slice(0,8),ped:`${i.n}${ant?'':', '+i.r}`}}
function deCidade(c){const i=info[c.p]||{n:'',r:''},est=c.t===3;return{chave:'c:'+c.n+':'+c.p+':'+c.e,pais:c.p,nome:c.n,tipo:est?'Estação de pesquisa':c.t===1?'Capital do país':c.t===2?'Cidade, capital da sua região':'Cidade',linhas:[
  ['País',i.n],...(c.pop>0&&!est?[['População',`Cerca de ${num(c.pop)} de pessoas`.replace(/(mil|\d) de pessoas/,'$1 pessoas')+(c.pop>1e6?', contando os arredores':'')]]:[]),
  ['Onde fica',[c.e&&norma(c.e)!==norma(c.n)?c.e:'',i.n,i.r].filter(Boolean).join(', ')+'.']],ped:`a cidade de ${c.n} (${[c.e,i.n].filter(Boolean).join(', ')})`,pronto:c.pop>5e5||c.t===1?PRONTO[c.n]:null}}
function deMar(n){return{chave:'m:'+n,nome:n,tipo:/^Oceano/.test(n)?'Oceano':'Mar',linhas:[['População','Ninguém mora aqui, só os animais e as plantas do mar.']],ped:n}}
let vez=0,ctl=null;
const toca1=t=>String(t).split(/(\s+)/).map(p=>/[\p{L}]{2,}/u.test(p)?p.replace(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/u,m=>`\u0001${m}\u0002`):p).map(p=>esc(p).replace('\u0001','<span data-w>').replace('\u0002','</span>')).join('');
function mostra(l,ll){
  sel=l;ponto=ll;const minha=++vez;ctl?.abort();vx=vy=0;
  $('gNome').textContent=l.nome;$('gTipo').textContent=l.tipo;$('gLinhas').innerHTML=l.linhas.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${toca1(b)}</dd>`).join('');
  $('gLiga').innerHTML=l.cidades?.length?'<h3>Cidades</h3>'+l.cidades.map(c=>`<button data-c="${cid.indexOf(c)}">${esc(c.n)}</button>`).join(''):l.chave[0]==='c'&&info[l.pais]?`<button data-p="${esc(l.pais)}">Ver o país: ${esc(info[l.pais].n)}</button>`:'';
  $('gPal').hidden=true;$('gFicha').hidden=false;$('gFicha').scrollTop=0;$('gDica').hidden=true;
  let d0=[lon,lat],i=D.geoInterpolate(d0,ll);voo={t:performance.now(),d:900,i,k0:Math.log(k),k1:Math.log(Math.max(k,l.zoom||1.25))};kAlvo=k;
  conta(l,minha);
}
const ERRO=c=>({not_granted:'Para eu contar sobre os lugares, é preciso permitir o uso do Claude nesta página. Feche e abra os cadernos de novo e toque em “Permitir”.',rate_limited:'Muitas perguntas agora. Espere um pouco e toque no lugar de novo.',session_expired:'Entre de novo na sua conta do Claude para continuar.'}[c]||'Não consegui buscar isso agora. Veja a internet e toque de novo.');
async function conta(l,minha){
  const el=$('gTexto'),tx=ls.get('globo:textos'),t=l.pronto||tx[l.chave];if(t){el.innerHTML=toca1(t);return}
  el.innerHTML='<i class="esp">Pensando…</i>';
  if(window.FONTE){try{const t=await FONTE.lugar(l,ponto,info[l.pais]?.n);if(!t)throw 0;const n=ls.get('globo:textos');n[l.chave]=t;ls.set('globo:textos',n);if(minha===vez)el.innerHTML=toca1(t)}catch{if(minha===vez)el.innerHTML=`<i class="esp">${navigator.onLine?'Não achei a história deste lugar na Wikipédia.':'Precisa de internet para contar sobre este lugar.'}</i>`}return}
  try{const s=await perguntar();if(!s)throw{code:'sem'};if(minha!==vez)return;ctl=new AbortController();
    const r=await s(`Conte por que este lugar é conhecido: ${l.ped}.\nEscreva em português do Brasil, para um estudante do ensino fundamental: 3 ou 4 frases curtas e corretas, no máximo 70 palavras, com o que o lugar tem de mais marcante (natureza, história, cultura, comida ou economia). Não diga o número de habitantes. Se for um lugar pouco famoso, conte o que se sabe com segurança dele ou da região onde fica, sem inventar. Responda só com o texto corrido, sem título, listas ou símbolos de formatação.`,{effort:'low',signal:ctl.signal,cache:{gcTime:864e5},onText:({text})=>{if(minha===vez)el.innerHTML=toca1(text)}});
    const n=ls.get('globo:textos');n[l.chave]=r.text;ls.set('globo:textos',n);if(minha===vez)el.innerHTML=toca1(r.text)
  }catch(e){if(minha===vez&&e?.code!=='cancelled')el.innerHTML=`<i class="esp">${esc(ERRO(e?.code))}</i>`}
}
let vezP=0,ctlP=null;
async function palavra(w){
  const p=w.textContent,fr=w.parentElement.textContent,minha=++vezP;ctlP?.abort();$('gFicha').querySelectorAll('.on').forEach(x=>x.classList.remove('on'));w.classList.add('on');
  $('gPalT').textContent=p[0].toUpperCase()+p.slice(1);$('gPal').hidden=false;const el=$('gPalD'),mostraD=t=>{if(minha===vezP){el.textContent=t;$('gPal').scrollIntoView({block:'nearest'})}};
  const ch=norma(p),sal=ls.get('globo:palavras'),g=GLOS[ch]||sal[ch+'|'+sel.chave];if(g)return mostraD(g);
  mostraD('Procurando…');
  if(window.FONTE){try{const t=await FONTE.palavra(p);if(!t)throw 0;const n=ls.get('globo:palavras');n[ch+'|'+sel.chave]=t;ls.set('globo:palavras',n);mostraD(t)}catch{mostraD(navigator.onLine?'Não achei essa palavra no dicionário.':'Precisa de internet para procurar essa palavra.')}return}
  try{const s=await perguntar();if(!s)throw{code:'sem'};if(minha!==vezP)return;ctlP=new AbortController();
    const r=await s(`Explique o que significa “${p}” neste texto sobre ${sel.ped}:\n“${fr.slice(0,900)}”\nResponda em português do Brasil, em uma ou duas frases bem simples, como um dicionário para estudantes. Se for nome de pessoa, lugar ou coisa, diga o que é. Responda só com a explicação, sem repetir a palavra como título e sem formatação.`,{effort:'low',signal:ctlP.signal,onText:({text})=>mostraD(text)});
    const n=ls.get('globo:palavras');n[ch+'|'+sel.chave]=r.text;ls.set('globo:palavras',n);mostraD(r.text)
  }catch(e){if(e?.code!=='cancelled')mostraD(ERRO(e?.code))}
}
function fecha(){vez++;ctl?.abort();ctlP?.abort();sel=ponto=null;$('gFicha').hidden=true;sujo=true}
return{async abre(pede){perguntar=pede;aberto=true;if(!cv){cv=$('gCv');cx=cv.getContext('2d');liga()}mede();
    if(!pronto){try{await carrega();try{preparaGl()}catch(e){console.warn(e);gl=null}}catch{$('gDica').textContent='Não consegui carregar o mapa. Volte e abra de novo.';return}$('gDica').textContent='Gire e toque numa cidade, num país ou no mar'}
    if(aberto){ultimo=0;sujo=true;requestAnimationFrame(passo)}},
  sai(){aberto=false;if(cv)fecha()}};
})();
