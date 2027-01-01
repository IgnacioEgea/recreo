// Idiomas de España. El juego está escrito en castellano; aquí se cambian los textos al mostrarlos y al leerlos en voz alta.
// Las traducciones están en idiomas/*.txt (castellano | català | euskara | galego) y empaquetar.js las reparte en datos/ca.js, eu.js y gl.js. Lo que no está traducido se queda en castellano.
const IDIOMA = (() => {
  const TODOS = { es: 'Castellano', ca: 'Català', eu: 'Euskara', gl: 'Galego' }, VOZ = { ca: 'ca-ES', eu: 'eu-ES', gl: 'gl-ES' }, D = {};
  let k = 'es', vigia = null; const hecho = new WeakMap(), faltan = new Set();
  const llenar = (l, t) => { D[l] = { t, p: Object.keys(t).filter(x => x.includes('{')).map(x => [new RegExp('^' + x.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/#/g, '(\\d[\\d.,]*)').replace(/\{=?\}/g, '(.+?)') + '$'), t[x], x.match(/\{=?\}|#/g)]) }; };
  // «#» vale por cualquier número, «{}» por un trozo que también se traduce y «{=}» por uno que se deja igual (un nombre).
  const buscar = t => {
    const d = D[k]; if (!d || !t) return null; if (d.t[t]) return d.t[t];
    const n = [], h = d.t[t.replace(/\d+(?:[.,]\d+)*/g, x => { n.push(x); return '#'; })]; if (h && n.length) return h.replace(/#/g, () => n.shift());
    for (const [r, s, c] of d.p) { const m = t.match(r); if (!m) continue; const v = m.slice(1).map((x, i) => c[i] === '{}' ? buscar(x) : x); if (v.some(x => x === null)) continue; return s.replace(/\{=?\}|#/g, () => v.shift()); }
    return null;
  };
  const tr = t => { if (k === 'es') return t; const m = String(t).match(/^(\s*)([\s\S]*?)(\s*)$/), x = buscar(m[2].replace(/\u00a0/g, ' ')); if (x === null) { if (/[a-záéíóú]{2}/i.test(t)) faltan.add(m[2]); return t; } return m[1] + x + m[3]; };
  // Lo que se pregunta en castellano se queda tal cual, aunque alguna palabra coincida con la de un menú.
  const FIJO = '[lang]:not(html),.castellano .carta,.juego:not(.mini) :is(h2,.op>span:not(.marca-r),.tablero,.expl p,.recuerda),.letras,#tiza,.yo span,script,style', ATR = ['aria-label', 'title', 'placeholder', 'alt'];
  const texto = n => { if (hecho.get(n) === n.data || !n.data.trim() || n.parentElement?.closest(FIJO)) return; const x = tr(n.data); hecho.set(n, x); if (x !== n.data) n.data = x; };
  const atributos = e => { for (const a of ATR) { const v = e.getAttribute(a); if (!v || e.localName === 'svg' || e['_' + a] === v) continue; const x = tr(v); e['_' + a] = x; if (x !== v) e.setAttribute(a, x); } };
  const pasar = e => {
    if (e.nodeType === 3) return texto(e); if (e.nodeType !== 1) return;
    atributos(e); e.querySelectorAll(ATR.map(a => `[${a}]`).join()).forEach(atributos);
    const w = document.createTreeWalker(e, 4), l = []; while (w.nextNode()) l.push(w.currentNode); l.forEach(texto);
  };
  const poner = l => {
    k = D[l] ? l : 'es'; document.documentElement.lang = k; vigia?.disconnect(); vigia = null; if (k === 'es') return;
    vigia = new MutationObserver(c => c.forEach(m => m.type === 'childList' ? m.addedNodes.forEach(pasar) : m.type === 'attributes' ? atributos(m.target) : texto(m.target)));
    vigia.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATR }); pasar(document.body);
  };
  // Una frase para leer en voz alta: [texto, idioma].
  const voz = (t, l) => { if (k === 'es' || l !== 'es-ES') return [t, l]; const x = tr(t); return x === t ? [t, l] : [x, VOZ[k]]; };
  return { TODOS, llenar, tr, poner, voz, faltan, get k() { return k; } };
})();
