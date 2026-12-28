'use strict';
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,Z=n=>String(n).padStart(2,'0'),rnd=n=>Math.floor(Math.random()*n);
const M='#b9a2ff',A='#93b4ff',C='#7fd6ff',R='#f97386',T='#ece7f8',N='#0d0b16';
const HORARIO=['agujero-negro','medusa','luna','rosa','mandala','carro','ojo','medusa','tunel','galaxia','calavera','buho-fumando'];
const FONDOS={'agujero-negro':'Agujero negro',medusa:'Medusa',luna:'Luna',rosa:'Rosa',mandala:'Mandala',carro:'Carro',ojo:'Ojo',tunel:'Túnel',galaxia:'Galaxia',calavera:'Calavera','buho-fumando':'Búho'};
const E={cpu:18,bat:82,h:new Date().getHours(),horaMia:false,clima:'sol',ws:0,tab:0,fondo:'',cerrado:true,ultimo:Date.now()};
const guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};

/* Dibujos: los mismos cuadritos que en mi barra */
function lienzo(c,w,h,p){const k=Math.min(3,Math.ceil(devicePixelRatio||1));c.width=w*p*k;c.height=h*p*k;c.style.width=w*p+'px';c.style.height=h*p+'px';const x=c.getContext('2d');x.scale(k,k);return x}
function pinta(x,filas,col,p,ox=0,oy=0,parpado){filas.forEach((f,j)=>{for(let i=0;i<f.length;i++){const c=f[i];if(c==='.')continue;x.fillStyle=col[c]||col['#'];x.fillRect((ox+i)*p,(oy+j)*p,p+.3,p+.3);if(c==='-'){x.fillStyle=parpado;x.fillRect((ox+i)*p,(oy+j)*p+p*.5,p+.3,Math.max(1,p*.3))}}})}
const GATO={sit:["#......#..","##....##..","########..","#o####o#..","########..",".######..#",".#######.#",".########.",".##.##.##."],blink:["#......#..","##....##..","########..","#-####-#..","########..",".######..#",".#######.#",".########.",".##.##.##."],sleep:["..........","..........","..........","#......#..","##....##..","########.#","#-####-###","#########.",".########."],run0:["......#.#.","......####","#.....#o##",".#######..",".#######..",".######...","#.#...#.#.","#.....#...",".........."],run1:["......#.#.","......####",".#....#o##","#.#######.","..#######.","..######..","..#.#.#.#.","..#.#.#.#.",".........."],dance0:["#......#..","##....##..","########..","#-####-#..","########.#","########.#",".#######..",".########.",".##.##.##."],dance1:["#......#..","##....##..","########..","#-####-#..","########..",".#########","#########.",".########.",".##.##.##."]};
function buhoFilas(ojos,mira,alas){const f=["..#........#..","..##......##..",".############.",".#eee####eee#.",".#eee#bb#eee#.",".#eee####eee#.",".############."];
 if(alas){f[5]="w#eee####eee#w";f[6]="ww##########ww";f.push(".w.#fvffvf#.w.","...#ffffff#...","...#fvffvf#...","...#ffffff#...")}else f.push(".ww#fvffvf#ww.",".ww#ffffff#ww.",".ww#fvffvf#ww.","..w#ffffff#w..");f.push("....bb..bb....");
 const pu=mira<0?0:mira>0?2:1,l=y=>[0,1,2].map(i=>y&&i===pu?'p':'e').join('');for(const c of[2,9])for(let r=3;r<6;r++){const v=ojos==='no'?(r===4?'---':'###'):ojos==='sueño'&&r===3?'###':l(r===4);f[r]=f[r].slice(0,c)+v+f[r].slice(c+3)}return f}
const BUHO={'#':M,w:A,f:T,v:M,e:'#ffd27a',p:'#10141a',b:'#f2a65a','-':M};
const PARAGUAS=["......cc......","...cccccccc...",".cccccccccccc.","cc.cc.cc.cc.cc","......h.......","......h......."];
const PECERA=["...gggggggg...","....g....g....","...g......g...","..g........g..",".g..........g.","g............g","g............g","g............g","g............g",".g..........g.","..g........g..","...gggggggg...","..gggggggggg.."];
const LOGO=[".##.......##....",".#k#.....#k#....",".#kk#####kk#....","#d#d#####d#d#...","#############...","#EEh#####EEh#...","#EEE#####EEE#...","#EEE##n##EEE#...","#ww#######ww#...","#wwwwwwcccccccco",".#wwwwwwww#.....","..########......"];
const LOGOC={'#':'#8a7a68',d:'#4a3f35',k:'#c98f7f',w:'#d9cfc2',E:'#0d0d10',h:'#f4f4f4',n:'#3a2a25',c:'#f2efe8',o:'#ff6a2a','-':'#8a7a68'};
function conejoFilas(a){const f=(a==='duerme'||a==='triste'?[".............","##.........##","#p##.....##p#",".#p##...##p#.","..#p#...#p#.."]:["..###...###..","..#p#...#p#..","..#p#...#p#..","..#p#...#p#..","..###...###.."]).concat([".###########.","#############","#############","#c####n####c#","#############",".###########.","..#########..",".##fffffff##.",".##fffffff##.","..##.....##.."]);
 const o=a==='duerme'||a==='baila'||a==='pestaña'?'--':'EE';for(const c of[2,9]){f[7]=f[7].slice(0,c)+o+f[7].slice(c+2);if(a==='triste')f[8]=f[8].slice(0,c)+'t'+f[8].slice(c+1)}return f}
const CONEJO={'#':'#f4ece6',f:'#fff',p:'#f5a3c0',c:'#f7b8cf',n:'#e86a92',E:'#2a1f2b',t:'#8fc8ff','-':'#f4ece6'};

