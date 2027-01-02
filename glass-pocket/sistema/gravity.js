const S = { gravity: 100, reduce: false };
/* Gravity: el movimiento y el cristal de Groma, en piezas que usa toda la app.
   - Pocket Glass: cristal que refracta lo que tiene detrás. En el borde la luz se dobla hacia dentro
     y se separa en colores, como un lente de bolsillo.
   - Gravedad: lo que tocas se inclina hacia el puntero como un imán y vuelve sin rebote.
   - Caer y pellizcar: lo que aparece cae como una gota y se abre; lo que se va se hunde hacia un punto. */
const GRAV = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = () => document.documentElement.classList.contains('reduce') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true'); svg.style.position = 'absolute';
  const defs = document.createElementNS(NS, 'defs'); svg.append(defs); document.body.append(svg);
  const cache = new Map(); let n = 0;
  // el mapa del lente: cerca del borde empuja la imagen hacia dentro, en el centro la deja quieta
  function map(w, h, r, bezel) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), img = g.createImageData(w, h), d = img.data;
    const sd = (x, y) => { const qx = Math.abs(x - w / 2) - (w / 2 - r), qy = Math.abs(y - h / 2) - (h / 2 - r); return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const k = (y * w + x) * 4, s = sd(x + 0.5, y + 0.5);
      let dx = 0, dy = 0;
      if (s < 0 && -s < bezel) {
        const nx = sd(x + 1.5, y + 0.5) - sd(x - 0.5, y + 0.5), ny = sd(x + 0.5, y + 1.5) - sd(x + 0.5, y - 0.5), l = Math.hypot(nx, ny) || 1;
        const t = 1 - (-s) / bezel, m = t * t * (3 - 2 * t); dx = -nx / l * m; dy = -ny / l * m;
      }
      d[k] = 128 + dx * 127; d[k + 1] = 128 + dy * 127; d[k + 2] = 128; d[k + 3] = 255;
    }
    g.putImageData(img, 0, 0); return c.toDataURL();
  }
  function lens(w, h, r, strength) {
    w = Math.max(8, Math.round(w)); h = Math.max(8, Math.round(h)); r = Math.min(Math.round(r), Math.floor(Math.min(w, h) / 2));
    const key = `${w}x${h}x${r}x${strength}`; if (cache.has(key)) return cache.get(key);
    const id = 'lens' + (n++), f = document.createElementNS(NS, 'filter');
    f.setAttribute('id', id); f.setAttribute('x', '0'); f.setAttribute('y', '0'); f.setAttribute('width', w); f.setAttribute('height', h); f.setAttribute('filterUnits', 'userSpaceOnUse'); f.setAttribute('primitiveUnits', 'userSpaceOnUse'); f.setAttribute('color-interpolation-filters', 'sRGB');
    const bezel = Math.min(h * 0.42, 26), s = strength * Math.min(h, 60) * 0.55;
    f.innerHTML = `<feImage href="${map(w, h, r, bezel)}" x="0" y="0" width="${w}" height="${h}" result="m" preserveAspectRatio="none"/>
      <feGaussianBlur in="SourceGraphic" stdDeviation="${(1.2 * strength).toFixed(2)}" result="src"/>
      <feDisplacementMap in="src" in2="m" scale="${s.toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="dr"/>
      <feDisplacementMap in="src" in2="m" scale="${(s * 1.12).toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="dg"/>
      <feDisplacementMap in="src" in2="m" scale="${(s * 1.24).toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="db"/>
      <feColorMatrix in="dr" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/>
      <feColorMatrix in="dg" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/>
      <feColorMatrix in="db" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="b"/>
      <feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen"/>`;
    defs.append(f); const v = `url(#${id})`; cache.set(key, v); return v;
  }
  // ¿este navegador dobla la luz con un filtro SVG detrás del cristal? (WebView2 y Chrome sí)
  const ok = CSS.supports('backdrop-filter', 'url(#x)') || CSS.supports('-webkit-backdrop-filter', 'url(#x)');
  if (ok) document.documentElement.classList.add('lens-ok');
  const ro = new ResizeObserver(es => es.forEach(e => fit(e.target))); const all = new Set();
  function fit(el) {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
    const rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
    const k = typeof S === 'object' && S.gravity != null ? S.gravity / 100 : 1;
    el.style.setProperty('--lens', k > 0.02 ? lens(r.width, r.height, rad, Math.round(+(el.dataset.lens || 1) * k * 20) / 20) : 'blur(14px)');
  }
  function glass(el, strength) { el.classList.add('glass'); if (strength) el.dataset.lens = strength; if (ok) { ro.observe(el); all.add(el); fit(el); } return el; }
  function refit() { all.forEach(el => { if (el.isConnected) fit(el); else { all.delete(el); ro.unobserve(el); } }); }

  // gravedad: el elemento se inclina hacia el puntero, como atraído; al soltarlo vuelve seco, sin rebote
  function pull(el, mx0 = 4) { let max = mx0;
    el.classList.add('grav');
    el.addEventListener('pointermove', e => { const r0 = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r0.left) + 'px'); el.style.setProperty('--my', (e.clientY - r0.top) + 'px'); if (reduce() || document.documentElement.classList.contains('lite')) return; max = mx0 * (typeof S === 'object' && S.gravity != null ? S.gravity / 100 : 1); const r = r0, dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height; el.style.transform = `translate(${(dx * max * 2).toFixed(2)}px, ${(dy * max * 2).toFixed(2)}px)`; });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    return el;
  }
  // caer como gota: entra redondo desde arriba, aplasta al tocar y se abre en su forma
  function drop(el, radius = 26) {
    if (reduce() || !el.animate) return;
    const r = el.getBoundingClientRect(), d = Math.min(120, r.width, r.height), ix = (r.width - d) / 2, iy = (r.height - d) / 2;
    el.animate([{ clipPath: `inset(${iy}px ${ix}px round ${d / 2}px)`, transform: 'translateY(-60px)' }, { clipPath: `inset(${iy}px ${ix}px round ${d / 2}px)`, transform: 'translateY(4px) scale(1.06,.94)', offset: .35 }, { clipPath: `inset(0 round ${radius}px)`, transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.16,1,.3,1)' });
  }
  // pellizco de agujero negro: se hunde girando hacia un punto y se apaga
  function pinch(el, done) {
    if (reduce() || !el.animate) { done && done(); return; }
    el.animate([{ transform: 'none', filter: 'none', opacity: 1 }, { transform: 'scale(.5) rotate(4deg)', filter: 'blur(2px)', opacity: 1, offset: .6 }, { transform: 'scale(0) rotate(14deg)', filter: 'blur(8px) brightness(.2)', opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.55,0,.8,.3)', fill: 'forwards' }).onfinish = () => done && done();
  }
  // imán: de una posición a otra con un amago en contra y el tirón seco al final
  function snap(el, from, to, prop = 'translateY') {
    if (reduce() || !el.animate || from === to) { el.style.transform = `${prop}(${to}px)`; return; }
    const s = Math.sign(to - from); el.style.transform = `${prop}(${to}px)`;
    el.animate([{ transform: `${prop}(${from}px)` }, { transform: `${prop}(${from - s * 2}px)`, offset: .25 }, { transform: `${prop}(${to}px) scale(1.04,.92)`, offset: .82, easing: 'cubic-bezier(.85,0,1,.45)' }, { transform: `${prop}(${to}px)` }], { duration: 360, easing: 'cubic-bezier(.85,0,1,.45)' });
  }
  // mantener presionado: el elemento se pellizca hacia el dedo como un agujero negro y, al llenarse, abre sus opciones.
  // Clic derecho hace lo mismo en un instante.
  function hold(el, open, ms = 480) {
    let t = null, anim = null, hole = null, start = null;
    let wp = null;
    const clear = () => { clearTimeout(t); t = null; if (wp) { wp.release(); wp = null; } if (anim) { anim.reverse(); anim = null; } if (hole) { const x = hole; hole = null; x.animate([{ transform: x.style.transform, opacity: 1 }, { transform: 'translate(-50%,-50%) scale(0)', opacity: 0 }], { duration: 200, easing: 'ease-out', fill: 'forwards' }).onfinish = () => x.remove(); } };
    const fire = (e, quick) => {
      const r = el.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top;
      if (!reduce() && el.animate) {
        el.style.transformOrigin = `${ox}px ${oy}px`;
        anim = el.animate([{ transform: 'none', filter: 'none' }, { transform: 'scale(.965)', filter: 'brightness(.88) saturate(1.15)' }], { duration: quick ? 160 : ms, easing: 'cubic-bezier(.55,0,.8,.3)', fill: 'forwards' });
        wp = warp(e.clientX, e.clientY, 150, 30, quick ? 160 : ms);
        hole = document.createElement('i'); hole.className = 'g-hole'; hole.style.left = e.clientX + 'px'; hole.style.top = e.clientY + 'px'; document.body.append(hole);
        hole.animate([{ transform: 'translate(-50%,-50%) scale(0)' }, { transform: 'translate(-50%,-50%) scale(1)' }], { duration: quick ? 160 : ms, easing: 'cubic-bezier(.55,0,.8,.3)', fill: 'forwards' });
      }
      t = setTimeout(() => { t = null; const ev = { clientX: e.clientX, clientY: e.clientY, target: el, stopPropagation() {} }; open(ev); setTimeout(clear, 60); }, quick ? 160 : ms);
    };
    el.addEventListener('pointerdown', e => { if (e.button !== 0 || e.target.closest('button.play,.st,.mn,.x,.ch')) return; start = { x: e.clientX, y: e.clientY }; fire(e, false); });
    el.addEventListener('pointermove', e => { if (t && start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) clear(); });
    // el clic derecho no se cancela al soltar: en algunos sistemas el menú llega antes de soltar el botón
    let quick = false;
    ['pointerup', 'pointercancel', 'dragstart'].forEach(k => el.addEventListener(k, () => { if (t && !quick) clear(); }));
    el.addEventListener('pointerleave', () => { if (t && !quick) clear(); });
    el.addEventListener('contextmenu', e => { e.preventDefault(); e.stopImmediatePropagation(); clear(); quick = true; fire(e, true); setTimeout(() => quick = false, 220); }, true);
    // si el pellizco abrió el menú, el clic que sigue no navega
    el.addEventListener('click', e => { if (el._held) { e.stopImmediatePropagation(); e.preventDefault(); el._held = false; } }, true);
    const o = open; open = ev => { el._held = true; setTimeout(() => el._held = false, 400); o(ev); };
    return el;
  }
  // el logotipo de Groma: Unbounded 800, la O negra pesa y las letras vecinas se inclinan hacia ella
  function wordmark(canvas, color = '#f4f4f6') {
    const dpr = Math.min(2, devicePixelRatio || 1);
    let sag = 1, v = 0, target = 1, raf = 0;
    const draw = () => {
      const W = canvas.clientWidth, H = canvas.clientHeight; if (!W) return;
      if (canvas.width !== Math.round(W * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
      const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      const letters = 'Groma'.split(''), idx = 2; let size = H * 0.74;
      g.font = `800 ${size}px Unbounded, Inter, sans-serif`;
      let widths = letters.map(ch => g.measureText(ch).width), total = widths.reduce((a, b) => a + b, 0);
      if (total > W * 0.98) { const k = W * 0.98 / total; size *= k; widths = widths.map(w => w * k); g.font = `800 ${size}px Unbounded, Inter, sans-serif`; }
      let x = 0; const c = []; letters.forEach((ch, i) => { c.push(x + widths[i] / 2); x += widths[i]; });
      const base = H * 0.72, dip = 0, ox = c[idx], sig = size * 0.75, yAt = cx => base + dip * Math.exp(-((cx - ox) ** 2) / (2 * sig * sig));
      g.fillStyle = color; g.textBaseline = 'alphabetic'; g.textAlign = 'center';
      letters.forEach((ch, i) => { if (i === idx) return; const cx = c[i], y = yAt(cx), sl = (yAt(cx + 1) - yAt(cx - 1)) / 2; g.save(); g.translate(cx, y); g.rotate(Math.atan(sl) * 0.8); g.fillText(ch, 0, 0); g.restore(); });
      g.fillText(letters[idx], ox, yAt(ox) + dip * 0.25);
    };
    // al pasar el puntero la O pesa un poco más y todo se hunde con ella; al irse vuelve sola
    const step = () => { v += ((target - sag) * 160 - v * 14) * 0.016; sag += v * 0.016; draw(); if (Math.abs(v) > 0.002 || Math.abs(target - sag) > 0.002) raf = requestAnimationFrame(step); else raf = 0; };
    const kick = t => { target = t; if (!raf && !reduce()) raf = requestAnimationFrame(step); else if (reduce()) { sag = t; draw(); } };
    
    new ResizeObserver(draw).observe(canvas); if (document.fonts) document.fonts.ready.then(draw); draw();
  }

  // ---------- agujero negro: un mapa que jala la imagen hacia el centro, fuerte a media distancia y quieto en el borde ----------
  const pmaps = new Map();
  function pinchMap(d) {
    if (pmaps.has(d)) return pmaps.get(d);
    const c = document.createElement('canvas'); c.width = c.height = d; const g = c.getContext('2d'), img = g.createImageData(d, d), px = img.data, R = d / 2;
    for (let y = 0; y < d; y++) for (let x = 0; x < d; x++) {
      const k = (y * d + x) * 4, dx = x + .5 - R, dy = y + .5 - R, r = Math.hypot(dx, dy) / R;
      // la imagen se toma desde más afuera: lo de alrededor parece hundirse hacia el punto
      const m = r < 1 ? Math.sin(Math.PI * r) * (1 - r) * 1.6 : 0, l = Math.hypot(dx, dy) || 1;
      px[k] = 128 + (dx / l) * m * 127; px[k + 1] = 128 + (dy / l) * m * 127; px[k + 2] = 128; px[k + 3] = 255;
    }
    g.putImageData(img, 0, 0); const u = c.toDataURL(); pmaps.set(d, u); return u;
  }
  // un filtro propio para cada deformación, para poder subir y bajar su fuerza en vivo
  function warpFilter(d) {
    const id = 'warp' + (n++), f = document.createElementNS(NS, 'filter');
    f.setAttribute('id', id); f.setAttribute('x', '0'); f.setAttribute('y', '0'); f.setAttribute('width', d); f.setAttribute('height', d); f.setAttribute('filterUnits', 'userSpaceOnUse'); f.setAttribute('primitiveUnits', 'userSpaceOnUse'); f.setAttribute('color-interpolation-filters', 'sRGB');
    f.innerHTML = `<feImage href="${pinchMap(d)}" x="0" y="0" width="${d}" height="${d}" result="m" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" scale="0" xChannelSelector="R" yChannelSelector="G" result="dr"/><feDisplacementMap in="SourceGraphic" in2="m" scale="0" xChannelSelector="R" yChannelSelector="G" result="db"/><feColorMatrix in="dr" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="rg"/><feColorMatrix in="db" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="b"/><feBlend in="rg" in2="b" mode="screen"/>`;
    defs.append(f); const dm = f.querySelectorAll('feDisplacementMap');
    return { url: `url(#${id})`, set: v => { dm[0].setAttribute('scale', v.toFixed(2)); dm[1].setAttribute('scale', (v * 1.15).toFixed(2)); }, kill: () => f.remove() };
  }
  // deforma la app alrededor de un punto: crece mientras presionas y se suelta sola
  function warp(x, y, d = 150, peak = 26, ms = 420) {
    const lite = document.documentElement.classList.contains('lite');
    if (!ok || lite || reduce()) return { release() {} };
    const k = typeof S === 'object' && S.gravity != null ? S.gravity / 100 : 1;
    const f = warpFilter(d), el = document.createElement('i'); el.className = 'g-warp';
    el.style.cssText = `left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px;backdrop-filter:${f.url};-webkit-backdrop-filter:${f.url}`;
    document.body.append(el);
    let v = 0, goal = peak * k, raf = 0, t0 = performance.now(), from = 0, dur = ms, gone = false;
    const ease = t => 1 - Math.pow(1 - t, 3);
    const tick = now => { const t = Math.min(1, (now - t0) / dur); v = from + (goal - from) * ease(t); f.set(v); if (t < 1) raf = requestAnimationFrame(tick); else if (gone) { el.remove(); f.kill(); } };
    raf = requestAnimationFrame(tick);
    return { release(fast) { if (gone) return; gone = true; cancelAnimationFrame(raf); from = v; goal = 0; t0 = performance.now(); dur = fast ? 160 : 240; raf = requestAnimationFrame(tick); } };
  }

  // ---------- la cabeza de la canción: un agujero negro chico que adelgaza la línea y hunde el color de alrededor ----------
  function headHole(track) {
    if (track._hole) return track._hole;
    const fill = track.querySelector('b'), cv = document.createElement('canvas'), lensEl = document.createElement('i');
    cv.className = 'bh-cv'; lensEl.className = 'bh-lens'; track.classList.add('bh'); track.append(cv);
    const D = 34; let f = null; if (ok) { f = warpFilter(D); lensEl.style.backdropFilter = lensEl.style.webkitBackdropFilter = f.url; track.append(lensEl); }
    let hot = 0, hotGoal = 0, raf = 0;
    const draw = () => {
      const dpr = Math.min(2, devicePixelRatio || 1), W = track.clientWidth, H = track.clientHeight; if (!W) return;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      const p = Math.max(0, Math.min(1, (parseFloat(fill.style.width) || 0) / 100)), hx = p * W, cy = H / 2;
      const sig = 9 + hot * 3, T = 4, edge = (x, side) => { const q = Math.exp(-((x - hx) ** 2) / (2 * sig * sig)); return cy + side * (T / 2) * (1 - 0.7 * q); };
      const band = (x0, x1, col) => { if (x1 - x0 < .5) return; g.beginPath(); g.moveTo(x0, edge(x0, -1)); for (let x = x0; x <= x1; x += 1) g.lineTo(x, edge(x, -1)); g.lineTo(x1, edge(x1, -1)); for (let x = x1; x >= x0; x -= 1) g.lineTo(x, edge(x, 1)); g.lineTo(x0, edge(x0, 1)); g.closePath(); g.fillStyle = col; g.fill(); };
      // la línea pierde luz cerca del agujero
      const shade = (a, b2) => { const gr = g.createLinearGradient(0, 0, W, 0), w = Math.max(1, W); [[Math.max(0, hx - 3 * sig) / w, a], [Math.max(0, hx - sig * .6) / w, b2], [Math.min(w, hx + sig * .6) / w, b2], [Math.min(w, hx + 3 * sig) / w, a]].forEach(([o, c]) => gr.addColorStop(Math.min(1, Math.max(0, o)), c)); return gr; };
      g.save(); g.beginPath(); g.arc(T / 2, cy, T / 2, 0, 7); g.rect(T / 2, 0, W - T, H); g.arc(W - T / 2, cy, T / 2, 0, 7); g.clip();
      band(0, hx, shade('rgba(244,244,246,.95)', 'rgba(244,244,246,.35)')); band(hx, W, shade('rgba(255,255,255,.15)', 'rgba(255,255,255,.05)')); g.restore();
      // el agujero: solo el centro negro; lo de alrededor se deforma con el lente, sin halo ni anillo
      const r = 4.6 + hot * 1.8, cx = Math.max(r, Math.min(W - r, hx));
      g.fillStyle = '#000'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
      if (f) { lensEl.style.transform = `translate(${cx - D / 2}px, ${cy - D / 2}px)`; f.set(7 + hot * 6); }
    };
    const anim = () => { hot += (hotGoal - hot) * .25; draw(); if (Math.abs(hotGoal - hot) > .01) raf = requestAnimationFrame(anim); else { hot = hotGoal; draw(); raf = 0; } };
    const heat = v => { hotGoal = v; if (!raf) raf = requestAnimationFrame(anim); };
    track.addEventListener('pointerenter', () => heat(1)); track.addEventListener('pointerleave', () => { if (!track.classList.contains('drag')) heat(0); });
    new MutationObserver(() => { if (track.classList.contains('drag')) heat(1); else if (!track.matches(':hover')) heat(0); draw(); }).observe(fill, { attributes: true, attributeFilter: ['style'] });
    new MutationObserver(() => { if (!track.classList.contains('drag') && !track.matches(':hover')) heat(0); }).observe(track, { attributes: true, attributeFilter: ['class'] });
    new ResizeObserver(draw).observe(track); draw();
    return (track._hole = { draw });
  }

  // ---------- líquido magnético: el indicador se estira como una gota hacia el botón, se corta y se pega seco ----------
  let gooId = null;
  function gooFilter() {
    if (gooId) return gooId; gooId = 'goo' + (n++); const f = document.createElementNS(NS, 'filter');
    f.setAttribute('id', gooId); f.setAttribute('x', '-20%'); f.setAttribute('y', '-20%'); f.setAttribute('width', '140%'); f.setAttribute('height', '140%'); f.setAttribute('color-interpolation-filters', 'sRGB');
    // desenfoca las dos gotas, corta el borde para que se unan como líquido y deja el color del indicador
    f.innerHTML = `<feGaussianBlur in="SourceGraphic" stdDeviation="5"/><feColorMatrix type="matrix" values="0 0 0 0 0.957 0 0 0 0 0.957 0 0 0 0 0.965 0 0 0 22 -9" result="g"/><feComponentTransfer in="g"><feFuncA type="linear" slope="0.1"/></feComponentTransfer>`;
    defs.append(f); return gooId;
  }
  // layer: el contenedor del indicador; axis 'x' o 'y'. Devuelve move(pos, size, animar)
  function liquid(layer, axis = 'y') {
    layer.classList.add('g-liq'); layer.style.filter = `url(#${gooFilter()})`;
    const head = document.createElement('i'), tail = document.createElement('i'); layer.replaceChildren(tail, head);
    const P = axis === 'x' ? 'translateX' : 'translateY', Z = axis === 'x' ? 'width' : 'height';
    let cur = null;
    const place = (el, pos, size) => { el.style.transform = `${P}(${pos}px)`; el.style[Z] = size + 'px'; };
    function move(pos, size, animate) {
      if (cur == null || !animate || reduce() || !head.animate) { place(head, pos, size); place(tail, pos, size); cur = { pos, size }; return; }
      if (cur.pos === pos && cur.size === size) return;
      const a = cur; cur = { pos, size }; const s = Math.sign(pos - a.pos), sq = axis === 'x' ? 'scale(1.06,.9)' : 'scale(.94,1.08)';
      [head, tail].forEach(el => { el.getAnimations().forEach(x => x.cancel()); place(el, pos, size); });
      // la gota de adelante sale disparada y frena pegada al botón
      head.animate([{ transform: `${P}(${a.pos}px)`, [Z]: a.size + 'px' }, { transform: `${P}(${pos + s * 1}px) ${sq}`, [Z]: size + 'px', offset: .72 }, { transform: `${P}(${pos}px)`, [Z]: size + 'px' }], { duration: 210, easing: 'cubic-bezier(.2,.9,.25,1)' });
      // la de atrás se estira en un cuello delgado hasta el botón y el imán la recoge
      const lo = Math.min(a.pos, pos), span = Math.max(a.pos + a.size, pos + size) - lo, thin = axis === 'x' ? 'scale(1,.5)' : 'scale(.5,1)';
      tail.animate([{ transform: `${P}(${a.pos}px)`, [Z]: a.size + 'px' }, { transform: `${P}(${lo}px) ${thin}`, [Z]: span + 'px', offset: .42 }, { transform: `${P}(${pos}px)`, [Z]: size + 'px' }], { duration: 280, easing: 'cubic-bezier(.6,0,.25,1)' });
    }
    return { move };
  }
  // un grupo de botones (aria-pressed) con su indicador de líquido magnético
  function liquidGroup(group, axis = 'x') {
    if (group._liq) return group._liq; group.classList.add('has-liq');
    const layer = document.createElement('div'); layer.className = 'g-liqlayer'; layer.setAttribute('aria-hidden', 'true'); group.prepend(layer);
    const L = liquid(layer, axis); let first = true;
    const sync = () => { const b = group.querySelector('button[aria-pressed="true"]'); if (!b) { layer.style.opacity = 0; return; } layer.style.opacity = 1; L.move(axis === 'x' ? b.offsetLeft : b.offsetTop, axis === 'x' ? b.offsetWidth : b.offsetHeight, !first); first = false; };
    new MutationObserver(sync).observe(group, { attributes: true, subtree: true, attributeFilter: ['aria-pressed'] });
    new ResizeObserver(() => { first = true; sync(); }).observe(group); sync();
    return (group._liq = { sync });
  }
  return { glass, pull, drop, pinch, snap, lens, hold, wordmark, refit, ok, warp, headHole, liquid, liquidGroup };
})();
