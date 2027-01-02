/* ===================== Glass Pocket: 50 conceptos ===================== */
Object.assign(IC,{home:'<path d="M4 11.2 12 4.8l8 6.4V19a1 1 0 0 1-1 1h-4.2v-5.2H9.2V20H5a1 1 0 0 1-1-1z"/>',albums:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.2"/>',
artists:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1-3.6 3.8-5.5 7-5.5s6 1.9 7 5.5"/>',songs:'<path d="M9 17.5V6.2l10-2v11"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.2" r="2.5"/>',
folders:'<path d="M4 7.5A1.5 1.5 0 0 1 5.5 6H10l2 2h6.5A1.5 1.5 0 0 1 20 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/>',lists:'<path d="M5 7h14M5 12h14M5 17h9"/>',
sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',cloud:'<path d="M7.5 18.5h9.5a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.1 9.6a4.5 4.5 0 0 0 .4 8.9z"/>',
close:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',minus:'<path d="M6 12h12"/>',plus:'<path d="M12 6v12M6 12h12"/>'});
const icn=(n,sz=24,sw=1.8)=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const SECS=[['home','Inicio'],['albums','Álbumes'],['artists','Artistas'],['songs','Canciones'],['folders','Carpetas'],['lists','Listas'],['search','Buscar'],['sliders','Ajustes']];
const GOV='<svg class="gov" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="7"/><circle cx="12" cy="12" r="8"/><path d="M12 2v20M2 12h20"/></svg>';
const feed=()=>`<div class="feed">${rows(8)}${rows(8)}</div>`;
const covers=n=>Array.from({length:n},(_,i)=>`<i class="cv p${i%4+1}"></i>`).join('');
const FN={hole:'Agujero negro',mag:'Magnetismo',glass:'Glass Pocket'};
const K=[];const cx=(g,f,n,d,h,o={})=>K.push({g,f,n,d,h,...o});
// el puntero como masa; en la demo lo mueve sweep
function pm(s){if(s._pm)return s._pm;const p=s._pm={x:0,y:0,m:0};s.addEventListener('pointermove',e=>{p.x=e.clientX;p.y=e.clientY;p.m=1;p.real=1});s.addEventListener('pointerleave',()=>{p.m=0;p.real=0});return p}
async function sweep(s,{y=.5,ms=1800,x0=.06,x1=.94}={}){const p=pm(s);await sim((dt,t)=>{if(p.real)return false;const r=s.getBoundingClientRect(),q=Math.min(1,t/ms);p.x=r.left+r.width*(x0+(x1-x0)*q);p.y=r.top+r.height*y;p.m=1;if(q>=1){p.m=0;return false}})}
function drag(el,{down,move,up}={}){el.style.touchAction='none';el.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(x){}const x0=e.clientX,y0=e.clientY;down&&down(e);
 const mv=ev=>move&&move(ev,ev.clientX-x0,ev.clientY-y0),u=ev=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',u);el.removeEventListener('pointercancel',u);up&&up(ev,ev.clientX-x0,ev.clientY-y0)};
 el.addEventListener('pointermove',mv);el.addEventListener('pointerup',u);el.addEventListener('pointercancel',u)})}
const sp=()=>{};const local=(s,x,y)=>{const r=s.getBoundingClientRect();return{x:x-r.left,y:y-r.top}};
function orbit(dot,{r0=16,hold=1400,ok=()=>true}={}){let r=r0,a=0;return sim((dt,t)=>{if(!ok())return false;if(t>hold)r=Math.max(0,r-dt*.02*(1+(t-hold)/300));a+=dt*.0022*Math.pow(r0/Math.max(r,3),1.5);dot.style.translate=`${(Math.cos(a)*r).toFixed(2)}px ${(Math.sin(a)*r).toFixed(2)}px`;dot.style.opacity=r<1?0:1;if(r<=0)return false})}

const GRS=[
 ['iconos','Íconos de la app','Los íconos de las secciones de Groma: una sola rejilla de cápsula, un solo trazo de 1.8 con puntas redondas, y una masa en cada uno.'],
 ['controles','Íconos de controles','Reproducir, siguiente, volumen, letra, cola, más y cerrar. Cada ícono trae su fuerza.'],
 ['ui','Componentes','Piezas de la interfaz hechas con los cinco niveles del mismo cristal: hoja, botón, cápsula y lente.'],
 ['interaccion','Elementos interactivos','Lo que arrastras, tocas, mantienes o recorres con el teclado.'],
 ['estados','Estados','Cargando, vacío, sin conexión, ocupado y lo que viene, sin ruedas de carga a pantalla completa.'],
 ['android','Android','Notificación, widget, gesto de volver, temporizador, pantalla de bloqueo y la apertura de la app.']];

/* ---------------- Íconos de la app ---------------- */
cx('iconos','glass','Rejilla de la cápsula','Los 8 íconos de sección se dibujan sobre la misma cápsula de 24, así se ven de una sola familia. Pasa el puntero para ver la rejilla.',
 `<div class="c"><div class="ics k">${SECS.map(([n,l])=>`<i class="icb" title="${l}">${icn(n,34)}${GOV}</i>`).join('')}</div></div>`,
 {run(s){$$('.gov',s).forEach((o,i)=>A(o,[{opacity:0},{opacity:1,offset:.3},{opacity:1,offset:.7},{opacity:0}],{duration:2400,delay:i*90}))}});
cx('iconos','mag','La masa del ícono','En la barra de secciones, los íconos se inclinan hacia el puntero según la distancia, como las letras hacia la o de Groma.',
 `<div class="c"><div class="irow k">${SECS.map(([n])=>`<i class="icb">${icn(n,26)}</i>`).join('')}</div></div><span class="hint">Pasa el puntero</span>`,
 {init(s){const p=pm(s);tilt(s,()=>p.m?{x:p.x,y:p.y,m:1}:null,()=>$$('.icb',s),{max:9,r:40})},run(s){sweep(s)}});
cx('iconos','mag','Ícono que cae en su gota','Al elegir una sección en la barra lateral, su ícono cae dentro del indicador líquido y se aplasta al llegar.',
 `<div class="c"><div class="vnav k">${SECS.slice(0,5).map(([n,l],i)=>`<button aria-pressed="${i===0}"><span class="vi">${icn(n,18)}</span>${l}</button>`).join('')}</div></div>`,
 {init(s){const g=$('.vnav',s);if(G){G.liquidGroup(g,'y');inkGoo($('.g-liqlayer',g))}$$('button',g).forEach(b=>b.onclick=()=>{$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));fall($('.vi',b),26,{g:.004,rest:.3})})},
  async run(s){const ok=gen(s),bs=$$('.vnav button',s);for(const i of [2,4,1,0]){if(!ok())return;bs[i].click();await wait(800)}}});
cx('iconos','hole','La sección que se va','Al cambiar de sección, el ícono que dejas se estira hacia un punto negro y el nuevo sale del mismo punto.',
 `<div class="c"><i class="big k">${icn('albums',64,1.6)}</i></div>`,
 {async run(s){const ok=gen(s),el=$('.k',s);for(const n of ['artists','songs','folders','albums']){if(!ok())return;const c=ctr(el),hx=c.x+44,hy=c.y+4,h=hole(s,hx,hy,14);await wait(260);await swallow(el,hx,hy,{K:.6});if(!ok()){h.close();unswallow(el);return}
  el.innerHTML=icn(n,64,1.6);unswallow(el);A(el,[{transform:'translate(44px,4px) scale(0) rotate(-40deg)',opacity:0},{transform:'none',opacity:1}],{duration:T.slow});h.close();await wait(1000)}}});