/* Tamaños */
let xG,xB,xP,xL,xC,xV,xT,xW,pg,pb,pl,ancho;
function mide(){ancho=innerWidth<=700?58:76;pg=Math.floor(ancho/11);pb=Math.floor(ancho/15);pl=Math.floor(ancho/17);
 xL=lienzo($('#logo canvas'),16,18,pl);xG=lienzo($('#gato canvas'),10,12,pg);xB=lienzo($('#buho canvas'),1,1,ancho-4);xP=lienzo($('#pez canvas'),14,13,pb);xC=lienzo($('#conejo'),13,15,innerHeight<700?7:10);xV=lienzo($('#vuela'),14,12,5);xT=lienzo($('.posado'),14,12,4);
 const l=$('#lluvia');l.width=ancho;l.height=innerHeight;xW=l.getContext('2d')}

/* Mascotas */
let tic=0,pata=0,parG=0,parB=0,parC=0,mira=0,aletea=0,pezX=5,dir=1,burb=[],gotas=[],salto=0,duermeBuho=false,animo='duerme',fumada=0;
const flota=(id,s)=>{const i=$(id+' i');if(i.classList.contains('fijo'))return;i.className='';i.textContent=s;void i.offsetWidth;i.className='sube'};
const bajo=()=>E.bat<20;
function gato(){const c=$('#gato canvas'),ritmo=Musica.toca?Math.floor(Musica.pos/4):0,corre=E.cpu>=40;
 const a=corre?(pata%2?'run1':'run0'):Musica.toca&&!bajo()?(ritmo%2?'dance1':'dance0'):!bajo()&&Date.now()-E.ultimo>45000?'sleep':parG>0?'blink':'sit';
 const cue=a==='sleep'?6:corre?3:4,buf=E.clima==='nieve',cal=E.clima==='calor'&&!corre,bote=a.startsWith('dance')&&Musica.pos%4<1.6?1:0;
 xG.clearRect(0,0,999,999);const oy=3-Math.min(3,salto+bote);
 pinta(xG,GATO[a],{'#':M,o:N,'-':M},pg,0,oy,N);
 if(buf){GATO[a][cue].split('').forEach((q,i)=>{if(q!=='.'){xG.fillStyle='#e0607e';xG.fillRect(i*pg,(oy+cue)*pg,pg+.3,pg+.3)}});if(a==='sit'||a==='blink'){xG.fillRect(pg,(oy+5)*pg,pg,pg*2)}}
 if(cal){xG.fillStyle='#8fc8ff';xG.fillRect(8*pg,(oy+1)*pg,pg,pg*2)}
 c.style.transform=(a.startsWith('dance')&&!quieto?`rotate(${ritmo%2?8:-8}deg)`:'')+(cal?' scale(1.1,.8)':'');
 const i=$('#gato i');if(bajo()&&!corre){if(!i.classList.contains('fijo')){i.textContent='!';i.className='fijo'}}else if(i.classList.contains('fijo')){i.className='';i.textContent=''}
 return a}
const deNoche=()=>E.h>=20||E.h<6;
function ojosB(){return parB>0||(duermeBuho&&!aletea)?'no':aletea||deNoche()||Musica.toca||E.cpu>=40?'si':'sueño'}
function buho(){const W=ancho-4,suena=Musica.toca,llueve=E.clima==='lluvia',p=suena||llueve?Math.max(3,pb-1):pb,f=buhoFilas(ojosB(),mira,aletea%2===1);xB.clearRect(0,0,999,999);
 const ox=Math.round((W-14*p)/2)/p,oy=Math.round((W-12*p)/2)/p+(llueve?2:0)-(suena&&Math.floor(Musica.pos/4)%2?1:0);pinta(xB,f,BUHO,p,ox,oy,'#10141a');
 if(llueve)pinta(xB,PARAGUAS,{c:C,h:'#6b5a48'},p,ox,oy-5);
 if(suena){const r=W/2-2.500;for(const[k,v]of[['#2c2641',1],[C,Musica.pos/Musica.total]]){xB.beginPath();xB.strokeStyle=k;xB.lineWidth=3.500;xB.lineCap='round';xB.arc(W/2,W/2,r,-Math.PI/2,-Math.PI/2+Math.PI*2*v);xB.stroke()}}
 pinta((xT.clearRect(0,0,99,99),xT),f,BUHO,4,0,0,'#10141a')}
const dentro=r=>[PECERA[r].indexOf('g')+1,PECERA[r].lastIndexOf('g')-1];
function pez(){const filas=Math.max(1,Math.round(E.bat/100*9)),top=11-filas,y=filas<3?8:Math.min(8,top+Math.floor((8-top)/2)),b=bajo();
 if(!b&&tic%6===0){let a=0,z=13;for(let r=y;r<y+3;r++){const[l,q]=dentro(r);a=Math.max(a,l);z=Math.min(z,q-4)}if(pezX+dir<a||pezX+dir>z||Math.random()<.05)dir=-dir;pezX=Math.max(a,Math.min(z,pezX+dir))}
 if(tic%4===0)burb=burb.map(q=>({x:q.x,y:q.y-1})).filter(q=>q.y>=top);if(!b&&tic%2===0&&Math.random()<.06)burb.push({x:dir>0?pezX+5:pezX-1,y});
 const p=pb;xP.clearRect(0,0,999,999);xP.fillStyle=b?'rgb(249 115 134/.4)':'rgb(185 162 255/.35)';for(let j=top;j<=10;j++){const[l,r]=dentro(j);for(let i=l;i<=r;i++)if(j!==top||(i+(tic>>3))%4)xP.fillRect(i*p,j*p,p,p)}
 pinta(xP,PECERA,{g:'#8a80a6'},p);["f.ff.","fffef","f.ff."].forEach((f,j)=>{for(let i=0;i<5;i++){const c=f[dir>0?i:4-i];if(c!=='.'){xP.fillStyle=c==='e'?'#10141a':'#ff9f5a';xP.fillRect((pezX+i)*p,(y+j)*p,p+.3,p+.3)}}});
 xP.fillStyle='rgb(236 231 248/.8)';for(const q of burb)xP.fillRect(q.x*p+p/4,q.y*p+p/4,p/2,p/2)}
