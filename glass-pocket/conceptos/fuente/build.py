#!/usr/bin/env python3
"""Arma glass-pocket/index.html: una sola página autocontenida.
Toma el marco, los tokens y la física de motion/index.html (la página aprobada), gravity.js tal cual,
y le suma extra.css y conceptos.js. Fuentes e ícono van incrustados."""
import base64, pathlib, re
H = pathlib.Path(__file__).resolve().parent
APP = H.parent.parent
mo = (APP / 'motion/index.html').read_text(encoding='utf-8')
grav = (APP / 'gravity_sistema_de_diseno/gravity.js').read_text(encoding='utf-8')

def cut(a, b, incl=True):
    i = mo.index(a); j = mo.index(b, i)
    return mo[i:j + (len(b) if incl else 0)]

css = mo[mo.index('<style>') + 7:mo.index('</style>')]
def font(m):
    f = APP / 'motion' / m.group(1)
    return "url(data:font/woff2;base64," + base64.b64encode(f.read_bytes()).decode() + ")"
css = re.sub(r"url\((fonts/[^)]+)\)", font, css)
helpers = cut('const D=document,R=D.documentElement;', 'const GR=[', incl=False)
mark = cut('function drawMark(', "return kick}")
phys = cut('/* ===================== física', 'const held=new WeakMap();')
goo = cut('function goo(', 'const inks=new Set();', incl=False)
goo += mo[mo.index('const inks=new Set();'):].split('\n', 1)[0]
icon = 'data:image/png;base64,' + base64.b64encode((APP / 'motion/icono.png').read_bytes()).decode()
con = (H / 'conceptos.js').read_text(encoding='utf-8').replace('__ICON__', icon)
extra = (H / 'extra.css').read_text(encoding='utf-8')
rules = (APP / 'glass-pocket/reglas.md').read_text(encoding='utf-8')
items = [l[3:] for l in rules.splitlines() if re.match(r'^\d\. ', l)]
def md(t):
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    return re.sub(r'`([^`]+)`', r'\1', t)
rules_html = ''.join(f'<li>{md(x)}</li>' for x in items)

assembly = r"""
/* ===================== armado de la página ===================== */
K.forEach((x,i)=>x.id=i+1);
const main=$('#main',D),nav=$('#gnav',D);
nav.innerHTML=GRS.map(g=>`<a href="#${g[0]}">${g[1]}</a>`).join('');
main.innerHTML=GRS.map(g=>`<section id="${g[0]}"><h2>${g[1]}</h2><p>${g[2]}</p><div class="grid">${K.filter(x=>x.g===g[0]).map(x=>`<article class="ex" id="c${x.id}"><div class="stage${x.dk?' dk':''}">${x.h}</div><div class="meta"><div><b><span>${x.id}</span>${x.n}</b><p>${x.d}</p><p class="fz">${FN[x.f]}</p></div><div class="acts">${x.run?'<button class="rep">Repetir</button>':''}<label class="pick"><input type="checkbox" value="${x.id}"> La quiero</label></div></div></article>`).join('')}</div></section>`).join('');
const io=new IntersectionObserver(es=>es.forEach(e=>{const s=e.target;s._vis=e.isIntersecting;if(e.isIntersecting&&!s._ran&&s._run){s._ran=1;setTimeout(()=>{try{s._run()}catch(err){console.error(err)}},250)}}),{threshold:.35});
K.forEach(x=>{const art=$('#c'+x.id,D),s=$('.stage',art),b=$('.rep',art);s._x=x;if(x.run)s._run=()=>x.run(s);try{x.init&&x.init(s)}catch(err){console.error('init',x.id,err)}io.observe(s);if(b)b.onclick=()=>{try{s._run()}catch(err){console.error(err)}}});
const KEY='groma-glass-pocket-50';let picks=[];try{picks=JSON.parse(localStorage.getItem(KEY)||'[]')||[]}catch(e){}
const upd=()=>{$$('.pick input',D).forEach(i=>{i.checked=picks.includes(+i.value);i.closest('.ex').classList.toggle('on',i.checked)});picks.sort((a,b)=>a-b);
 $('#cnt',D).textContent=`${picks.length} de ${K.length} elegidos`;$('#chosen',D).textContent=picks.length?picks.map(n=>`${n}. ${K[n-1].n}`).join(' · '):'Todavía ninguno. Marca "La quiero" en los que quieras.';try{localStorage.setItem(KEY,JSON.stringify(picks))}catch(e){}};
D.addEventListener('change',e=>{const i=e.target.closest('.pick input');if(!i)return;const n=+i.value;picks=i.checked?[...new Set([...picks,n])]:picks.filter(x=>x!==n);upd()});upd();
$('#copyBtn',D).onclick=async e=>{const t=picks.length?'Quiero estos conceptos de Glass Pocket en Groma: '+picks.map(n=>`${n}. ${K[n-1].n}`).join(', '):'Todavía no elegí ninguno.';try{await navigator.clipboard.writeText(t);e.target.textContent='Copiada'}catch(err){e.target.textContent='No se pudo copiar'}setTimeout(()=>e.target.textContent='Copiar la lista',1600)};
$('#pauseAll',D).onclick=e=>{paused=!paused;R.classList.toggle('paused',paused);e.target.setAttribute('aria-pressed',paused);e.target.textContent=paused?'Seguir animaciones':'Pausar animaciones'};
const sysLight=matchMedia('(prefers-color-scheme: light)');let forced=null;
const theme=()=>{const dt=R.getAttribute('data-theme');const light=forced!=null?forced:dt?dt==='light':sysLight.matches;R.classList.toggle('lt',light);$('#themeBtn',D).textContent=light?'Ver en modo oscuro':'Ver en modo claro';inks.forEach(applyInk);drawMark($('#wm',D),0);if(G&&G.refit)G.refit()};
$('#themeBtn',D).onclick=()=>{forced=!R.classList.contains('lt');theme()};
sysLight.addEventListener('change',theme);new MutationObserver(theme).observe(R,{attributes:true,attributeFilter:['data-theme']});
const wm=$('#wm',D);wm.style.color='var(--text)';markSpring(wm);theme();
"""