cx('iconos','glass','Íconos bajo la lente','Una lente de cristal recorre la barra de secciones y agranda el ícono que tiene debajo. La puedes arrastrar.',
 `<div class="c"><div class="irow k">${SECS.map(([n])=>`<i class="icb">${icn(n,24)}</i>`).join('')}</div></div><div class="glass orb" style="width:62px;height:62px"></div><span class="hint">Arrastra la lente</span>`,
 {init(s){const l=$('.orb',s);lens(l,2.6);let x=null,held=0;drag(l,{down(){held=1},move(e){x=local(s,e.clientX,0).x},up(){held=0;setTimeout(()=>{if(!held)x=null},2500)}});
  tick(s,(dt,t)=>{const W=s.clientWidth,px=x??W/2+W*.36*Math.sin(t/1500);l.style.left=px-31+'px';l.style.top=s.clientHeight/2-31+'px';const lx=ctr(l).x;$$('.icb',s).forEach(i=>{const k=Math.max(0,1-Math.abs(ctr(i).x-lx)/58);i.style.scale=(1+.42*k*k).toFixed(3)})})}});
cx('iconos','mag','La gota del activo','Debajo de la sección activa hay una gota pequeña; al cambiar, cae desde arriba con gravedad y rebota poco.',
 `<div class="c"><div class="irow k" style="position:relative">${SECS.slice(0,5).map(([n,l],i)=>`<button class="icb${i?'':' on'}" aria-label="${l}">${icn(n,26)}</button>`).join('')}<i class="gdot"></i></div></div>`,
 {init(s){const bs=$$('.irow button',s),d=$('.gdot',s);const put=b=>d.style.left=b.offsetLeft+b.offsetWidth/2-3+'px';requestAnimationFrame(()=>put(bs[0]));new ResizeObserver(()=>put($('.on',s)||bs[0])).observe(s);
  bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.classList.toggle('on',x===b));put(b);fall(d,48,{g:.004,rest:.3})})},
  async run(s){const ok=gen(s),bs=$$('.irow button',s);for(const i of [3,1,4,0]){if(!ok())return;bs[i].click();await wait(800)}}});
cx('iconos','mag','Carpetas con lomos','El ícono grande de Carpetas son lomos de disco que se inclinan hacia el puntero, como el cajón, más los que están cerca.',
 `<div class="c"><div class="spines k">${[78,70,84,66,80,74].map((h,i)=>`<i class="p${i%4+1}" style="--h:${h}px"></i>`).join('')}</div></div><span class="hint">Pasa el puntero</span>`,
 {init(s){const p=pm(s),st=new Map();tick(s,()=>{$$('.spines i',s).forEach(el=>{const r=el.getBoundingClientRect(),dx=p.x-(r.left+r.width/2),f=p.m?16/(1+(dx/34)**2):0;let o=st.get(el)||0;o+=(Math.sign(dx)*f-o)*.16;st.set(el,o);el.style.rotate=o.toFixed(2)+'deg';el.style.translate=`0 ${(-Math.abs(o)*.7).toFixed(2)}px`})})},
  run(s){sweep(s,{y:.6,ms:2000})}});
cx('iconos','hole','La lupa es un pozo','En Buscar, las letras que escribes caen dentro del círculo de la lupa, como tragadas, y la búsqueda empieza.',
 `<div class="c"><div class="srch k"><span class="q"></span><i class="lupa">${icn('search',46,1.6)}</i></div></div>`,
 {async run(s){const ok=gen(s),q=$('.q',s);q.innerHTML='';for(const ch of 'Sal de mayo'){if(!ok())return;const sp=D.createElement('span');sp.textContent=ch===' '?'\u00a0':ch;q.append(sp);A(sp,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],T.fast);await wait(70)}
  await wait(500);if(!ok())return;const r=$('.lupa svg',s).getBoundingClientRect(),px=r.left+r.width*11/24,py=r.top+r.height*11/24;const sps=$$('.q span',s).reverse();await Promise.all(sps.map((sp,i)=>wait(i*45).then(()=>ok()&&swallow(sp,px,py,{K:.7,spin:.05}))));if(ok())squash($('.lupa',s),.1)}});

/* ---------------- Íconos de controles ---------------- */
cx('controles','glass','Play de cristal grueso','El botón de reproducir de Sonando es una gota de cristal de nivel lente: lo que pasa detrás se dobla en su borde.',
 `${feed()}<div class="c" style="z-index:4"><button class="ppg glass k" aria-label="Reproducir">${icn('play',30)}</button></div>`,
 {init(s){const b=$('.k',s);lens(b,2.6);let on=false;b.onclick=()=>{on=!on;b.innerHTML=icn(on?'pause':'play',30);b.setAttribute('aria-label',on?'Pausa':'Reproducir');squash(b,.08)}}});
cx('controles','hole','Siguiente que jala','Al tocar siguiente, la portada que suena se estira hacia el botón y la nueva sale de él, atraída a su lugar.',
 `<div class="c"><div style="display:flex;align-items:center;gap:40px"><i class="cv p1 k" style="width:110px;height:110px;border-radius:14px"></i><button class="ib glass nx" aria-label="Siguiente">${ic('next')}</button></div></div>`,
 {init(s){const b=$('.nx',s);lens(b,1);b.onclick=()=>s._run&&s._run()},
  async run(s){const ok=gen(s),c=$('.k',s),nx=$('.nx',s);squash(nx,.1);const b=ctr(nx);await swallow(c,b.x,b.y,{K:.7});if(!ok())return unswallow(c);const n=(+c.className.match(/p(\d)/)[1])%4+1;c.className=`cv p${n} k`;unswallow(c);const cc=ctr(c);A(c,[{opacity:0},{opacity:1}],T.mid);attract(c,b.x-cc.x,b.y-cc.y,{G:.45})}});
cx('controles','hole','La nube de Navidrome','Mientras llega una canción del servidor, un punto orbita la nube y cae dentro en espiral cuando ya está lista.',
 `<div class="c" style="align-content:center;gap:6px"><div class="cl k">${icn('cloud',72,1.5)}<i class="odot"></i></div><b class="cap2">Llegando de Navidrome</b></div>`,
 {async run(s){const ok=gen(s),d=$('.odot',s),l=$('.cap2',s);l.textContent='Llegando de Navidrome';await orbit(d,{r0:30,hold:1800,ok});if(!ok())return;squash($('.cl',s),.08);l.textContent='Lista para sonar';await wait(1600);if(ok()){l.textContent='Llegando de Navidrome';d.style.translate='';d.style.opacity=1}}});
cx('controles','mag','Volumen con ondas que pesan','Al subir el volumen, cada onda llega atraída al parlante y se pega; al bajarlo, la última se hunde hacia él.',
 `<div class="c"><div style="display:flex;align-items:center;gap:20px"><svg class="spk" viewBox="0 0 24 24" width="80" height="80" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path class="w" d="M15 9.8a3 3 0 0 1 0 4.4"/><path class="w" d="M17.2 7.6a6 6 0 0 1 0 8.8"/><path class="w" d="M19.4 5.4a9 9 0 0 1 0 13.2"/></svg><input type="range" min="0" max="3" step="1" value="3" class="vr k" aria-label="Volumen"></div></div>`,
 {init(s){const ws=$$('.w',s),inp=$('.vr',s);let lv=3;inp.oninput=()=>{const n=+inp.value;ws.forEach((w,i)=>{const on=i<n,was=i<lv;w.getAnimations().forEach(a=>a.cancel());if(on&&!was){w.style.opacity=1;attract(w,5,0,{G:.05,noSquash:1})}if(!on&&was){w.style.opacity=0;A(w,[{opacity:1,translate:'0 0'},{opacity:0,translate:'-4px 0'}],{duration:T.mid,easing:E.sink})}});lv=n}},
  async run(s){const ok=gen(s),i=$('.vr',s);for(const v of [2,1,0,1,2,3]){if(!ok())return;i.value=v;i.oninput();await wait(380)}}});