function logo(){const p=pl,cierra=parC>0,f=LOGO.map((r,i)=>cierra&&i>4&&i<8?r.replace(/E|h/g,i===6?'-':'#'):r);xL.clearRect(0,0,999,999);pinta(xL,f,{...LOGOC,o:fumada||tic%14<4?'#ffb347':'#ff6a2a'},p,0,6,'#0d0d10');
 const t=tic>>1,n=fumada?7:3;for(let i=0;i<n;i++){const e=(t+i*Math.floor(14/n))%14,x=Math.min(15,Math.max(9,15-(e>>2)+Math.round(Math.sin((t+i*3)/2.2)*1.2))),y=8-e*.9;if(y<-5)continue;xL.globalAlpha=Math.max(0,.7-e/14);xL.fillStyle='#c8c8d0';xL.fillRect(x*p,(6+y)*p,p*(fumada&&e>5?2:1),p)}xL.globalAlpha=1}
function conejo(){const p=innerHeight<700?7:10;xC.clearRect(0,0,999,999);pinta(xC,conejoFilas(animo==='despierto'&&parC>0?'pestaña':animo),CONEJO,p,0,0,'#2a1f2b')}
function clima(){xW.clearRect(0,0,ancho,innerHeight);const nieva=E.clima==='nieve';if(!nieva&&E.clima!=='lluvia')return;if(!gotas.length)gotas=Array.from({length:34},()=>({x:Math.random(),y:Math.random(),v:.6+Math.random()*.8,p:Math.random()*6}));
 for(const g of gotas){g.y+=(nieva?.005:.024)*g.v;if(nieva)g.x+=Math.sin(tic/6+g.p)*.006;if(g.y>1){g.y=0;g.x=Math.random()}xW.fillStyle=nieva?'rgb(240 246 255/.85)':'rgb(130 190 255/.6)';xW.fillRect(g.x*(ancho-4),g.y*innerHeight,nieva?4:2,nieva?4:11)}}
function paso(){if(document.hidden)return;tic++;
 if(parG>0)parG--;else if(Math.random()<.02)parG=2;if(parB>0)parB--;else if(Math.random()<.018)parB=3;if(parC>0)parC--;else if(Math.random()<.02)parC=2;
 if(aletea)aletea--;if(salto)salto--;if(fumada)fumada--;if(E.cpu>=40&&(E.cpu>70||tic%2))pata++;
 if(Musica.toca)mira=Math.floor(Musica.pos/4)%2?-1:1;else if(tic%(deNoche()?22:60)===0)mira=rnd(3)-1;
 if(E.cerrado){conejo();return}gato();buho();pez();logo();clima();
 if(Musica.toca&&tic%20===0)flota('#buho',Math.random()<.5?'♪':'♫')}

/* Música propia: tres cancioncitas hechas con código */
const CANCIONES=[
 {t:'Medusa de neón',a:'Los Desvelados',bpm:92,ac:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],mel:[12,-1,7,-1,-1,4,-1,7,-1,12,-1,-1,7,-1,4,-1],l:['La ciudad se quedó sin luz','y tú seguías brillando','bajé la voz, bajó el azul','medusa, sigue nadando'],c:['#2a1a5e','#b9a2ff','#7fd6ff']},
 {t:'Cable suelto',a:'Gato Mil Usos',bpm:112,ac:[[50,53,57],[58,62,65],[53,57,60],[48,52,55]],mel:[0,-1,12,-1,7,-1,12,3,-1,3,7,-1,12,-1,7,-1],l:['Moví un cable y no prendió','moví el otro y ya quedó','no le pregunten por qué','a las tres siempre jaló'],c:['#0e4d66','#ffb86a','#f97386']},
 {t:'Tres de la mañana',a:'Búho y Compañía',bpm:78,ac:[[52,55,59],[48,52,55],[55,59,62],[50,54,57]],mel:[7,-1,-1,3,-1,-1,7,-1,12,-1,-1,-1,7,-1,-1,-1],l:['Un ratito más y ya','dije a las once y cuarto','ahora canta el gallo allá','y yo sigo en el cuarto'],c:['#26407f','#ffd27a','#b9a2ff']}];