html = f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Glass Pocket para Groma: 50 conceptos</title>
<meta name="claude:search" content="Vista previa de 50 conceptos en vivo de Glass Pocket para Groma, una app de música con un sistema visual de gravedad y cristal: íconos de la app y de controles, componentes, elementos interactivos, estados y Android, cada uno con su fuerza (agujero negro, magnetismo o Glass Pocket) y una casilla para elegirlo. Oscuro y claro, con cristal que dobla lo que tiene detrás.">
<style>{css}{extra}</style>
</head>
<body>
<header>
 <div class="brandrow"><canvas id="wm" aria-label="Groma"></canvas></div>
 <h1>Glass Pocket para Groma</h1>
 <p class="lead">50 conceptos nuevos de íconos, componentes y elementos interactivos, todos con el mismo cristal y las tres fuerzas: agujero negro para lo que se va, magnetismo para lo que se une o se elige, y Glass Pocket para lo que flota encima. Marca "La quiero" en los que quieras ver en Groma.</p>
 <div class="tools">
  <button class="pill soft" id="pauseAll" aria-pressed="false">Pausar animaciones</button>
  <button class="pill soft" id="themeBtn">Ver en modo claro</button>
  <span class="count" id="cnt">0 elegidos</span>
 </div>
</header>
<div class="rules"><details><summary>Las reglas del cristal</summary><ol>{rules_html}</ol></details></div>
<nav class="scroll" id="gnav" aria-label="Grupos"></nav>
<main id="main"></main>
<footer>
 <h2 style="font:700 22px/1.1 var(--brand);color:var(--text)">Los que elegiste</h2>
 <p id="chosen">Todavía ninguno.</p>
 <button class="pill pri" id="copyBtn">Copiar la lista</button>
 <p class="note">Las canciones, artistas y portadas son de ejemplo. Con "reducir movimiento" activado en tu sistema, los ejemplos cambian a fundidos cortos.</p>
</footer>
<script>
{grav}
</script>
<script>
{{
{helpers}
{mark}
{phys}
{goo}
{con}
{assembly}
}}
</script>
</body>
</html>
"""
out = APP / 'glass-pocket/index.html'
out.write_text(html, encoding='utf-8')
print(out, len(html))