cx('controles','glass','Letra bajo la lente','En el ícono de Letra, una cápsula de cristal sube y baja por sus líneas y engrosa la que tiene debajo, como la línea que se canta.',
 `<div class="c"><div class="lyr2 k">${[92,70,96,54].map(w=>`<i style="width:${w}%"></i>`).join('')}</div></div><div class="glass lpill"></div>`,
 {init(s){const l=$('.lpill',s);lens(l,2);tick(s,(dt,t)=>{l.style.top=s.clientHeight/2-20+34*Math.sin(t/900)+'px'});lensRows(s,()=>ctr(l),()=>$$('.lyr2 i',s),{R:30,amp:1.1,push:5})}});
cx('controles','mag','Cola que recibe','Al agregar una canción, una línea cae dentro del ícono de la cola y las demás bajan atraídas a su lugar.',
 `<div class="c"><div class="qico k"></div></div><button class="pill soft qadd" style="position:absolute;bottom:14px;left:50%;translate:-50% 0;z-index:5">${ic('queue')} Agregar a la cola</button>`,
 {init(s){const q=$('.qico',s);let L=[];const Y=i=>i*22+8;const add=()=>{L.forEach((el,i)=>{el.style.top=Y(i+1)+'px';magY(el,-22,0)});const el=D.createElement('i');el.style.width=[100,72,86,58][Math.floor(Math.random()*4)]+'%';el.style.top=Y(0)+'px';q.append(el);L.unshift(el);fall(el,50,{g:.004,rest:.25});
   if(L.length>4){const x=L.pop();const a=A(x,[{opacity:1},{opacity:0,transform:'translateY(10px) scale(.6)'}],{duration:T.mid,easing:E.sink});a?a.onfinish=()=>x.remove():x.remove()}};[0,1,2].forEach(()=>{const el=D.createElement('i');el.style.width=[100,72,86][L.length]+'%';el.style.top=Y(L.length)+'px';q.append(el);L.push(el)});$('.qadd',s).onclick=add;s._add=add},
  async run(s){const ok=gen(s);for(let i=0;i<2;i++){if(!ok())return;s._add();await wait(900)}}});
cx('controles','hole','Más opciones en órbita','Al abrir el menú, los tres puntos de "más" se van a una órbita alrededor del centro; al cerrarlo, el imán los vuelve a poner en fila.',
 `<div class="c"><button class="ib glass mdots k" aria-label="Más opciones" aria-expanded="false"><i></i><i></i><i></i></button><div class="ctx mm" style="opacity:0;pointer-events:none"><button>Agregar a la cola</button><button>Ir al álbum</button><button>Guardar en archivos</button></div></div>`,
 {init(s){const b=$('.mdots',s),ds=$$('.mdots i',s),m=$('.mm',s);lens(b,1);let open=false,a=0;const cur=ds.map(()=>({x:0,y:0}));
  tick(s,dt=>{if(open)a+=dt*.003;ds.forEach((d,i)=>{const tx=open?Math.cos(a+i*2.094)*10:(i-1)*7,ty=open?Math.sin(a+i*2.094)*10:0;cur[i].x+=(tx-cur[i].x)*.18;cur[i].y+=(ty-cur[i].y)*.18;d.style.translate=`${cur[i].x.toFixed(2)}px ${cur[i].y.toFixed(2)}px`})});
  b.onclick=()=>{open=!open;b.setAttribute('aria-expanded',open);m.style.pointerEvents=open?'auto':'none';A(m,open?[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'none'}]:[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.4)'}],{duration:T.mid,easing:open?E.out:E.sink,fill:'forwards'});m.style.opacity=open?1:0};s._t=()=>b.click()},
  async run(s){const ok=gen(s);s._t();await wait(1800);if(ok())s._t()}});
cx('controles','hole','Cerrar que traga','La X de cerrar es un agujero negro pequeño: al tocarla, el panel se estira hacia ella y desaparece acelerando.',
 `<div class="c"><div class="pane glass k" style="position:relative"><b style="font:700 15px var(--brand)">Créditos</b><p class="pt">Producción: Marea Alta</p><p class="pt">Mezcla: Agua Sal</p><p class="pt">Año: 1978</p><button class="ib xb" aria-label="Cerrar">${icn('close',16)}</button></div></div>`,
 {init(s){lens($('.k',s),.6);$('.xb',s).onclick=()=>s._run&&s._run()},
  async run(s){const ok=gen(s),p=$('.k',s),c=ctr($('.xb',s)),h=hole(s,c.x,c.y,12);await wait(200);await swallow(p,c.x,c.y,{K:.7});h.close();await wait(700);unswallow(p);if(ok())fall(p,50,{rest:.2})}});

/* ---------------- Componentes ---------------- */
cx('ui','glass','Cinco niveles, un cristal','Hoja, botón, cápsula y lente sobre la misma lista: el mismo cristal, cada vez con más peso según lo alto que flota.',
 `${feed()}<div class="lv k"><div class="glass g1">Hoja</div><div class="glass g2">Botón</div><div class="glass g3">Cápsula</div><div class="glass g4">Lente</div></div>`,
 {init(s){[.6,1,2,2.6].forEach((k,i)=>lens($('.g'+(i+1),s),k))}});
cx('ui','glass','El borde separa la luz','Al pasar sobre una línea blanca, el borde del cristal la dobla hacia dentro y la separa en rojo, verde y azul. La puedes arrastrar.',
 `<div class="c"><div class="bars2 k">${'<i></i>'.repeat(5)}</div></div><div class="glass bpill"></div><span class="hint">Arrastra el cristal</span>`,
 {init(s){const l=$('.bpill',s);lens(l,2.6);let x=null;drag(l,{move(e){x=local(s,e.clientX,0).x},up(){setTimeout(()=>x=null,2500)}});tick(s,(dt,t)=>{const W=s.clientWidth;l.style.left=(x??W/2+W*.3*Math.sin(t/1700))-60+'px';l.style.top=s.clientHeight/2-30+'px'})}});
cx('ui','glass','Halo que respira con la música','El halo de la cápsula crece en cada golpe del bajo y baja despacio; en pausa se apaga.',
 `${feed()}<div class="c" style="z-index:4"><div class="hw k"><i class="halo"></i>${cap()}</div></div>`,
 {init(s){const c=$('.cap',s),h=$('.halo',s),b=$('.ib.w',c);lens(c,2);let on=true,env=0,acc=0;b.onclick=()=>{on=!on;b.innerHTML=ic(on?'pause':'play')};
  tick(s,dt=>{acc+=dt;if(on&&acc>560){acc=0;env=1}env*=Math.exp(-dt/(on?380:160));h.style.opacity=(on?.3:0)+(on?.7:.3)*env;h.style.scale=(1+.03*env).toFixed(3)})}});
cx('ui','mag','Filtros con cuello líquido','Los filtros de Biblioteca son una hoja de cristal; el elegido es una gota que se estira en un cuello hasta el siguiente y se pega.',
 `<div class="c"><div class="chips glass k">${['Todo','Álbumes','Artistas'].map((t,i)=>`<button aria-pressed="${i===0}">${t}</button>`).join('')}</div></div>`,
 {init(s){const g=$('.chips',s);lens(g,.6);if(G){G.liquidGroup(g,'x');inkGoo($('.g-liqlayer',g))}$$('button',g).forEach(b=>b.onclick=()=>$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b)))},
  async run(s){const ok=gen(s),bs=$$('.chips button',s);for(const i of [2,1,0]){if(!ok())return;bs[i].click();await wait(800)}}});