const tapa=i=>{const[a,b,c]=CANCIONES[i].c;return[`<svg viewBox="0 0 100 100"><path fill="${a}" d="M0 0h100v100H0z"/><path fill="${b}" d="M20 48a30 30 0 0 1 60 0z"/><path d="M28 48q-7 18 2 38M42 48q7 20-2 42M58 48q-7 20 2 42M72 48q7 18-2 38" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/></svg>`,`<svg viewBox="0 0 100 100"><path fill="${a}" d="M0 0h100v100H0z"/><path d="M-5 72C30 90 20 20 52 40S60 80 84 28" fill="none" stroke="${b}" stroke-width="9"/><path d="m76 34 16-20 8 12z" fill="${c}"/><circle cx="24" cy="26" r="9" fill="${c}"/></svg>`,`<svg viewBox="0 0 100 100"><path fill="${a}" d="M0 0h100v100H0z"/><circle cx="68" cy="32" r="18" fill="${b}"/><path d="M0 100V62h24V48h22v20h20V56h18v14h16v30z" fill="#0d0b16"/><path d="M30 56h6v6h-6zM72 64h6v6h-6z" fill="${c}"/></svg>`][i]};
const Musica={i:0,pos:0,total:256,toca:false,ctx:null,prox:0,cola:[],dormir:0,
 seg:n=>{const s=Math.floor(n*15/CANCIONES[Musica.i].bpm);return Math.floor(s/60)+':'+Z(s%60)},
 inicia(){try{if(!this.ctx){const X=window.AudioContext||window.webkitAudioContext;this.ctx=new X;this.vol=this.ctx.createGain();const k=this.ctx.createDynamicsCompressor();this.vol.connect(k).connect(this.ctx.destination);const b=this.ruido=this.ctx.createBuffer(1,4000,this.ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<4000;i++)d[i]=(Math.random()*2-1)*(1-i/4000)}this.ctx.resume()}catch{this.ctx=null}},
 play(){this.inicia();this.toca=true;duermeBuho=false;this.dormir=0;if(this.ctx){this.vol.gain.cancelScheduledValues(0);this.vol.gain.value=.32}this.sig=Math.ceil(this.pos);this.prox=this.ahora()+.06;this.reloj0=this.ahora()+.06-(this.sig)*this.paso();clearInterval(this.iv);this.iv=setInterval(()=>this.agenda(),30);muestraMusica()},
 pausa(){this.toca=false;clearInterval(this.iv);if(this.ctx)this.vol.gain.setTargetAtTime(0,this.ctx.currentTime,.03);this.dormir=0;muestraMusica()},
 ahora(){return this.ctx?this.ctx.currentTime:performance.now()/1000},paso(){return 15/CANCIONES[this.i].bpm},
 cambia(d){const s=this.toca;if(s)this.pausa();this.i=(this.i+d+3)%3;this.pos=0;if(s)setTimeout(()=>this.play(),120);muestraMusica()},
 nota(t,f,d,g,tipo,corte){const c=this.ctx,o=c.createOscillator(),v=c.createGain(),l=c.createBiquadFilter();o.type=tipo;o.frequency.value=f;l.frequency.value=corte;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(l).connect(v).connect(this.vol);o.start(t);o.stop(t+d+.02);return o},
 agenda(){const n=this.ahora();this.pos=Math.max(0,(n-this.reloj0)/this.paso());if(this.pos>=this.total){this.cambia(1);return}
  if(this.dormir&&n>this.dormir){this.pausa();duermeBuho=true;aviso('Dulces sueños','La música se apagó sola y el búho se quedó dormido.',false);return}
  while(this.prox<n+.16&&this.sig<this.total){if(this.ctx)this.suena(this.sig,this.prox);this.sig++;this.prox+=this.paso()}},
 suena(s,t){const k=CANCIONES[this.i],ac=k.ac[(s>>4)%4],z=s%16,hz=m=>440*2**((m-69)/12),p=this.paso();
  if(z%8===0||z===10){const o=this.nota(t,130,.22,.9,'sine',900);o.frequency.exponentialRampToValueAtTime(42,t+.13)}
  if((z%4===2&&s>=32)||z%8===4){const b=this.ctx.createBufferSource(),v=this.ctx.createGain(),h=this.ctx.createBiquadFilter();b.buffer=this.ruido;h.type='highpass';h.frequency.value=z%8===4?1600:7000;v.gain.value=z%8===4?.3:.12;b.connect(h).connect(v).connect(this.vol);b.start(t)}
  if(z%4===0||z===14)this.nota(t,hz(ac[0]-12),p*3.200,.5,'triangle',700);
  if(z===0)for(const m of ac)this.nota(t,hz(m),p*15,.12,'sawtooth',850);
  const m=k.mel[z];if(m>=0&&s>=32&&!(s>=192&&s<208))this.nota(t,hz(ac[0]+12+m),p*2.600,.13,'square',2200)}};
const PLAY='<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>',PAUSA='<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="4"/></svg>';
function muestraMusica(){const k=CANCIONES[Musica.i];$('#tarjeta .tapa').innerHTML=tapa(Musica.i);$('#tarjeta .t').textContent=k.t;$('#tarjeta .a').textContent=k.a;$$('.play').forEach(b=>b.innerHTML=Musica.toca?PAUSA:PLAY);$('#toca').textContent=Musica.toca?'Pausar':'Música';avanza();if(E.tab<2)hoja()}
function avanza(){$('.avance i').style.width=Musica.pos/Musica.total*100+'%';$('.tiempo').textContent=Musica.seg(Musica.pos)+' / '+Musica.seg(256);$('.dormir').textContent=Musica.dormir?Math.max(0,Math.ceil(Musica.dormir-Musica.ahora()))+' s':'Dormir';
 const l=$$('.letra li');if(l.length){const n=Musica.pos<32?-1:Math.floor((Musica.pos-32)/16)%4;l.forEach((e,i)=>e.classList.toggle('ya',i===n))}}
let ocultaT;function tarjeta(si=true){const t=$('#tarjeta');clearTimeout(ocultaT);t.classList.toggle('va',si);t.inert=!si;if(si)ocultaT=setTimeout(()=>{if(t.matches(':hover,:focus-within'))tarjeta();else tarjeta(false)},9000)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Musica.toca)Musica.pausa();const v=$('#video');if(!document.hidden&&v.src&&!quieto)v.play().catch(()=>{})});