cx('ui','glass','Campo que se hunde','Al escribir, el campo de búsqueda se hunde un poco y su cristal pasa de hoja a lente: agranda lo que tiene debajo.',
 `${feed()}<div class="c" style="z-index:4"><label class="gfld glass k"><span style="display:grid;color:var(--dim)">${icn('search',18)}</span><input placeholder="Busca en tu música" aria-label="Buscar"></label></div>`,
 {init(s){const f=$('.gfld',s),i=$('input',f);lens(f,.6);const set=on=>{f.classList.toggle('fx',on);f.dataset.lens=on?2.6:.6;G&&G.refit()};i.onfocus=()=>set(true);i.onblur=()=>set(false);s._set=set},
  async run(s){const ok=gen(s);s._set(true);await wait(1600);if(ok()&&D.activeElement!==$('input',s))s._set(false)}});
cx('ui','mag','Deslizador con masa','La bolita del deslizador es una masa de cristal: los números de la escala se inclinan hacia ella y crecen al tenerla cerca.',
 `<div class="c"><div class="gsld k"><div class="trk"><b></b></div><i class="th glass" role="slider" aria-label="Intensidad" aria-valuemin="0" aria-valuemax="10" tabindex="0"></i><div class="nums">${[0,2,4,6,8,10].map(n=>`<span>${n}</span>`).join('')}</div></div></div>`,
 {init(s){const w=$('.gsld',s),th=$('.th',s),b=$('.trk b',s);lens(th,1);let v=.5;const set=q=>{v=clamp(q,0,1);th.style.left=v*100+'%';b.style.width=v*100+'%';th.setAttribute('aria-valuenow',Math.round(v*10))};set(.5);s._set=set;s._v=()=>v;
  drag(th,{move(e){const r=w.getBoundingClientRect();set((e.clientX-r.left)/r.width)}});th.onkeydown=e=>{if(e.key==='ArrowRight')set(v+.1);if(e.key==='ArrowLeft')set(v-.1)};
  tilt(s,()=>{const c=ctr(th);return{x:c.x,y:c.y,m:1}},()=>$$('.nums span',s),{max:7,r:26});tick(s,()=>{const tx=ctr(th).x;$$('.nums span',s).forEach(n=>{const k=1/(1+((ctr(n).x-tx)/22)**2);n.style.scale=(1+.35*k).toFixed(3);n.style.color=k>.6?'var(--text)':''})})},
  async run(s){const ok=gen(s),v0=s._v();await sim((dt,t)=>{if(!ok())return false;const q=Math.min(1,t/2200);s._set(v0+Math.sin(q*Math.PI*2)*.4);if(q>=1)return false})}});
cx('ui','mag','Ayuda que gotea','La ayuda de un botón sale de él como una gota que se estira hacia arriba y se separa; al irse, el imán la devuelve al botón.',
 `<div class="c"><div style="position:relative"><span class="tip" role="tooltip">Aleatorio</span><button class="ib glass k" aria-label="Aleatorio">${ic('shuf')}</button></div></div><span class="hint">Pasa el puntero por el botón</span>`,
 {init(s){const b=$('.k',s),t=$('.tip',s);lens(b,1);const show=()=>{t.getAnimations().forEach(a=>a.cancel());t.style.opacity=1;A(t,[{transform:'translateY(24px) scale(.16,.45)',borderRadius:'50%'},{transform:'translateY(-3px) scale(.92,1.14)',offset:.6},{transform:'none'}],{duration:T.slow})};
  const hide=()=>{t.getAnimations().forEach(a=>a.cancel());t.style.opacity=0;A(t,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(24px) scale(.16,.45)'}],{duration:T.mid,easing:E.mag})};
  b.addEventListener('pointerenter',show);b.addEventListener('pointerleave',hide);b.addEventListener('focus',show);b.addEventListener('blur',hide);s._sh=show;s._hi=hide},
  async run(s){const ok=gen(s);s._sh();await wait(1500);if(ok())s._hi()}});
cx('ui','glass','Rueda de minutos con lente','Para el temporizador, los minutos pasan por una franja de cristal fija: el que queda debajo crece y se lee, los demás se achican.',
 `<div class="whl k"><div class="wl">${Array.from({length:18},(_,i)=>`<span>${(i+1)*5}</span>`).join('')}</div></div><div class="glass wband"></div><span class="wmin">min</span>`,
 {init(s){const w=$('.whl',s);lens($('.wband',s),.5);tick(s,()=>{const cy=ctr(s).y;$$('.wl span',s).forEach(n=>{const k=Math.max(0,1-Math.abs(ctr(n).y-cy)/100);n.style.scale=(.78+.34*k*k).toFixed(3);n.style.opacity=(.3+.7*k).toFixed(2);n.style.color=k>.85?'var(--text)':''})})},
  async run(s){const ok=gen(s),w=$('.whl',s);w.scrollTo({top:5*44,behavior:'smooth'});await wait(1300);if(ok())w.scrollTo({top:2*44,behavior:'smooth'})}});
cx('ui','hole','Barra lateral que se encoge','Al encoger la barra lateral, los nombres son tragados hacia sus íconos; al abrirla, vuelven atraídos desde ellos.',
 `<div class="sb k">${SECS.slice(0,4).map(([n,l])=>`<div class="sbr"><i class="si">${icn(n,18)}</i><span class="sl">${l}</span></div>`).join('')}</div><button class="pill soft tg2b" style="position:absolute;right:14px;bottom:14px;z-index:5">Encoger</button>`,
 {init(s){const sb=$('.sb',s),b=$('.tg2b',s);let cl=false;const go=async()=>{cl=!cl;b.textContent=cl?'Abrir':'Encoger';const ls=$$('.sl',s);if(cl){await Promise.all(ls.map((l,i)=>{const c=ctr($('.si',l.parentNode));return wait(i*50).then(()=>swallow(l,c.x,c.y,{K:.9,spin:.02}))}));sb.classList.add('cl')}
   else{sb.classList.remove('cl');await wait(220);ls.forEach((l,i)=>{unswallow(l);l.style.opacity=0;wait(i*50).then(()=>{A(l,[{opacity:0},{opacity:1}],T.mid);l.style.opacity='';attract(l,-26,0,{G:.3})})})}};b.onclick=go;s._go=go},
  async run(s){const ok=gen(s);await s._go();await wait(1200);if(ok())s._go()}});
cx('ui','glass','Avisos en la isla','Los avisos entran en la isla de letra: la cápsula se estira para recibir el mensaje y vuelve a la línea que suena.',
 `${feed()}<div class="c" style="z-index:4"><div class="isle glass k"><span class="it">Y la marea se lleva el sol</span></div></div>`,
 {init(s){lens($('.isle',s),2)},async run(s){const ok=gen(s),el=$('.isle',s),t=$('.it',s);const swap=async(txt,w)=>{await A(t,[{opacity:1},{opacity:0,transform:'translateY(-6px)'}],{duration:T.fast,fill:'forwards'})?.finished;el.style.width=w+'px';squash(el,.07,false);t.textContent=txt;A(t,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:T.mid,fill:'forwards'})};
  await swap('Guardado en tus archivos',240);await wait(1700);if(ok())await swap('Y la marea se lleva el sol',220)}});

/* ---------------- Elementos interactivos ---------------- */
cx('interaccion','glass','Lente que arrastras','La Órbita de Cristal de tu Gravity Pocket, ahora en la biblioteca: la arrastras sobre las portadas y agranda las que tiene debajo.',
 `<div class="cvg k">${covers(18)}</div><div class="glass dl"></div><span class="hint">Arrastra la lente</span>`,
 {init(s){const l=$('.dl',s);lens(l,2.6);let P=null;drag(l,{move(e){P=local(s,e.clientX,e.clientY)},up(){setTimeout(()=>P=null,2500)}});
  tick(s,(dt,t)=>{const W=s.clientWidth,H=s.clientHeight,p=P||{x:W/2+W*.32*Math.sin(t/2100),y:H/2+H*.22*Math.sin(t/1300)};l.style.left=p.x-46+'px';l.style.top=p.y-46+'px';const c=ctr(l);$$('.cvg .cv',s).forEach(v=>{const q=ctr(v),k=Math.max(0,1-Math.hypot(q.x-c.x,q.y-c.y)/72);v.style.scale=(1+.32*k*k).toFixed(3)})})}});
cx('interaccion','mag','Botón que busca al puntero','Cuando el puntero se acerca, el botón sale un poco a buscarlo, más fuerte cuanto más cerca, y al tocarlo se pega con un golpecito.',
 `<div class="c"><button class="pill glass k">${ic('play')} Reproducir todo</button></div><span class="hint">Acerca el puntero</span>`,
 {init(s){const b=$('.k',s),p=pm(s);lens(b,1);const o={x:0,y:0};b.onclick=()=>squash(b,.1);tick(s,()=>{let tx=0,ty=0;if(p.m){const r=b.getBoundingClientRect(),cx0=r.left+r.width/2-o.x,cy0=r.top+r.height/2-o.y,dx=p.x-cx0,dy=p.y-cy0,d=Math.hypot(dx,dy)||1;if(d<170){const f=16/(1+(d/60)**2);tx=dx/d*f;ty=dy/d*f}}o.x+=(tx-o.x)*.18;o.y+=(ty-o.y)*.18;b.style.translate=`${o.x.toFixed(2)}px ${o.y.toFixed(2)}px`})},
  run(s){sweep(s,{y:.55,ms:2200})}});
cx('interaccion','mag','Arrastrar a una lista','Al arrastrar una canción, la lista más cercana se estira hacia ella; si la sueltas cerca, la atrae, la recibe y suma una.',
 `<div class="tg2"><div class="pl2 glass"><i class="cv p2"></i><span><b>Para correr</b><em data-n="3">3 canciones</em></span></div><div class="pl2 glass"><i class="cv p3"></i><span><b>Domingo</b><em data-n="12">12 canciones</em></span></div></div><div class="chip k"><i class="cv p1"></i>Pozo agua</div><span class="hint">Arrastra la canción a una lista</span>`,
 {init(s){const ch=$('.chip',s),ts=$$('.pl2',s);ts.forEach(t=>lens(t,.6));let x=0,y=0,busy=false;const st=new Map();
  tick(s,()=>{const c=ctr(ch);ts.forEach(t=>{let o=st.get(t)||0;const r=t.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-o-c.x,r.top+r.height/2-c.y),f=(x||y)?1/(1+(d/90)**2):0;o+=(-f*14-o)*.18;st.set(t,o);t.style.translate=`${o.toFixed(2)}px 0`;t.style.scale=(1+.04*f).toFixed(3)})});
  const drop=async()=>{busy=true;const c=ctr(ch);let best=null,bd=1e9;ts.forEach(t=>{const q=ctr(t),d=Math.hypot(q.x-c.x,q.y-c.y);if(d<bd){bd=d;best=t}});
   if(best&&bd<95){const q=ctr(best);await attract(ch,x,y,{x1:x+q.x-c.x-40,y1:y+q.y-c.y,G:.4,noSquash:1});ch.style.opacity=0;squash(best,.06,false);const em=$('em',best),n=+em.dataset.n+1;em.dataset.n=n;em.textContent=n+' canciones';await wait(500);ch.style.translate='';x=y=0;A(ch,[{opacity:0,scale:.6},{opacity:1,scale:1}],T.mid);ch.style.opacity=''}
   else{await attract(ch,x,y,{G:.4});x=y=0}busy=false};
  drag(ch,{down(){if(busy)return},move(e,dx,dy){if(busy)return;x=dx;y=dy;ch.style.translate=`${x}px ${y}px`},up(){if(!busy&&(x||y))drop()}});
  s._sim=async ok=>{const t=ctr(ts[0]),c=ctr(ch);await attract(ch,0,0,{x1:t.x-c.x-70,y1:t.y-c.y,G:.2,noSquash:1,frame:(px,py)=>{x=px;y=py}});if(ok())await drop()}},
  run(s){const ok=gen(s);s._sim(ok)}});
cx('interaccion','hole','Soltar fuera para quitar','Si sacas una canción de la cola y la sueltas fuera, un agujero negro aparece donde la soltaste y se la traga; las de abajo suben.',
 `<div class="ql glass k">${rows(3)}</div><span class="hint">Arrastra una canción fuera</span>`,
 {init(s){const q=$('.ql',s);lens(q,.6);const bind=r=>{let x=0,y=0;drag(r,{move(e,dx,dy){x=dx;y=dy;r.style.translate=`${x}px ${y}px`;r.style.zIndex=9},up(){s._out(r,x,y)}})};$$('.row',q).forEach(bind);
  s._out=async(r,x,y)=>{const Q=q.getBoundingClientRect(),c=ctr(r);if(c.y>Q.top&&c.y<Q.bottom&&c.x>Q.left&&c.x<Q.right){await attract(r,x,y,{G:.4});r.style.zIndex='';return}
   const h=hole(s,c.x,c.y,14);await swallow(r,c.x,c.y+.5,{K:.9});h.close();const below=[...q.children].slice([...q.children].indexOf(r)+1);r.remove();below.forEach((b,i)=>wait(i*40).then(()=>magY(b,46,0)));
   await wait(1400);const n=D.createElement('div');n.innerHTML=row(SONGS[Math.floor(Math.random()*8)]);const nr=n.firstChild;q.append(nr);bind(nr);fall(nr,30,{rest:.2})};
  s._sim=async ok=>{const r=$$('.row',q)[1];if(!r)return;let X=0,Y=0;const Q=q.getBoundingClientRect(),c=ctr(r);await attract(r,0,0,{x1:0,y1:Q.bottom-c.y+34,G:.25,noSquash:1,frame:(a,b)=>{X=a;Y=b}});if(ok())s._out(r,X,Y)}},
  run(s){const ok=gen(s);s._sim(ok)}});