/* El búho que trae los mensajes */
const RECADOS=[['El búho','¿Ya dormiste? Yo tampoco.'],['El gato','Se cayó un vaso. Yo no fui.'],['El pez','¿Me conectas tantito el cargador?'],['El conejo','Todo tranquilo en la entrada.'],['La compu','Guardé tus cambios. De nada.']];let rec=0,avT,vuelo;
function vuela(fin){const v=$('#vuela'),d=$('#buho').getBoundingClientRect(),a=$('#aviso'),x1=a.offsetLeft+16,y1=a.offsetTop-52,t0=performance.now();if(quieto){fin();return}cancelAnimationFrame(vuelo);v.style.visibility='visible';let ya=0;
 (function f(n){const t=Math.min(1,(n-t0)/1100),e=t<.5?2*t*t:1-(2-2*t)**2/2,x=d.left+(x1-d.left)*e,y=d.top+(y1-d.top)*e-Math.sin(t*Math.PI)*60;v.style.transform=`translate(${x}px,${y}px)`;xV.clearRect(0,0,99,99);pinta(xV,buhoFilas('si',1,t<1&&Math.floor(n/90)%2),BUHO,5,0,0,N);if(t>.8&&!ya){ya=1;fin()}if(t<1)vuelo=requestAnimationFrame(f)})(t0)}
function aviso(t,m,con=true){const a=$('#aviso');clearTimeout(avT);a.classList.remove('va');const pon=()=>{a.innerHTML='<b></b><span></span>';a.firstChild.textContent=t;a.lastChild.textContent=m;a.classList.add('va');clearTimeout(avT);avT=setTimeout(()=>{a.classList.remove('va');$('#vuela').style.visibility='hidden'},4800)};if(con){salto=3;flota('#gato','!');duermeBuho=false;aletea=12;vuela(pon)}else pon()}