cx('interaccion','mag','Desplazar con peso','Al desplazar rápido, las filas se estiran un poco en la dirección del movimiento, como si pesaran, y al frenar se asientan.',
 `<div class="scr k">${rows(8)}${rows(8)}</div><span class="hint">Desplaza la lista</span>`,
 {init(s){const sc=$('.scr',s);let last=sc.scrollTop,sm=0;tick(s,dt=>{const v=(sc.scrollTop-last)/Math.max(dt,1);last=sc.scrollTop;sm+=(v-sm)*.2;const k=clamp(Math.abs(sm)*.05,0,.14),m=sc.scrollTop+sc.clientHeight/2;$$('.row',sc).forEach(r=>{const d=(r.offsetTop+23-m)/sc.clientHeight;r.style.scale=k>.002?`1 ${(1+k).toFixed(3)}`:'';r.style.translate=k>.002?`0 ${(d*k*60).toFixed(2)}px`:''})})},
  async run(s){const ok=gen(s),sc=$('.scr',s);sc.scrollTo({top:420,behavior:'smooth'});await wait(1400);if(ok())sc.scrollTo({top:0,behavior:'smooth'})}});
cx('interaccion','hole','Jalar para actualizar','Al jalar la lista hacia abajo crece un agujero negro; al soltar, un punto lo orbita mientras busca música nueva y la canción nueva cae de él.',
 `<div class="pr k"><i class="hole prh"></i><i class="odot prd"></i><div class="prl">${rows(4)}</div></div><span class="hint" style="top:auto;bottom:12px">Jala la lista hacia abajo</span>`,
 {init(s){const pr=$('.pr',s),l=$('.prl',s),h=$('.prh',s),d=$('.prd',s);let p=0,busy=false;const set=v=>{p=v;l.style.translate=`0 ${p}px`;h.style.scale=(Math.min(1,p/70)).toFixed(3);d.style.opacity=0};
  const rel=async()=>{busy=true;if(p<50){magY(l,p,0);set(0);busy=false;return}set(56);d.style.opacity=1;await orbit(d,{r0:16,hold:900});const n=D.createElement('div');n.innerHTML=row(SONGS[Math.floor(Math.random()*8)]);const nr=n.firstChild;l.prepend(nr);l.lastElementChild.remove();magY(l,56,0);set(0);fall(nr,40,{rest:.2});busy=false};
  drag(pr,{move(e,dx,dy){if(!busy)set(clamp(dy*.55,0,90))},up(){if(!busy)rel()}});s._sim=async()=>{if(busy)return;await sim((dt,t)=>{set(Math.min(80,t*.08));if(t>1000)return false});rel()}},
  run(s){s._sim()}});
cx('interaccion','mag','Acercar la cuadrícula','Al agrandar o achicar la cuadrícula de álbumes, cada portada es atraída a su nuevo lugar, más rápido al acercarse, y se pega.',
 `<div class="zg k">${covers(12)}</div><div class="zb"><button class="ib glass zi" aria-label="Portadas más grandes">${icn('plus',18)}</button><button class="ib glass zo" aria-label="Portadas más chicas">${icn('minus',18)}</button></div>`,
 {init(s){const g=$('.zg',s);let cols=6;const set=n=>{if(n===cols)return;const cs=$$('.cv',g),f=cs.map(c=>c.getBoundingClientRect());cols=n;g.style.setProperty('--cols',n);cs.forEach((c,i)=>{c.style.translate='';const l=c.getBoundingClientRect();A(c,[{scale:f[i].width/l.width},{scale:1}],{duration:T.slow});wait(i*25).then(()=>attract(c,f[i].left-l.left,f[i].top-l.top,{G:.5}))})};
  $$('.zb button',s).forEach(b=>lens(b,1));$('.zi',s).onclick=()=>set(4);$('.zo',s).onclick=()=>set(6);s._set=set},
  async run(s){const ok=gen(s);s._set(4);await wait(1500);if(ok())s._set(6)}});
cx('interaccion','glass','Mantener para ver','Al mantener presionada una portada, un agujero negro la jala y luego se abre una lente de cristal con la portada grande y sus datos.',
 `<div class="c"><div class="hr4 k">${[1,2,3,4].map(p=>`<i class="cv p${p}" tabindex="0" data-t="${ALB[p-1][0]}" data-y="${ALB[p-1][2]}"></i>`).join('')}</div></div><div class="pv glass" hidden><i class="cv"></i><b></b><em></em></div><span class="hint">Mantén presionada una portada</span>`,
 {init(s){const pv=$('.pv',s);const open=c=>{$('.cv',pv).className='cv '+c.className.match(/p\d/)[0];$('b',pv).textContent=c.dataset.t;$('em',pv).textContent='Agua Sal · '+c.dataset.y;pv.hidden=false;lens(pv,2.6);G&&G.drop(pv,22);s._open=true};
  const close=()=>{if(!s._open)return;s._open=false;G?G.pinch(pv,()=>{pv.hidden=true;pv.getAnimations().forEach(a=>a.cancel())}):pv.hidden=true};
  $$('.hr4 .cv',s).forEach(c=>{G?G.hold(c,()=>open(c)):c.onclick=()=>open(c)});D.addEventListener('pointerup',()=>{if(s._open)setTimeout(close,400)});s._o=open;s._c=close},
  async run(s){const ok=gen(s);s._o($$('.hr4 .cv',s)[2]);await wait(1700);if(ok())s._c()}});
cx('interaccion','mag','Foco de teclado con imán','Con el teclado, el anillo de foco salta al siguiente botón atraído, acelera al acercarse y se pega.',
 `<div class="c"><div class="fr k">${['prev','play','next','shuf','rep'].map(n=>`<button class="ib glass" aria-label="${n}">${ic(n)}</button>`).join('')}<i class="fring"></i></div></div><span class="hint">Usa Tab o las flechas</span>`,
 {init(s){const bs=$$('.fr button',s),r=$('.fring',s);bs.forEach(b=>lens(b,1));let cur=0,x=0;const go=i=>{i=(i+bs.length)%bs.length;const nx=bs[i].offsetLeft;attract(r,x,0,{x1:nx,y1:0,G:.35});x=nx;cur=i};requestAnimationFrame(()=>{x=bs[0].offsetLeft;r.style.translate=`${x}px 0`});
  bs.forEach((b,i)=>{b.onfocus=()=>go(i);b.onkeydown=e=>{if(e.key==='ArrowRight'){bs[(i+1)%bs.length].focus()}if(e.key==='ArrowLeft'){bs[(i-1+bs.length)%bs.length].focus()}}});s._go=go;s._c=()=>cur},
  async run(s){const ok=gen(s);for(let i=1;i<=5;i++){if(!ok())return;s._go(s._c()+1);await wait(520)}}});
cx('interaccion','glass','Barra con lente','Al arrastrar la barra de tiempo, la cabeza es una lente que agranda la barra y las marcas de minuto que tiene debajo.',
 `<div class="c"><div class="skb k"><span class="skc">1:42</span><div class="skt"><b></b></div><div class="skm">${['0:00','1:00','2:00','3:00','4:00'].map(t=>`<span>${t}</span>`).join('')}</div><i class="skl glass" role="slider" aria-label="Tiempo" tabindex="0"></i></div></div>`,
 {init(s){const w=$('.skb',s),l=$('.skl',s),b=$('.skt b',s),c=$('.skc',s);lens(l,2.6);let v=.43;const set=q=>{v=clamp(q,0,1);l.style.left=v*100+'%';b.style.width=v*100+'%';c.style.left=v*100+'%';const sec=Math.round(v*240);c.textContent=`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;l.setAttribute('aria-valuetext',c.textContent)};set(v);s._set=set;s._v=()=>v;
  drag(l,{move(e){const r=w.getBoundingClientRect();set((e.clientX-r.left)/r.width)}});l.onkeydown=e=>{if(e.key==='ArrowRight')set(v+.05);if(e.key==='ArrowLeft')set(v-.05)}},
  async run(s){const ok=gen(s),v0=s._v();await sim((dt,t)=>{if(!ok())return false;const q=Math.min(1,t/2600);s._set(v0+Math.sin(q*Math.PI*2)*.35);if(q>=1)return false})}});

/* ---------------- Estados ---------------- */
cx('estados','hole','Sin conexión','Si Navidrome se cae, su fila es tragada por un punto y baja un aviso de cristal; al volver, la fila sale del mismo punto.',
 `<div class="c"><div style="width:min(86%,250px)"><div class="nd glass k"><span style="display:grid">${icn('cloud',20)}</span><span><b>Navidrome</b><em>Conectado</em></span></div></div></div><div class="ban glass" role="status"><b>Sin conexión</b><span>Tu música del equipo sigue aquí.</span></div>`,
 {init(s){lens($('.nd',s),.6);lens($('.ban',s),1)},async run(s){const ok=gen(s),nd=$('.nd',s),bn=$('.ban',s),c=ctr(nd),hx=c.x+c.w/2-18,h=hole(s,hx,c.y,14);await wait(240);await swallow(nd,hx,c.y,{K:.6});if(!ok()){h.close();unswallow(nd);return}
  bn.style.opacity=1;attract(bn,0,-50,{G:.3});await wait(1700);A(bn,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-30px)'}],{duration:T.mid,easing:E.sink});bn.style.opacity=0;unswallow(nd);nd.style.opacity=0;await wait(200);h.close();nd.style.opacity='';A(nd,[{opacity:0},{opacity:1}],T.mid);attract(nd,hx-c.x,0,{G:.4})}});
cx('estados','mag','Biblioteca vacía','Cuando todavía no hay música, un disco pequeño cae en un pozo de cristal vacío y rebota; debajo, un solo botón para elegir la carpeta.',
 `<div class="c" style="align-content:center;gap:10px;text-align:center"><div class="well glass k"><span class="wd">${disc(4,40)}</span></div><p class="et">Todavía no hay música. Elige la carpeta donde la guardas.</p><button class="pill pri">Elegir carpeta</button></div>`,
 {init(s){lens($('.well',s),2.6)},run(s){fall($('.wd',s),110,{rest:.35,g:.003})}});
cx('estados','glass','Cargando en cristal','Mientras carga, cada fila es una hoja de cristal que deja ver el texto borroso; al llegar, la hoja se aclara y la fila cae a su lugar. Sin rueda de carga.',
 `<div class="ld k">${rows(4)}</div>`,
 {init(s){$$('.ld .row',s).forEach(r=>{r.classList.add('glass');lens(r,.6)})},async run(s){const ok=gen(s),rs=$$('.ld .row',s);rs.forEach(r=>r.classList.remove('ok'));await wait(700);for(const r of rs){if(!ok())return;r.classList.add('ok');fall(r,14,{rest:.1});await wait(420)}}});
cx('estados','mag','Portadas que llegan','Los cuadros de cristal esperan vacíos y cada portada que llega cae en el suyo desde arriba, una tras otra, con un rebote corto.',
 `<div class="cg k">${'<i class="cell glass"></i>'.repeat(8)}</div>`,
 {init(s){$$('.cell',s).forEach(c=>lens(c,.6))},async run(s){const ok=gen(s),cs=$$('.cell',s);cs.forEach(c=>c.innerHTML='');await wait(400);for(let i=0;i<cs.length;i++){if(!ok())return;cs[i].innerHTML=`<i class="cv p${i%4+1}"></i>`;fall($('.cv',cs[i]),60,{rest:.25,g:.004});await wait(120)}}});
cx('estados','hole','Letra no encontrada','Si la canción no tiene letra, "Buscando la letra" es tragado por un punto y queda una frase corta y tranquila.',
 `<div class="c" style="align-content:center;gap:10px;text-align:center"><div class="lq k"><span>Buscando</span> <span>la</span> <span>letra</span></div><p class="lm">Esta canción no tiene letra todavía.</p></div>`,
 {async run(s){const ok=gen(s),ws=$$('.lq span',s),m=$('.lm',s);ws.forEach(unswallow);m.style.opacity=0;await wait(1200);if(!ok())return;const c=ctr($('.lq',s)),h=hole(s,c.x,c.y+2,12);await wait(250);await Promise.all(ws.map((w,i)=>wait(i*80).then(()=>swallow(w,c.x,c.y+2,{K:.7}))));h.close();if(!ok())return;m.style.opacity=1;rise(m)}});
cx('estados','mag','Números que ruedan','Al actualizar la biblioteca, los números que cambian caen en su lugar cifra por cifra; los que no cambian se quedan quietos.',
 `<div class="c"><div class="stt k"><span class="odo" data-v="1248" aria-label="1248"></span><em>canciones</em><span class="odo" data-v="96" aria-label="96"></span><em>álbumes</em></div></div>`,
 {init(s){const set=(el,v)=>{const o=String(el.dataset.v),n=String(v);el.dataset.v=v;el.setAttribute('aria-label',n);el.innerHTML=[...n].map(d=>`<i>${d}</i>`).join('');[...el.children].forEach((d,i)=>{const j=i-(n.length-o.length);if(o[j]!==d.textContent)wait(i*30).then(()=>fall(d,34,{rest:.15,g:.004}))})};$$('.odo',s).forEach(o=>set(o,o.dataset.v));s._set=set},
  async run(s){const ok=gen(s),[a,b]=$$('.odo',s);s._set(a,1263);s._set(b,97);await wait(1800);if(ok()){s._set(a,1248);s._set(b,96)}}});
cx('estados','hole','Botón ocupado','Mientras guarda, el botón mantiene su tamaño y un punto orbita dentro del cristal; al terminar cae en espiral y aparece la marca.',
 `<div class="c"><button class="pill glass k"><span class="bi">${ic('save')}</span><span class="bt">Guardar en archivos</span></button></div>`,
 {init(s){const b=$('.k',s);lens(b,1);b.onclick=()=>s._run&&s._run()},async run(s){const ok=gen(s),b=$('.k',s),bi=$('.bi',b),t=$('.bt',b);if(s._busy)return;s._busy=1;b.style.width=b.offsetWidth+'px';t.textContent='Guardando';bi.innerHTML='<i class="hole" style="position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2.5px"></i><i class="odot"></i>';
  await orbit($('.odot',bi),{r0:8,hold:1300,ok});bi.innerHTML=ic('check');t.textContent='Guardado';fall(bi,14,{rest:.25});await wait(1500);bi.innerHTML=ic('save');t.textContent='Guardar en archivos';b.style.width='';s._busy=0}});
cx('estados','glass','Próximamente','Las opciones que aún no están listas se ven detrás de un cristal más grueso, quietas y sin poder tocarse, con la etiqueta Pronto.',
 `<div class="c"><div class="soon k" aria-disabled="true">${['Temporizador de apagado','Modo ahorro','Android Auto'].map(t=>`<div class="sr"><b>${t}</b><span class="tag">Pronto</span></div>`).join('')}<div class="sg glass"></div></div></div>`,
 {init(s){lens($('.sg',s),1.2)}});

/* ---------------- Android ---------------- */
cx('android','hole','Notificación con rayitas','La notificación de reproducción lleva la barra de rayitas del widget: las cercanas al agujero negro se doblan hacia él y las que pasan se achican.',
 `<div class="c"><div class="nt glass k"><div class="ntt"><i class="cv p2"></i><span><b>Raíz ceniza</b><em>Agua Sal · Groma</em></span></div><div class="rb">${'<i></i>'.repeat(34)}<b class="hd"></b></div></div></div>`,
 {init(s){lens($('.nt',s),1);let q=.3;tick(s,dt=>{q=(q+dt/14000)%1;const rb=$('.rb',s),W=rb.clientWidth,hx=q*W;$('.hd',s).style.left=hx+'px';$$('.rb i',s).forEach(b=>{const dx=b.offsetLeft+1-hx,f=1/(1+(dx/12)**2);b.style.rotate=(-Math.sign(dx)*f*55).toFixed(1)+'deg';b.style.scale=`1 ${(dx<0?.42+.2*f:1-.55*f).toFixed(3)}`;b.style.opacity=dx<0?.55:1})})}});
cx('android','glass','Widget cápsula','Un widget pequeño que es solo la cápsula de cristal sobre tu fondo de pantalla; al sonar, el disco gira y el halo respira.',
 `<div class="cvg wall">${covers(18)}</div><div class="c" style="z-index:4"><div class="hw k"><i class="halo hz"></i><div class="cap glass">${disc(3,40)}<span class="ct"><b>Norte hilo</b><em>Marea Alta</em></span><i class="sp"></i><button class="ib w pb" aria-label="Reproducir">${ic('play')}</button></div></div></div>`,
 {init(s){const c=$('.cap',s),b=$('.pb',s),h=$('.hz',s),d=$('.disc',s);lens(c,2);let on=false;b.onclick=()=>{on=!on;b.innerHTML=ic(on?'pause':'play');b.setAttribute('aria-label',on?'Pausa':'Reproducir');h.classList.toggle('on',on);d.classList.toggle('spin',on);squash(b,.1)};s._t=()=>b.click()},
  async run(s){const ok=gen(s);s._t();await wait(2600);if(ok())s._t()}});
cx('android','hole','Volver con el gesto','Al deslizar desde el borde, la página se estira hacia un agujero negro en el borde; si la sueltas lejos, se la traga y aparece la anterior.',
 `<div class="bk0"><b class="big-t" style="font-size:16px">Álbumes</b>${rows(3,3)}</div><div class="bk1 k"><b class="big-t" style="font-size:16px">Agua de marea</b>${rows(3)}</div><i class="hole bkh"></i><span class="hint" style="top:auto;bottom:12px;left:auto;right:14px">Desliza desde el borde izquierdo</span>`,
 {init(s){const p=$('.bk1',s),h=$('.bkh',s);let q=0,busy=false;const set=v=>{q=v;p.style.transform=q?`translateX(${(-q*26).toFixed(1)}px) scale(${(1-q*.4).toFixed(3)},${(1-q*.22).toFixed(3)})`:'';p.style.filter=q?`brightness(${(1-q*.5).toFixed(2)})`:'';h.style.scale=Math.min(1,q*2.2).toFixed(3)};
  const rel=async()=>{busy=true;if(q<.35){A(p,[{transform:p.style.transform},{transform:'none'}],{duration:T.mid});set(0);busy=false;return}const r=h.getBoundingClientRect();p.style.transform='';p.style.filter='';await swallow(p,r.left+r.width/2,r.top+r.height/2,{K:.9,spin:.02});h.style.scale=0;await wait(900);unswallow(p);set(0);A(p,[{transform:'translateX(40%)',opacity:0},{transform:'none',opacity:1}],{duration:T.slow});busy=false};
  let ok0=false;drag(p,{down(e){ok0=local(s,e.clientX,0).x<60&&!busy},move(e,dx){if(ok0)set(clamp(dx/s.clientWidth,0,.8))},up(){if(ok0)rel();ok0=false}});s._sim=async()=>{if(busy)return;await sim((dt,t)=>{set(Math.min(.5,t/1600));if(t>800)return false});rel()}},
  run(s){s._sim()}});
cx('android','hole','Temporizador que se vacía','El temporizador de apagado es un anillo que se vacía cada vez más rápido; al terminar, el agujero negro del centro se traga el anillo.',
 `<div class="c" style="align-content:center;gap:8px"><div class="tm k"><svg viewBox="0 0 100 100" width="130" height="130"><circle cx="50" cy="50" r="44" fill="none" style="stroke:rgba(var(--i),.12)" stroke-width="3"/><circle class="ra" cx="50" cy="50" r="44" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg><i class="hole" style="width:14px;height:14px"></i></div><b class="tml">15 min</b></div>`,
 {async run(s){const ok=gen(s),v=$('.tm svg',s),ra=$('.ra',s),l=$('.tml',s);v.getAnimations().forEach(a=>a.cancel());ra.setAttribute('stroke-dashoffset',0);await wait(300);await sim((dt,t)=>{if(!ok())return false;const q=Math.min(1,(t/2600)**2);ra.setAttribute('stroke-dashoffset',(100*q).toFixed(2));l.textContent=Math.ceil(15*(1-q))+' min';if(q>=1)return false});if(!ok())return;
  l.textContent='Buenas noches';await A(v,[{scale:1,rotate:'0deg',opacity:1},{scale:0,rotate:'220deg',opacity:0}],{duration:T.slow,easing:E.sink,fill:'forwards'})?.finished;await wait(900);if(!ok())return;v.getAnimations().forEach(a=>a.cancel());ra.setAttribute('stroke-dashoffset',0);A(v,[{scale:.6,opacity:0},{scale:1,opacity:1}],T.mid);l.textContent='15 min'}});
cx('android','glass','Pantalla de bloqueo','En la pantalla de bloqueo, los controles flotan en una cápsula de cristal sobre la portada grande y la doblan en su borde.',
 `<i class="cv p4 lkbg"></i><div class="lk"><b class="lkt">Órbita pozo</b><em>Agua Sal</em><div class="lkc glass k"><button class="ib" aria-label="Anterior">${ic('prev')}</button><button class="ib w lpp" aria-label="Pausa">${ic('pause')}</button><button class="ib" aria-label="Siguiente">${ic('next')}</button></div></div>`,
 {dk:1,init(s){lens($('.lkc',s),2);let on=true;const b=$('.lpp',s);b.onclick=()=>{on=!on;b.innerHTML=ic(on?'pause':'play');squash(b,.1)}}});
cx('android','mag','El ícono abre la app','Al tocar el ícono de Groma, cae como gota, y Sonando se abre desde él en círculo; al salir, se hunde de vuelta hacia el ícono.',
 `<div class="c"><img class="k" src="__ICON__" width="84" height="84" alt="Ícono de Groma" style="display:block"></div><div class="op"><div class="opi"><i class="cv p2" style="width:108px;height:108px;border-radius:16px"></i><b class="big-t" style="font-size:16px">Raíz ceniza</b><em>Agua Sal</em></div></div>`,
 {async run(s){const ok=gen(s),im=$('.k',s),op=$('.op',s);op.getAnimations().forEach(a=>a.cancel());if(G&&!rm())G.drop(im,30);await wait(700);if(!ok())return;const c0='circle(0px at 50% 50%)',c1='circle(150% at 50% 50%)';
  if(rm()){op.style.clipPath=c1}else await op.animate([{clipPath:c0},{clipPath:c1}],{duration:T.slow*1.3,easing:E.out,fill:'forwards'}).finished;$$('.opi>*',s).forEach((x,i)=>rise(x,i));await wait(1700);if(!ok())return;
  if(rm()){op.getAnimations().forEach(a=>a.cancel());return}await op.animate([{clipPath:c1},{clipPath:c0}],{duration:T.slow,easing:E.sink,fill:'forwards'}).finished;squash(im,.1)}});