/* Fondo, hora y clima */
let foT;function fondo(n){if(n===E.fondo)return;E.fondo=n;$('#foto').src=`/escritorio/fondos/${n}.webp`;const v=$('#video');v.classList.remove('va');v.pause();clearTimeout(foT);
 if(!quieto&&!navigator.connection?.saveData)foT=setTimeout(()=>{v.src=`/escritorio/fondos/${n}.mp4`;v.onplaying=()=>v.classList.add('va');v.play().catch(()=>{})},350);
 $$('#galeria button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===n))}
const min=()=>Z(new Date().getMinutes()),doce=()=>E.h%12||12,fecha=o=>new Intl.DateTimeFormat('es-MX',o).format(new Date());
function reloj(){if(!E.horaMia){const h=new Date().getHours();if(h!==E.h){E.h=h;fondo(HORARIO[h>>1]);controles()}}const[a,b]=$$('#reloj b');a.textContent=Z(doce());b.textContent=min();$('#bloqueo .hora').textContent=doce()+':'+min();$('#bloqueo .fecha').textContent=fecha({weekday:'long',day:'numeric',month:'long'});$('#tira').textContent=fecha({weekday:'long',day:'numeric'})+(E.h<12?', mañana':E.h<19?', tarde':', noche')}
function controles(){for(const[k,v,t]of[['cpu',E.cpu,E.cpu+'%'],['bat',E.bat,E.bat+'%'],['hora',E.h,doce()+(E.h<12?' a. m.':' p. m.')]]){const i=$('#'+k);i.value=v;i.style.setProperty('--v',v/i.max*100+'%');$('#o-'+k).textContent=t;i.setAttribute('aria-valuetext',t)}$$('[data-clima]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.clima===E.clima));if(E.tab===2||E.tab===3||E.tab===0)hoja()}
function ponClima(c){E.clima=c;gotas=[];controles()}
$('#cpu').oninput=e=>{E.cpu=+e.target.value;controles()};$('#bat').oninput=e=>{const a=bajo();E.bat=+e.target.value;controles();if(!a&&bajo())aviso('El pez','Oye, se me está acabando el agua.')};
$('#hora').oninput=e=>{E.h=+e.target.value;E.horaMia=true;fondo(HORARIO[E.h>>1]);controles();reloj();if(E.h===0){aletea=16;salto=3;flota('#gato','★')}};
$$('[data-clima]').forEach(b=>b.onclick=()=>ponClima(b.dataset.clima));
$('#mensaje').onclick=()=>aviso(...RECADOS[rec++%RECADOS.length]);
$('#toca').onclick=()=>{Musica.toca?Musica.pausa():Musica.play();tarjeta()};
$('#gato').onclick=()=>{salto=3;$('#gato i').className='';flota('#gato','♥')};$('#buho').onclick=()=>{aletea=6;tarjeta(!$('#tarjeta').classList.contains('va'))};$('#pez').onclick=()=>{for(let i=0;i<5;i++)burb.push({x:4+rnd(6),y:9-rnd(4)});flota('#pez','♥')};

/* Panel de arriba */
const TABS=['Inicio','Música','Rendimiento','Clima','Tú'],CL={sol:['Despejado',22],lluvia:['Lluvia',14],nieve:['Nieve',1],calor:['Mucho calor',36]};
$('.pestanas').innerHTML=TABS.map((t,i)=>`<button role="tab" data-t="${i}">${t}</button>`).join('');
let tareas=lee('kai-tareas',[['Darle de comer al pez',true],['Apagar la compu antes de las tres',false]]),pomo={s:1500,va:false,fin:0};
const btnPlay=()=>`<button class="play" data-m="toca" aria-label="Tocar o pausar">${Musica.toca?PAUSA:PLAY}</button>`;
function cal(){const d=new Date(),h=d.getDate(),p=new Date(d.getFullYear(),d.getMonth(),1).getDay(),n=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return`<div class="caja cal"><h3>${fecha({month:'long',year:'numeric'})}</h3>${['dom','lun','mar','mié','jue','vie','sáb'].map(x=>`<span class="d">${x}</span>`).join('')}${'<span></span>'.repeat(p)}${Array.from({length:n},(_,i)=>`<span${i+1===h?' class="hoy"':''}>${i+1}</span>`).join('')}</div>`}
const aro=(t,v,k)=>`<div class="aro"><div style="--k:${k};--v:${v}%">${v}%</div>${t}</div>`;
function hoja(){const h=$('#hoja'),k=CANCIONES[Musica.i],[ct,cg]=CL[E.clima],n=E.tab;$$('.pestanas button').forEach((b,i)=>b.setAttribute('aria-selected',i===n));
 if(n===0)h.innerHTML=`<div class="inicio"><div class="caja r"><b>${Z(doce())}</b><b>${min()}</b></div>${cal()}<div class="caja mini"><div class="tapa">${tapa(Musica.i)}</div><b>${k.t}</b><span>${k.a}</span>${btnPlay()}</div></div>`;
 if(n===1)h.innerHTML=`<div class="letra"><div><div class="tapa">${tapa(Musica.i)}</div><h3>${k.t}</h3><p class="bajito">${k.a}, una banda que no existe</p></div><div><ol>${k.l.map(x=>`<li>${x}</li>`).join('')}</ol><div style="margin-top:20px">${btnPlay()}</div></div></div>`;
 if(n===2)h.innerHTML=`<div class="caja aros">${aro('Procesador',E.cpu,M)}${aro('Memoria',Math.min(96,38+Math.round(E.cpu*.4)),C)}${aro('Batería',E.bat,bajo()?R:A)}</div>`;
 if(n===3)h.innerHTML=`<div class="caja" style="text-align:center"><p class="temp">${cg}°</p><p>${ct}</p></div><div class="dias">${[1,2,3,4,5].map(i=>`<div class="caja"><b>${new Intl.DateTimeFormat('es-MX',{weekday:'short'}).format(Date.now()+i*864e5)}</b>${cg+[2,-1,1,-2,3][i-1]}°</div>`).join('')}</div>`;
 if(n===4){h.innerHTML=`<div class="tu"><div class="caja pomo"><h3>Pomodoro</h3><b id="pt"></b><div style="display:flex;gap:8px"><button class="chico lleno" id="pv"></button><button class="chico" id="pr">Reiniciar</button></div></div><div class="caja"><form class="nueva"><input maxlength="70" aria-label="Nueva tarea" placeholder="Anota una tarea"><button class="chico lleno">Agregar</button></form><ul class="lista"></ul></div></div>`;pintaPomo();pintaTareas();$('#pv').onclick=()=>{if(pomo.va)pomo.s=resta();else pomo.fin=Date.now()+pomo.s*1000;pomo.va=!pomo.va;pintaPomo()};$('#pr').onclick=()=>{pomo={s:1500,va:false,fin:0};pintaPomo()};$('.nueva').onsubmit=e=>{e.preventDefault();const i=$('.nueva input'),v=i.value.trim();if(v&&tareas.length<30){tareas.push([v,false]);i.value='';pintaTareas()}}}
 avanza()}
const resta=()=>Math.max(0,Math.round((pomo.fin-Date.now())/1000));
function pintaPomo(){const b=$('#pt');if(b){const s=pomo.va?resta():pomo.s;b.textContent=Z(s/60|0)+':'+Z(s%60);$('#pv').textContent=pomo.va?'Pausar':'Empezar'}}
function pintaTareas(){guarda('kai-tareas',tareas);const u=$('.lista');u.replaceChildren(...tareas.map((t,i)=>{const li=document.createElement('li'),l=document.createElement('label'),c=document.createElement('input'),s=document.createElement('span'),b=document.createElement('button');c.type='checkbox';c.checked=t[1];s.textContent=t[0];if(t[1])s.className='ya';c.onchange=()=>{t[1]=c.checked;if(t[1]){salto=3;flota('#gato','★')}pintaTareas()};b.type='button';b.setAttribute('aria-label','Borrar: '+t[0]);b.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';b.onclick=()=>{tareas.splice(i,1);pintaTareas()};l.append(c,s);li.append(l,b);return li}))}
$('.pestanas').onclick=e=>{const b=e.target.closest('[data-t]');if(b){E.tab=+b.dataset.t;hoja()}};
document.addEventListener('click',e=>{const m=e.target.closest('[data-m]')?.dataset.m;if(!m)return;if(m==='toca')Musica.toca?Musica.pausa():Musica.play();else Musica.cambia(m==='sigue'?1:-1);if(e.target.closest('#tarjeta'))tarjeta()},true);
$('.dormir').onclick=()=>{if(!Musica.toca)Musica.play();Musica.dormir=Musica.dormir?0:Musica.ahora()+10;avanza();tarjeta()};

/* Abrir y cerrar */
const LLAVES={panel:'#tira',menu:'#logo',salir:'#apagar'};
function abre(id,si){for(const k in LLAVES){const v=k===id&&(si??!$('#'+k).classList.contains('va'));$('#'+k).classList.toggle('va',v);$('#'+k).inert=!v;$(LLAVES[k]).setAttribute('aria-expanded',v);if(v&&k==='panel'){tarjeta(false);hoja()}}}
$('#tira').onclick=()=>abre('panel');$('#reloj').onclick=()=>abre('panel');$('#apagar').onclick=()=>abre('salir');
let picos=0,piT;$('#logo').onclick=()=>{clearTimeout(piT);piT=setTimeout(()=>picos=0,2500);if(++picos>=10){picos=0;fumada=40}abre('menu')};
document.addEventListener('pointerdown',e=>{E.ultimo=Date.now();if(!e.target.closest('#panel,.flota,#tira,.barra,#tarjeta'))abre(null)});
document.addEventListener('pointermove',()=>E.ultimo=Date.now());
document.addEventListener('keydown',e=>{E.ultimo=Date.now();if(e.key==='Escape'){for(const k in LLAVES)if($('#'+k).classList.contains('va')){const d=$('#'+k).contains(document.activeElement);abre(null);if(d)$(LLAVES[k]).focus();return}tarjeta(false)}});
function ws(n){E.ws=n;if(n){$('#aviso').classList.remove('va');cancelAnimationFrame(vuelo);$('#vuela').style.visibility='hidden'}$$('.ws').forEach((s,i)=>{s.classList.toggle('arriba',i<n);s.classList.toggle('abajo',i>n);s.inert=i!==n});$$('[data-ws]').forEach((b,i)=>i===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));if(n===1&&matchMedia('(pointer:fine)').matches)$('#orden').focus({preventScroll:true})}
$$('[data-ws]').forEach(b=>b.onclick=()=>{abre(null);ws(+b.dataset.ws)});
[['Juega con la compu',()=>ws(0)],['Terminal',()=>ws(1)],['Fondos',()=>ws(2)],['Así es de verdad',()=>ws(3)],['Música',()=>tarjeta()],['Pomodoro y tareas',()=>{E.tab=4;abre('panel',true)}],['Volver a la cuadra',()=>location.href='/']].forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{abre(null);f()};$('#menu').append(b)});
$('#galeria').innerHTML=Object.entries(FONDOS).map(([f,t])=>`<button data-f="${f}"><img loading="lazy" src="/escritorio/fondos/${f}.webp" alt="">${t}</button>`).join('');$('#galeria').onclick=e=>{const b=e.target.closest('[data-f]');if(b)fondo(b.dataset.f)};

/* Las fotos reales */
const REAL=[
 ['escritorio','El escritorio','Esta es mi pantalla sin nada abierto. No hay iconos regados: todo vive en la barra de la izquierda, y el fondo es una medusa hecha de letras que se mueve despacito.','Verlo aquí',()=>ws(0)],
 ['mascotas','Los que viven en la barra','El gato corre cuando el procesador trabaja y baila si hay música. El búho cuida las canciones y los mensajes. El agua del pez es la batería. Si afuera llueve, el búho abre su paraguas; si hace frío, el gato se pone bufanda.','Que llueva',()=>{ws(0);ponClima('lluvia')}],
 ['tarjeta','El búho y la canción','Cuando cambia la canción, el búho vuela y se para encima de esta tarjeta. El botón Dormir apaga la música solo, después de 15, 30, 45 o 60 minutos.','Poner música',()=>{ws(0);if(!Musica.toca)Musica.play();tarjeta()}],
 ['inicio','El panel de arriba','Se asoma desde la orilla de la pantalla. Trae la hora, el clima, el calendario y lo que suena. El gatito blanco golpea la mesa al ritmo de la canción.','Abrir el panel',()=>{E.tab=0;abre('panel',true)}],
 ['musica','La música, con letra','La portada, por dónde va la canción y la letra que avanza junto con ella. Desde aquí también cambio de bocina.','Ver la letra',()=>{E.tab=1;abre('panel',true)}],
 ['rendimiento','Cómo anda la compu','Procesador, tarjeta de video, disco, red, memoria y batería en un solo lugar. Con 8 GB de memoria, me sirve para saber si aguanta otro juego.','Ver el rendimiento',()=>{E.tab=2;abre('panel',true)}],
 ['clima','El clima','El de hoy y el de los próximos siete días. Es el mismo clima que hace llover o nevar sobre las mascotas. El nombre de mi ciudad lo tapé.','Ver el clima',()=>{E.tab=3;abre('panel',true)}],
 ['tu','La pestaña que se llama Tú','Un pomodoro para concentrarme, mis tareas, los juegos que más he jugado y lo que escuché en la semana. Las horas de juego las tapé, por dignidad.','Empezar un pomodoro',()=>{E.tab=4;abre('panel',true)}],
 ['menu','El menú','Sale desde abajo cuando le pico al gato del cigarro. Escribo las primeras letras, doy Enter y se abre. También cambia los fondos y hace cuentas.','Abrir el menú',()=>abre('menu',true)],
 ['fondos','Un fondo para cada hora','Todos están dibujados con puras letras y se mueven. Cambian solos cada dos horas: el carro sale en la mañana, el agujero negro a medianoche.','Escoger un fondo',()=>ws(2)],
 ['bloqueo','El conejo de la entrada','Cuida la compu cuando la bloqueo. Duerme, brinca con cada letra que escribo y llora si me equivoco de contraseña. Si hay música, cabecea al ritmo.','Bloquear',()=>cierra()],
 ['terminal','Con qué está hecho','El sistema es CachyOS, una versión de Linux. Hyprland acomoda las ventanas y la barra es Caelestia, un proyecto libre que modifiqué. Los dibujos, los colores, los fondos y los paneles en español son lo que le puse yo.','Abrir la terminal',()=>ws(1)]];
let ri=0;$('.tiras').innerHTML=REAL.map((r,i)=>`<button data-n="${i}" aria-label="${r[1]}"><img loading="lazy" src="/escritorio/real/${r[0]}.webp" alt=""></button>`).join('');
function real(n){ri=(n+REAL.length)%REAL.length;const r=REAL[ri],f=$('#rfoto');f.src=`/escritorio/real/${r[0]}.webp`;f.alt='Foto real de mi pantalla: '+r[1].toLowerCase();$('.van').textContent=`Foto ${ri+1} de ${REAL.length}`;$('.cuento h2').textContent=r[1];$('.que').textContent=r[2];$('#prueba').textContent=r[3];$$('.tiras button').forEach((b,i)=>{if(i===ri){b.setAttribute('aria-current','true');const t=$('.tiras');t.scrollLeft=b.offsetLeft-t.offsetLeft-t.clientWidth/2+46}else b.removeAttribute('aria-current')})}
$('.tiras').onclick=e=>{const b=e.target.closest('[data-n]');if(b)real(+b.dataset.n)};$$('[data-r]').forEach(b=>b.onclick=()=>real(ri+ +b.dataset.r));$('#prueba').onclick=()=>REAL[ri][4]();$('#app').onclick=()=>ws(3);
document.addEventListener('keydown',e=>{if(E.ws===3&&!E.cerrado&&!e.target.matches('input')&&!$('#panel.va')&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))real(ri+(e.key==='ArrowRight'?1:-1))});

/* Terminal */
const sal=$('#salida'),di=h=>{const d=document.createElement('div');d.innerHTML=h;sal.append(d);d.scrollIntoView({block:'end'});$('.terminal').scrollTop=1e6;return d};
function ficha(){const d=di(`<div class="ficha"><canvas></canvas><div><b>roaauuu</b>\n<em>Sistema</em> CachyOS\n<em>Ventanas</em> Hyprland\n<em>Barra</em> Caelestia, modificada\n<em>Colores</em> noche, morado con azul\n<em>Mascotas</em> gato, búho, pez y conejo</div></div>`);const p=innerWidth<=700?5:9;pinta(lienzo($('canvas',d),16,12,p),LOGO,LOGOC,p)}
const AYUDA='Prueba con: <b>gato</b>, <b>buho</b>, <b>pez</b>, <b>musica</b>, <b>lluvia</b>, <b>nieve</b>, <b>calor</b>, <b>sol</b>,\n<b>fondo luna</b>, <b>roaauuu</b>, <b>creditos</b>, <b>limpiar</b>, <b>bloquear</b>';
const ORD={ayuda:()=>di(AYUDA),roaauuu:ficha,gato:()=>{E.cpu=95;controles();di('El gato salió corriendo.');setTimeout(()=>{E.cpu=18;controles()},6000)},buho:()=>{aviso(...RECADOS[rec++%5]);di('Ahí va.')},pez:()=>{$('#pez').click();di('Glu, glu.')},musica:()=>{$('#toca').click();di(Musica.toca?'Suena '+CANCIONES[Musica.i].t+'.':'Silencio.')},creditos:()=>di('La base es <a class="o" href="https://github.com/caelestia-dots/shell" target="_blank" rel="noopener">Caelestia</a>, un proyecto libre muy bueno.\nLas mascotas, los colores y los fondos son de mi versión.'),limpiar:()=>sal.replaceChildren(),bloquear:()=>cierra()};
for(const c of['sol','lluvia','nieve','calor'])ORD[c]=()=>{ponClima(c);di('Clima: '+CL[c][0].toLowerCase()+'.')};
$('#linea').onsubmit=e=>{e.preventDefault();const i=$('#orden'),v=i.value.trim();i.value='';const d=di('<span class="o">roaauuu ~</span> ');d.append(v);const q=v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(!q)return;if(q.startsWith('fondo')){const f=Object.keys(FONDOS).find(x=>x===q.slice(6).trim().replace(/ /g,'-')||(q.slice(6).trim()&&x.startsWith(q.slice(6).trim())));if(f){fondo(f);di('Fondo: '+FONDOS[f].toLowerCase()+'.')}else di('Hay estos: '+Object.values(FONDOS).join(', ').toLowerCase()+'.')}else if(Object.hasOwn(ORD,q))ORD[q]();else di('No conozco esa orden. '+AYUDA)};
$('.terminal').onclick=e=>{if(!e.target.closest('a')&&!String(getSelection()))$('#orden').focus()};

/* Entrada */
function entra(){animo='despierto';E.cerrado=false;document.body.classList.remove('cerrado');$('#bloqueo').inert=true;$('#escritorio').inert=false;$('#clave').value='';$('#clave').blur();E.ultimo=Date.now();setTimeout(()=>{salto=3;flota('#gato','♥')},700);setTimeout(()=>!E.cerrado&&E.ws===0&&aviso('Qué bueno que entraste','Pícale a las mascotas y mueve los controles.'),1000)}
function cierra(){abre(null);tarjeta(false);if(Musica.toca)Musica.pausa();E.cerrado=true;animo='duerme';document.body.classList.add('cerrado');$('#bloqueo').inert=false;$('#escritorio').inert=true}
$('#bloquear').onclick=cierra;
const mueve=c=>{const b=$('#conejo');b.className='';void b.offsetWidth;b.className=c};
$('#clave').oninput=e=>{animo=e.target.value?'despierto':'duerme';if(e.target.value)mueve('brinca')};
$('#bloqueo').onsubmit=e=>{e.preventDefault();if($('#clave').value)entra();else{animo='triste';mueve('no');$('#nota').textContent='Escribe aunque sea una letra, el conejo es muy estricto.';$('#clave').focus()}};

mide();addEventListener('resize',()=>{mide();conejo()});fondo(HORARIO[E.h>>1]);reloj();controles();real(0);ws(0);muestraMusica();ficha();di(AYUDA);conejo();
if(location.hash==='#fotos'){ws(3);animo='despierto';E.cerrado=false;document.body.classList.remove('cerrado');$('#bloqueo').inert=true;$('#escritorio').inert=false}
setInterval(paso,quieto?400:100);setInterval(()=>{reloj();if(Musica.toca||Musica.dormir)avanza();if(pomo.va){pintaPomo();if(!resta()){pomo={s:300,va:false,fin:0};pintaPomo();aviso('Pomodoro','Listo, descansa cinco minutos.')}}},500);
