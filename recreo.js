// Generado con herramientas/empaquetar.js. No lo edites: cambia los archivos originales.
const IDIOMA = (() => {
  const TODOS = { es: 'Castellano', ca: 'Català', eu: 'Euskara', gl: 'Galego' }, VOZ = { ca: 'ca-ES', eu: 'eu-ES', gl: 'gl-ES' }, D = {};
  let k = 'es', vigia = null; const hecho = new WeakMap(), faltan = new Set();
  const llenar = (l, t) => { D[l] = { t, p: Object.keys(t).filter(x => x.includes('{')).map(x => [new RegExp('^' + x.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/#/g, '(\\d[\\d.,]*)').replace(/\{=?\}/g, '(.+?)') + '$'), t[x], x.match(/\{=?\}|#/g)]) }; };
  const buscar = t => {
    const d = D[k]; if (!d || !t) return null; if (d.t[t]) return d.t[t];
    const n = [], h = d.t[t.replace(/\d+(?:[.,]\d+)*/g, x => { n.push(x); return '#'; })]; if (h && n.length) return h.replace(/#/g, () => n.shift());
    for (const [r, s, c] of d.p) { const m = t.match(r); if (!m) continue; const v = m.slice(1).map((x, i) => c[i] === '{}' ? buscar(x) : x); if (v.some(x => x === null)) continue; return s.replace(/\{=?\}|#/g, () => v.shift()); }
    return null;
  };
  const tr = t => { if (k === 'es') return t; const m = String(t).match(/^(\s*)([\s\S]*?)(\s*)$/), x = buscar(m[2].replace(/\u00a0/g, ' ')); if (x === null) { if (/[a-záéíóú]{2}/i.test(t)) faltan.add(m[2]); return t; } return m[1] + x + m[3]; };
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
  const voz = (t, l) => { if (k === 'es' || l !== 'es-ES') return [t, l]; const x = tr(t); return x === t ? [t, l] : [x, VOZ[k]]; };
  return { TODOS, llenar, tr, poner, voz, faltan, get k() { return k; } };
})();

const T = '#10214a';
const svg = (w, h, c, alt) => `<svg viewBox="0 0 ${w} ${h}" ${alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"'}>${c}</svg>`;
const ojos = (x1, x2, y, r = 6) => [x1, x2].map(x => `<circle cx="${x}" cy="${y}" r="${r}" fill="${T}"/><circle cx="${x + r / 3}" cy="${y - r / 3}" r="${r / 3}" fill="#fff"/>`).join('');
const boca = (x, y, w = 9) => `<path d="M${x - w} ${y}q${w} ${w} ${w * 2} 0" fill="none" stroke="${T}" stroke-width="3.5" stroke-linecap="round"/>`;

const CARAS = {
  zorro: `<path d="M10 2L44 26 12 48zM90 2L56 26 88 48z" fill="#d94f27"/><path d="M17 14l17 15-15 9zM83 14L66 29l15 9z" fill="#5a2618"/><path d="M12 44Q22 24 50 24Q78 24 88 44Q88 66 50 90Q12 66 12 44z" fill="#f47b45"/><path d="M13 52Q34 48 50 76Q66 48 87 52Q80 74 50 90Q20 74 13 52z" fill="#fff"/>${ojos(33, 67, 47)}<ellipse cx="50" cy="75" rx="7" ry="5" fill="${T}"/>`,
  buho: `<path d="M18 10L36 26h28L82 10Q92 90 50 92Q8 90 18 10z" fill="#8a5a3b"/><path d="M30 64Q50 54 70 64Q70 88 50 90Q30 88 30 64z" fill="#d9ab7c"/><circle cx="34" cy="44" r="18" fill="#fff"/><circle cx="66" cy="44" r="18" fill="#fff"/>${ojos(36, 64, 44, 8)}<path d="M43 55h14l-7 13z" fill="#ffb01f"/>`,
  rana: `<circle cx="28" cy="26" r="17" fill="#4cb04a"/><circle cx="72" cy="26" r="17" fill="#4cb04a"/><ellipse cx="50" cy="56" rx="42" ry="34" fill="#66c95b"/><path d="M14 62Q50 96 86 62Q78 90 50 90Q22 90 14 62z" fill="#d6f2b0"/><circle cx="28" cy="26" r="11" fill="#fff"/><circle cx="72" cy="26" r="11" fill="#fff"/>${ojos(29, 71, 26, 6)}<path d="M24 60Q50 80 76 60" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round"/>`,
  gato: `<path d="M14 8l26 20H16zM86 8L60 28h24z" fill="#4a4f68"/><ellipse cx="50" cy="54" rx="40" ry="36" fill="#6d7390"/><ellipse cx="50" cy="68" rx="19" ry="14" fill="#fff"/><path d="M45 22l5 14 5-14z" fill="#4a4f68"/>${ojos(32, 68, 49, 7)}<path d="M45 60h10l-5 6z" fill="#ff8fa3"/>${boca(50, 70, 6)}<path d="M8 60l16 4M8 72l16-2M92 60l-16 4M92 72l-16-2" stroke="#fff" stroke-width="2.5"/>`,
  pulpo: `<path d="M12 48Q12 10 50 10Q88 10 88 48L90 80Q84 92 76 80Q70 94 62 82Q50 96 38 82Q30 94 24 80Q16 92 10 80z" fill="#b254c9"/><path d="M66 14Q88 22 88 48L90 80Q84 92 77 80Q82 40 66 14z" fill="#9440ab"/><circle cx="34" cy="44" r="11" fill="#fff"/><circle cx="66" cy="44" r="11" fill="#fff"/>${ojos(35, 65, 45, 6)}${boca(50, 60, 10)}<circle cx="30" cy="25" r="4" fill="#d796e6"/><circle cx="42" cy="19" r="3" fill="#d796e6"/>`,
  panda: `<circle cx="20" cy="22" r="14" fill="#262b3d"/><circle cx="80" cy="22" r="14" fill="#262b3d"/><ellipse cx="50" cy="54" rx="41" ry="37" fill="#fff"/><path d="M80 29Q104 66 60 90Q88 66 80 29z" fill="#dfe5f2"/><ellipse cx="32" cy="50" rx="12" ry="14" fill="#262b3d" transform="rotate(25 32 50)"/><ellipse cx="68" cy="50" rx="12" ry="14" fill="#262b3d" transform="rotate(-25 68 50)"/><circle cx="34" cy="49" r="5" fill="#fff"/><circle cx="66" cy="49" r="5" fill="#fff"/><ellipse cx="50" cy="65" rx="7" ry="5" fill="#262b3d"/>${boca(50, 73, 7)}`,
  leon: `<path d="M50 3l10 7 11-4 5 11 12 2-1 12 9 9-6 11 4 12-11 6-2 12-13 0-7 10-11-5-11 5-7-10-13 0-2-12-11-6 4-12-6-11 9-9-1-12 12-2 5-11 11 4z" fill="#b5541c"/><ellipse cx="50" cy="53" rx="32" ry="31" fill="#f7b64a"/><path d="M50 62q8-6 16 0 4 15-16 19-20-4-16-19 8-6 16 0z" fill="#fff1d6"/><path d="M24 30a9 9 0 0114-7l-9 14zM76 30a9 9 0 00-14-7l9 14z" fill="#e0913a"/>${ojos(37, 63, 49)}<path d="M43 59h14l-7 8z" fill="#7a3414"/>${boca(50, 70, 6)}`,
  tigre: `<path d="M8 22a14 14 0 0126-8l-16 22zM92 22a14 14 0 00-26-8l16 22z" fill="#e57a1f"/><ellipse cx="50" cy="54" rx="41" ry="37" fill="#f79a3a"/><path d="M50 64q14-12 26 2-2 21-26 23-24-2-26-23 12-14 26-2z" fill="#fff"/><path d="M45 18h10l-5 17zM31 21l8 1 1 13zM69 21l-8 1-1 13zM9 48l16 4-16 5zM91 48l-16 4 16 5zM11 64l14 0-11 7zM89 64l-14 0 11 7z" fill="${T}"/>${ojos(34, 66, 48, 7)}<path d="M43 60h14l-7 8z" fill="#ff8fa3"/>${boca(50, 72, 7)}`,
  perro: `<ellipse cx="50" cy="52" rx="35" ry="37" fill="#eec48a"/><path d="M26 17Q-4 18 5 62Q14 78 24 58Q26 36 36 20zM74 17Q104 18 95 62Q86 78 76 58Q74 36 64 20z" fill="#8a5a3b"/><path d="M58 32q20-4 24 14-2 16-16 15-14-6-8-29z" fill="#a8703f"/><path d="M50 56q20 0 20 16-4 17-20 17t-20-17q0-16 20-16z" fill="#fff6ea"/>${ojos(36, 65, 46)}<ellipse cx="50" cy="61" rx="8" ry="6" fill="${T}"/><path d="M44 76h12v6a6 6 0 01-12 0z" fill="#ff7f92"/>${boca(50, 71, 8)}`,
  pajaro: `<path d="M48 22Q32 2 42 2q8 2 8 11 4-12 13-9 5 6-7 18z" fill="#1f6fd0"/><circle cx="50" cy="56" r="38" fill="#3aa0f0"/><path d="M50 92Q24 90 26 70q10-14 24-4 14-10 24 4 2 20-24 22z" fill="#e6f5ff"/><path d="M36 56L50 49 64 56 50 72z" fill="#ffb01f"/><circle cx="32" cy="46" r="11" fill="#fff"/><circle cx="68" cy="46" r="11" fill="#fff"/>${ojos(34, 66, 46, 6)}<path d="M37 57h26" stroke="#b86a00" stroke-width="2.5" stroke-linecap="round"/><circle cx="20" cy="62" r="5" fill="#ff9fb8"/><circle cx="80" cy="62" r="5" fill="#ff9fb8"/>`,
  pinguino: `<path d="M50 5Q90 5 90 52Q90 95 50 95Q10 95 10 52Q10 5 50 5z" fill="#2b3658"/><path d="M50 36Q38 21 25 33Q15 46 21 64Q29 88 50 88Q71 88 79 64Q85 46 75 33Q62 21 50 36z" fill="#fff"/><path d="M38 55h24L50 69z" fill="#ffb01f"/><path d="M70 9Q90 20 90 52Q90 84 66 93Q92 60 70 9z" fill="#1d2642"/>${ojos(36, 64, 46, 6)}<circle cx="28" cy="61" r="5" fill="#ffb3c6"/><circle cx="72" cy="61" r="5" fill="#ffb3c6"/>`,
  elefante: `<path d="M26 20Q-4 12 3 50Q8 76 28 66zM74 20Q104 12 97 50Q92 76 72 66z" fill="#8297bd"/><path d="M24 29Q6 26 10 49Q14 64 26 58zM76 29Q94 26 90 49Q86 64 74 58z" fill="#f4b9c8"/><path d="M50 12Q82 12 82 44Q80 62 62 66Q60 78 64 84Q70 82 72 86Q66 97 54 94Q40 88 40 66Q20 62 18 44Q18 12 50 12z" fill="#a9bbd8"/><path d="M30 64q2 12 9 12l1-11zM70 64q-2 10-8 11l0-10z" fill="#fff"/>${ojos(36, 64, 43)}<path d="M43 68q8 3 17 0M44 77q8 3 17 0" fill="none" stroke="#7d90b4" stroke-width="3" stroke-linecap="round"/>`
};
const NOMBRES_CARA = { zorro: 'Zorro', buho: 'Búho', rana: 'Rana', gato: 'Gato', pulpo: 'Pulpo', panda: 'Panda', leon: 'León', tigre: 'Tigre', perro: 'Perro', pajaro: 'Pájaro', pinguino: 'Pingüino', elefante: 'Elefante' };
const cara = k => svg(100, 100, CARAS[k] || CARAS.zorro);
const estrella = si => svg(24, 24, `<path d="M12 1.8l3.1 6.5 7.1.9-5.2 5 1.3 7.1L12 17.8l-6.3 3.5L7 14.2l-5.2-5 7.1-.9z" fill="${si ? '#ffd034' : 'none'}" stroke="${si ? '#c99500' : '#7f9ce0'}" stroke-width="1.6" stroke-linejoin="round"/>`);
const medalla = si => svg(48, 48, `<path d="M12 2h10l6 16h-9zM36 2H26l-6 16h9z" fill="${si ? '#f2643d' : '#4b74cf'}"/><circle cx="24" cy="30" r="15" fill="${si ? '#ffd034' : '#4b74cf'}"/><circle cx="24" cy="30" r="11" fill="none" stroke="${si ? '#c99500' : '#86a4e6'}" stroke-width="2"/>${si ? '<path d="M18 30l5 5 8-10" fill="none" stroke="#10214a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M19 29h10v8H19zM21 29v-3a3 3 0 016 0v3" fill="none" stroke="#fff" stroke-width="2"/>'}`);

const noche = '<rect width="320" height="200" fill="#141c46"/>' + [[20, 30], [60, 160], [110, 20], [290, 40], [260, 170], [300, 110], [35, 100], [200, 14], [150, 185], [240, 25]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.5 : 2.5}" fill="#fff"/>`).join('');
const luna = f => {
  const base = noche + `<circle cx="160" cy="100" r="62" fill="${f === 'nueva' ? '#232d60' : '#f6efcf'}"${f === 'nueva' ? ' stroke="#46528f" stroke-width="2"' : ''}/>`;
  const cr = '<g fill="#dcd2a4"><circle cx="140" cy="75" r="11"/><circle cx="182" cy="112" r="15"/><circle cx="142" cy="130" r="8"/><circle cx="176" cy="66" r="6"/></g>';
  if (f === 'llena') return base + cr;
  if (f === 'cuarto') return base + cr + '<path d="M160 37a63 63 0 000 126z" fill="#232d60"/>';
  if (f === 'creciente') return base + '<path d="M160 37a63 63 0 100 126a88 88 0 000-126z" fill="#232d60"/>';
  return base;
};
const flecha = (x1, y1, x2, y2, c = '#d6263b') => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 + 16 * Math.cos(a + d)).toFixed(1)} ${(y2 + 16 * Math.sin(a + d)).toFixed(1)}`; return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(2.6)}L${x2} ${y2}L${p(-2.6)}" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1} ${y1}L${x2} ${y2}M${p(2.6)}L${x2} ${y2}L${p(-2.6)}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`; };
const mar = '<rect width="320" height="200" fill="#9fdcf5"/><path d="M0 120Q40 108 80 120T160 120T240 120T320 120V200H0z" fill="#2a8fd0"/><path d="M0 150Q40 138 80 150T160 150T240 150T320 150V200H0z" fill="#1c74b4"/>';
const prado = '<rect width="320" height="200" fill="#bfe8f7"/><path d="M0 150Q160 120 320 150V200H0z" fill="#7cc35c"/>';

const DIBUJOS = {
  saturno: ['Planeta amarillento rodeado de grandes anillos', noche + '<g transform="rotate(-14 160 100)"><path d="M48 100a112 30 0 01224 0" fill="none" stroke="#b98d55" stroke-width="16"/><circle cx="160" cy="100" r="56" fill="#efc77c"/><path d="M106 86h108M104 106h112M112 126h96" stroke="#d6a65a" stroke-width="7"/><path d="M182 48a56 56 0 010 104a80 80 0 000-104z" fill="#c08c45"/><path d="M48 100a112 30 0 00224 0" fill="none" stroke="#e8c48c" stroke-width="16"/><path d="M48 100a112 30 0 00224 0" fill="none" stroke="#a87c44" stroke-width="2"/></g>'],
  lunaLlena: ['Disco de la Luna iluminado por completo', luna('llena')], lunaNueva: ['Disco de la Luna totalmente oscuro', luna('nueva')], lunaCuarto: ['Media Luna iluminada', luna('cuarto')], lunaCreciente: ['Luna con un borde fino iluminado', luna('creciente')],
  eclipse: ['Esquema: el Sol a la izquierda, la Luna en medio y la Tierra a la derecha. La sombra de la Luna llega a la Tierra', noche + '<circle cx="20" cy="100" r="74" fill="#ffd034"/><circle cx="20" cy="100" r="60" fill="#ffe27a"/><path d="M178 84L262 96V104L178 116z" fill="#05081c"/><circle cx="178" cy="100" r="16" fill="#cfcfd8"/><path d="M178 84a16 16 0 010 32z" fill="#7d7f92"/><circle cx="276" cy="100" r="32" fill="#2f86d6"/><path d="M262 74q18-4 20 10t-14 14q-8-10-6-24zM282 108q14-2 18 6q-6 12-18 14z" fill="#66b65a"/><path d="M247 92q10 8 0 16z" fill="#05081c"/><g fill="#fff" font-family="Nunito,sans-serif" font-weight="800" font-size="15" text-anchor="middle"><text x="44" y="192">Sol</text><text x="178" y="142">Luna</text><text x="276" y="154">Tierra</text></g>'],
  capas: ['Corte de la Tierra en capas, con una flecha que señala el centro', noche + '<circle cx="150" cy="100" r="90" fill="#7a4b32"/><circle cx="150" cy="100" r="84" fill="#e2642f"/><circle cx="150" cy="100" r="47" fill="#ffb02e"/><circle cx="150" cy="100" r="23" fill="#fff0a8"/>' + flecha(298, 48, 166, 94)],
  cubito: ['Cubito de hielo', '<rect width="320" height="200" fill="#d8f0fb"/><ellipse cx="164" cy="166" rx="96" ry="14" fill="#a9d6ea"/><path d="M160 34l72 30v72l-72 32-72-32V64z" fill="#8fd2ef"/><path d="M160 34l72 30-72 30-72-30z" fill="#e9f9ff"/><path d="M160 94l72-30v72l-72 32z" fill="#62b7de"/><path d="M104 84v36M118 92v18" stroke="#fff" stroke-width="7" stroke-linecap="round"/>'],
  gota: ['Gota de agua líquida cayendo de un grifo', '<rect width="320" height="200" fill="#ffe9c9"/><path d="M60 40h96q34 0 34 34v8h-36v-6H60z" fill="#8d97ab"/><path d="M60 40h96q24 0 32 22H60z" fill="#b9c2d2"/><rect x="104" y="18" width="16" height="24" fill="#8d97ab"/><rect x="84" y="10" width="56" height="14" rx="7" fill="#d6263b"/><path d="M172 100q26 36 26 54a26 26 0 01-52 0q0-18 26-54z" fill="#2a8fd0"/><path d="M158 150q0 14 12 18" fill="none" stroke="#bfe8f7" stroke-width="6" stroke-linecap="round"/>'],
  vapor: ['Vapor saliendo de una olla con agua hirviendo', '<rect width="320" height="200" fill="#ffd9cc"/><path d="M120 84q-18-18 0-36t0-34M160 84q-18-18 0-36t0-34M200 84q-18-18 0-36t0-34" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M84 100h152v62q0 20-20 20H104q-20 0-20-20z" fill="#5a647c"/><path d="M190 100h46v62q0 20-20 20h-26z" fill="#434c62"/><rect x="74" y="92" width="172" height="14" rx="7" fill="#8d97ab"/><path d="M84 122H58M236 122h26" stroke="#8d97ab" stroke-width="12" stroke-linecap="round"/>'],
  ola: ['Olas del mar', mar + '<path d="M40 150Q80 50 170 66Q220 76 216 110Q190 84 164 104Q150 140 190 160z" fill="#4db4e8"/><path d="M80 98Q120 54 170 66Q220 76 216 110Q190 80 160 84Q120 80 80 98z" fill="#fff"/>'],
  ciclo: ['Nube sobre una montaña y el mar. Una flecha roja señala el agua que cae de la nube al suelo', '<rect width="320" height="200" fill="#bfe8f7"/><circle cx="286" cy="34" r="20" fill="#ffd034"/><path d="M0 170L74 76l84 94z" fill="#8a7a6b"/><path d="M74 76l84 94H92z" fill="#6f6053"/><path d="M56 99l18-23 20 22-12 6-8-8-8 8z" fill="#fff"/><path d="M0 166h180l20 34H0z" fill="#7cc35c"/><path d="M150 166h170v34H196z" fill="#2a8fd0"/><g fill="#8fa2b8"><circle cx="96" cy="42" r="20"/><circle cx="126" cy="32" r="25"/><circle cx="156" cy="42" r="20"/><rect x="90" y="40" width="72" height="22" rx="11"/></g><path d="M108 74l-6 16M130 74l-6 16M152 74l-6 16M112 100l-6 16M136 100l-6 16" stroke="#1c74b4" stroke-width="5" stroke-linecap="round"/>' + flecha(180, 62, 180, 146)],
  volcan: ['Corte de un volcán. Una flecha señala el depósito de magma que hay bajo tierra', '<rect width="320" height="200" fill="#bfe8f7"/><rect y="112" width="320" height="88" fill="#a56b45"/><rect y="150" width="320" height="50" fill="#875335"/><path d="M50 114L136 38h38l86 76z" fill="#77706e"/><path d="M174 38l86 76h-72L160 38z" fill="#5c5654"/><path d="M146 40h18l6 116h-30z" fill="#f2643d"/><path d="M134 38q20 14 42 0l10 24q-10 8-14-8-8 24-16 0-10 14-20 0-8 12-14 2z" fill="#f2643d"/><ellipse cx="155" cy="166" rx="66" ry="24" fill="#f2643d"/><ellipse cx="150" cy="162" rx="42" ry="12" fill="#ffb02e"/><g fill="#7d8494"><circle cx="144" cy="18" r="14"/><circle cx="166" cy="12" r="16"/><circle cx="188" cy="20" r="12"/></g>' + flecha(292, 134, 220, 160)],
  celula: ['Célula de forma rectangular con pared gruesa, orgánulos verdes, una gran vacuola y un núcleo', '<rect width="320" height="200" fill="#eef6e2"/><rect x="38" y="16" width="244" height="168" rx="24" fill="#4f8f3c"/><rect x="48" y="26" width="224" height="148" rx="17" fill="#cdeaa6"/><path d="M130 52q58-18 104 6q22 40-6 82q-60 16-96-8q-20-40-2-80z" fill="#8fd2ef"/><circle cx="90" cy="118" r="29" fill="#b254c9"/><circle cx="94" cy="122" r="11" fill="#7a2f90"/><g fill="#3d9a3a" stroke="#246b23" stroke-width="2"><ellipse cx="84" cy="52" rx="19" ry="10"/><ellipse cx="124" cy="158" rx="19" ry="9"/><ellipse cx="200" cy="160" rx="19" ry="9"/><ellipse cx="256" cy="92" rx="9" ry="19"/><ellipse cx="180" cy="38" rx="19" ry="8"/></g>'],
  arana: ['Animal con ocho patas y el cuerpo dividido en dos partes', '<rect width="320" height="200" fill="#ffe9c9"/><path d="M144 88L100 60 74 84M142 98L88 88 58 122M144 108L94 118 70 160M150 116L116 146 108 184M176 88l44-28 26 24M178 98l54-10 30 34M176 108l50 10 24 42M170 116l34 30 8 38" fill="none" stroke="#4b3026" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="160" cy="58" rx="34" ry="38" fill="#7a4b32"/><path d="M160 30l10 14-10 14-10-14zM160 60l8 10-8 10-8-10z" fill="#e8b36a"/><circle cx="160" cy="106" r="23" fill="#5c3626"/><circle cx="152" cy="114" r="4" fill="#fff"/><circle cx="168" cy="114" r="4" fill="#fff"/>'],
  rana: ['Rana', prado + `<ellipse cx="160" cy="168" rx="78" ry="10" fill="#5fa644"/><path d="M96 164q-30-20-4-52q20-6 34 20zM224 164q30-20 4-52q-20-6-34 20z" fill="#3c953a"/><ellipse cx="160" cy="118" rx="58" ry="48" fill="#5bbd50"/><path d="M116 124q44 34 88 0q-4 42-44 42t-44-42z" fill="#d6f2b0"/><circle cx="130" cy="70" r="19" fill="#5bbd50"/><circle cx="190" cy="70" r="19" fill="#5bbd50"/><circle cx="130" cy="68" r="12" fill="#fff"/><circle cx="190" cy="68" r="12" fill="#fff"/>${ojos(131, 189, 68, 6)}<path d="M122 106q38 24 76 0" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round"/>`],
  pez: ['Pez', `<rect width="320" height="200" fill="#4db4e8"/><path d="M0 172q80-16 160 0t160 0v28H0z" fill="#e8c98c"/><path d="M216 100l58-42q-14 42 0 84z" fill="#d94f27"/><ellipse cx="150" cy="100" rx="82" ry="46" fill="#f2643d"/><path d="M120 60q36-34 66 0zM140 104q30-4 36 22-28 4-36-22z" fill="#d94f27"/><path d="M116 62q18 38 0 76M184 62q14 38 0 76" fill="none" stroke="#fff" stroke-width="10"/><circle cx="96" cy="90" r="11" fill="#fff"/><circle cx="94" cy="90" r="6" fill="${T}"/><g fill="#d8f0fb"><circle cx="52" cy="60" r="7"/><circle cx="42" cy="36" r="5"/></g>`],
  pajaro: ['Pájaro', prado + `<path d="M30 160h260" stroke="#7a4b32" stroke-width="11" stroke-linecap="round"/><path d="M148 142v18M172 142v18" stroke="#e88a1c" stroke-width="6"/><path d="M212 104l64-20-44 48z" fill="#1847aa"/><ellipse cx="166" cy="106" rx="58" ry="42" fill="#2f6fe0"/><circle cx="118" cy="70" r="32" fill="#2f6fe0"/><path d="M124 128q40 24 80-4-14 26-42 24-26 0-38-20z" fill="#fff"/><path d="M90 62L56 74l34 12z" fill="#ffb01f"/><path d="M150 92q46-10 66 24-46 18-66-24z" fill="#1847aa"/>${ojos(110, 110, 64, 6)}`],
  serpiente: ['Serpiente', prado + `<path d="M270 164H100q-34 0-34-24t34-24h100q28 0 28-24t-28-24h-50" fill="none" stroke="#8a7a1f" stroke-width="28" stroke-linecap="round"/><path d="M270 164H100q-34 0-34-24t34-24h100q28 0 28-24t-28-24h-50" fill="none" stroke="#e0c53c" stroke-width="8" stroke-dasharray="14 16"/><path d="M118 72H92m0 0l-12-8m12 8l-12 8" stroke="#d6263b" stroke-width="4" stroke-linecap="round" fill="none"/><ellipse cx="142" cy="68" rx="28" ry="19" fill="#8a7a1f"/>${ojos(130, 130, 62, 5)}`],
  seta: ['Seta de sombrero rojo con puntos blancos', prado + '<path d="M136 100h48q-4 44 12 70h-72q16-26 12-70z" fill="#fdf3dd"/><path d="M168 100h16q-4 44 12 70h-22q-10-30-6-70z" fill="#e5d3ae"/><path d="M74 104q8-76 86-76t86 76q-86 24-172 0z" fill="#d6263b"/><g fill="#fff"><circle cx="126" cy="66" r="12"/><circle cx="172" cy="52" r="10"/><circle cx="202" cy="84" r="11"/><circle cx="154" cy="92" r="8"/><circle cx="100" cy="94" r="7"/></g>'],
  flor: ['Margarita', prado + '<path d="M160 90q-6 50 0 90" stroke="#3c953a" stroke-width="9" fill="none"/><path d="M160 152q34-34 58-14-24 26-58 14z" fill="#4cb04a"/>' + [0, 45, 90, 135].map(a => `<ellipse cx="160" cy="76" rx="58" ry="14" fill="#fff" stroke="#c9d6ee" stroke-width="2" transform="rotate(${a} 160 76)"/>`).join('') + '<circle cx="160" cy="76" r="18" fill="#ffd034"/>'],
  arbol: ['Árbol', prado + '<path d="M146 104h28l8 72h-44z" fill="#7a4b32"/><g fill="#3c953a"><circle cx="120" cy="88" r="36"/><circle cx="200" cy="88" r="36"/><circle cx="160" cy="54" r="42"/></g><circle cx="150" cy="60" r="28" fill="#66c95b"/>'],
  cactus: ['Cactus', '<rect width="320" height="200" fill="#ffd9a8"/><path d="M0 160q160-24 320 0v40H0z" fill="#e8b36a"/><path d="M160 168V48M160 122h-46V86M160 106h46V66" stroke="#3c953a" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M160 160V52M150 90v40M170 60v80" stroke="#8fd97f" stroke-width="3" stroke-dasharray="6 9"/>']
};
const grafica = d => {
  const m = Math.max(...d.map(x => x[1])), w = 320 / d.length, colores = ['#1f56c9', '#f2643d', '#e0a800', '#8a3fa0'];
  return svg(320, 200, `<rect width="320" height="200" fill="#f1f5fe"/>` + d.map(([l, v, t], i) => { const h = Math.max(3, 122 * v / m), x = i * w + w * .2; return `<rect x="${x}" y="${164 - h}" width="${w * .6}" height="${h}" rx="4" fill="${colores[i]}"/><g fill="${T}" font-family="Nunito,sans-serif" font-weight="800" text-anchor="middle"><text x="${x + w * .3}" y="${154 - h}" font-size="15">${t}</text><text x="${x + w * .3}" y="188" font-size="18">${l}</text></g>`; }).join('') + `<path d="M12 164h296" stroke="${T}" stroke-width="3"/>`, 'Gráfica de barras: ' + d.map(x => x[0] + ', ' + x[2]).join('; '));
};
const ESCENA = `<svg viewBox="0 0 900 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1f7fd0"/><stop offset="1" stop-color="#8fe0f2"/></linearGradient></defs><rect width="900" height="400" fill="url(#cielo)"/><g transform="translate(130 -8) scale(.95) rotate(-12 100 100)"><path d="M6 100a104 26 0 01208 0" fill="none" stroke="#d9a866" stroke-width="13"/><circle cx="110" cy="100" r="52" fill="#ffd98f"/><path d="M130 52a52 52 0 010 96a80 80 0 000-96z" fill="#e8ae5a"/><path d="M6 100a104 26 0 00208 0" fill="none" stroke="#fff0cf" stroke-width="13"/></g><g fill="#fff"><circle cx="386" cy="92" r="26"/><circle cx="420" cy="78" r="34"/><circle cx="456" cy="94" r="25"/><rect x="376" y="92" width="92" height="28" rx="14"/></g><path d="M0 300Q220 200 440 290T900 250V400H0z" fill="#74c6a0"/><path d="M430 330L590 128h74l176 202z" fill="#7b5a63"/><path d="M664 128l176 202H700L636 128z" fill="#5d424c"/><path d="M590 128q36 18 74 0l22 26q-10 26-24 4-8 54-24 8-14 34-26-2-14 26-26 6-12 14-20 0z" fill="#f2643d"/><g fill="#fff"><circle cx="606" cy="92" r="22"/><circle cx="640" cy="66" r="32"/><circle cx="684" cy="46" r="24"/><circle cx="716" cy="22" r="18"/></g><path d="M0 340Q260 270 520 330T900 310V400H0z" fill="#3fa052"/><path d="M0 385Q300 335 900 372V400H0z" fill="#2c8242"/><g transform="translate(650 188) scale(1.06)"><ellipse cx="110" cy="176" rx="96" ry="12" fill="#226b35"/><path d="M36 170q-34-22-4-58q24-6 38 24zM184 170q34-22 4-58q-24-6-38 24z" fill="#4c9f2e"/><ellipse cx="110" cy="118" rx="70" ry="56" fill="#86d03f"/><path d="M58 126q52 38 104 0q-4 48-52 48t-52-48z" fill="#eef9c4"/><circle cx="74" cy="62" r="23" fill="#86d03f"/><circle cx="146" cy="62" r="23" fill="#86d03f"/><circle cx="74" cy="60" r="15" fill="#fff"/><circle cx="146" cy="60" r="15" fill="#fff"/>${ojos(76, 144, 60, 8)}<path d="M64 104q46 30 92 0" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/></g><g transform="translate(500 270) scale(.62)"><path d="M56 70h36q-4 50 10 78H46q14-28 10-78z" fill="#fdf3dd"/><path d="M0 74q8-70 74-70t74 70q-74 22-148 0z" fill="#d6263b"/><g fill="#fff"><circle cx="46" cy="42" r="11"/><circle cx="88" cy="28" r="9"/><circle cx="114" cy="54" r="10"/></g></g></svg>`;

const ICONO_M = {
  naturales: ['<path d="M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19l8-8"/>', '#1fbf8f', '#0d7a6a'],
  biologia: ['<path d="M7 2c0 7 10 8 10 20M17 2c0 7-10 8-10 20M8 6h8M8 18h8M10 9.500h4M10 14.500h4"/>', '#2bc48a', '#0b6d62'],
  geologia: ['<path d="M2 20L9 7l4 7 3-4 6 10zM7 11l2 1.500 2-1.500"/>', '#e08a4b', '#8a4226'],
  fisica: ['<circle cx="12" cy="12" r="1.600"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>', '#5b8cff', '#2b3fb0'],
  quimica: ['<path d="M9 2.500h6M10 2.500V9l-6 10a2 2 0 001.700 3h12.600A2 2 0 0020 19L14 9V2.500M7 15h10"/><circle cx="11" cy="18.500" r=".6"/>', '#c065f2', '#6a2aa8'],
  mates: ['<path d="M7 3v8M3 7h8M14 7h7M4 15l6 6M10 15l-6 6M14 16h7M14 20h7"/>', '#4f7dff', '#2a2f9e'],
  matesl: ['<path d="M3 3v18h18M7 16l4-5 4 3 6-8"/>', '#3fa9f5', '#1f4fa8'],
  lengua: ['<path d="M4 20l1-5L16.500 3.500a2 2 0 013 0l1 1a2 2 0 010 3L9 19zM14 6l4 4M12 21h9"/>', '#ff6f91', '#a82a5e'],
  literatura: ['<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2zM12 6v15"/>', '#ff8a5c', '#a83a3a'],
  geografia: ['<circle cx="12" cy="12" r="9.500"/><path d="M2.500 12h19M12 2.500q-7 9.500 0 19M12 2.500q7 9.500 0 19"/>', '#22b8cf', '#14618a'],
  historia: ['<path d="M3 21h18M4 9h16L12 3zM6 9v9M10 9v9M14 9v9M18 9v9M4 18h16"/>', '#f2a33a', '#a0521a'],
  arte: ['<path d="M12 2.500a9.500 9.500 0 100 19c2 0 2-1.500 1.500-2.500-.8-1.600.2-3 2-3H18a3.500 3.500 0 003.500-3.500c0-5.500-4.300-10-9.500-10z"/><circle cx="7.500" cy="11" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="8" r="1"/>', '#f45d9c', '#8a2a86'],
  filosofia: ['<path d="M9 18h6M10 21.500h4M12 2.500a6.500 6.500 0 00-4 11.600c.8.700 1 1.500 1 2.400h6c0-.9.2-1.700 1-2.400a6.500 6.500 0 00-4-11.600z"/>', '#9a7bff', '#4b32a8'],
  latin: ['<path d="M7 3Q1 9 5 16q3 4 7 5 4-1 7-5 4-7-2-13M5 8l3 1M4 12l4 .5M6 16l3-1M19 8l-3 1M20 12l-4 .5M18 16l-3-1"/>', '#d9a441', '#7d4a1a'],
  griego: ['<path d="M4 20h5v-2.500A7.500 7.500 0 1115 17.500V20h5"/>', '#4cc3ff', '#1f5fa8'],
  economia: ['<ellipse cx="9" cy="6" rx="6.500" ry="3"/><path d="M2.500 6v5c0 1.700 3 3 6.500 3s6.500-1.300 6.500-3V6M8.500 17c0 1.700 3 3 6.500 3s6.500-1.300 6.500-3v-5c0-1.300-2-2.500-4.500-2.900"/>', '#3ccf91', '#14705a'],
  ingles: ['<path d="M3 4h13v10H9l-4 3.500V14H3zM19 8h2v10h-2v3l-4-3h-4"/>', '#ff7a5c', '#b0304a'],
  vocabulario: ['<path d="M3 18L8 5l5 13M5 13.500h6M15 18v-6a3 3 0 016 0v6M15 15h6"/>', '#4f9dff', '#2b4bb0'],
  gramatica: ['<path d="M4 6h16M4 12h10M4 18h7M17 13l4 4-4 4"/>', '#8f7bff', '#4a35a8'],
  expresiones: ['<path d="M3 4h18v12h-8l-5 4.500V16H3zM8 10h.1M12 10h.1M16 10h.1"/>', '#ff8a5c', '#b03a4a'],
  escucha: ['<path d="M4 15v-3a8 8 0 0116 0v3M4 14h3v6H5a1 1 0 01-1-1zM20 14h-3v6h2a1 1 0 001-1z"/>', '#22c3b5', '#12687f'],
  lectura: ['<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2zM12 6v15"/>', '#f2a33a', '#a84a24'],
  empresa: ['<path d="M3 8h18v12H3zM8 8V4h8v4M3 13h18M12 12v2"/>', '#5b8cff', '#2b3fa0'],
  correos: ['<path d="M3 5h18v14H3zM3 6l9 7 9-7"/>', '#ff6f91', '#a82a6e'],
  entrevista: ['<circle cx="8" cy="8" r="3.500"/><path d="M2 20q1-6 6-6t6 6M16 4.500a3.500 3.500 0 010 7M17 14q4 .8 5 6"/>', '#9a7bff', '#4b32a8'],
  viajes: ['<path d="M2 14l20-9-6 16-4-6zM12 15l10-10"/>', '#3fb6f5', '#1c5aa8'],
  tecnologia: ['<path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>', '#22c3b5', '#15607a'],
  salud: ['<path d="M12 21C4 15 2 11 2 8a5 5 0 0110-1.500A5 5 0 0122 8c0 3-2 7-10 13zM6 11h3l1.500-3 2 5 1.500-2h4"/>', '#ff6b7d', '#a82a4e']
};
const iconoDe = (a, color = 'currentColor') => `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(ICONO_M[a] || ICONO_M.lengua)[0]}</svg>`;
const CARTEL = a => { const [d, c1, c2] = ICONO_M[a] || ICONO_M.lengua, id = 'deg-' + a; return `<svg class="cartel" viewBox="0 0 300 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x2="1" y2="1"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="300" height="130" fill="url(#${id})"/><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(168 -34) scale(8)" stroke-width="1.100" opacity=".16">${d}</g><g transform="translate(24 31) scale(2.800)" stroke-width="1.700">${d}</g></g></svg>`; };

{
  const nube = (x, y, s, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-24" r="18"/><circle cy="-10" r="25"/><circle cx="26" r="19"/><rect x="-40" y="-2" width="84" height="20" rx="10"/></g>`;
  const cop = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r})"><path d="M-7 0h14v66H-7z" fill="#7a4b32"/><circle cy="-24" r="40" fill="#2f9e4f"/><circle cx="-28" cy="2" r="27" fill="#2f9e4f"/><circle cx="28" cy="2" r="27" fill="#238243"/><circle cx="-12" cy="-34" r="16" fill="#5cc46f"/></g>`;
  const vent = (x, y) => `<path d="M${x} ${y}h38v44h-38z" fill="#fff"/><path d="M${x + 4} ${y + 4}h13v16h-13zM${x + 21} ${y + 4}h13v16h-13zM${x + 4} ${y + 24}h13v16h-13zM${x + 21} ${y + 24}h13v16h-13z" fill="#7fd6f7"/>`;
  const px = (u, y) => 300 + u * (y - 180) / 260, cas = (u1, u2, y1, y2, c) => `<path d="M${px(u1, y1)} ${y1}L${px(u2, y1)} ${y1} ${px(u2, y2)} ${y2} ${px(u1, y2)} ${y2}z" fill="${c}"/>`;
  globalThis.TIZA = (nombre, largo) => `<g id="tiza"><text x="300" y="484" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="${Math.min(66, Math.round(900 / Math.max(largo, 1)))}" fill="#fff">${nombre}</text></g>`;
  globalThis.CASCOS = '<path d="M7 52V47a43 43 0 0186 0v5" fill="none" stroke="#0d0f1a" stroke-width="7"/><path d="M7 50V47a43 43 0 0186 0v3" fill="none" stroke="#7c6cff" stroke-width="3"/><rect x="-1" y="45" width="15" height="28" rx="7" fill="#7c6cff" stroke="#0d0f1a" stroke-width="3"/><rect x="86" y="45" width="15" height="28" rx="7" fill="#7c6cff" stroke="#0d0f1a" stroke-width="3"/>';
  const torre = (x, y, w, c, v) => `<path d="M${x} ${y}h${w}V330H${x}z" fill="${c}"/>${v ? Array.from({ length: Math.floor((w - 10) / 16) * Math.floor((290 - y) / 22) }, (_, i) => { const n = Math.floor((w - 10) / 16); return (i * 7 + x) % 5 < 2 ? `<path d="M${x + 8 + (i % n) * 16} ${y + 12 + Math.floor(i / n) * 22}h8v11h-8z" fill="#ffd98a" opacity="${.45 + (i * 3 % 5) / 10}"/>` : ''; }).join('') : ''}`;
  globalThis.PATIO_JOVEN = `<svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ocaso" x2="0" y2="1"><stop stop-color="#151238"/><stop offset=".55" stop-color="#55308f"/><stop offset="1" stop-color="#ff7d6b"/></linearGradient><linearGradient id="cancha" x2="0" y2="1"><stop stop-color="#2a2358"/><stop offset="1" stop-color="#14122c"/></linearGradient><linearGradient id="solj" x2="0" y2="1"><stop stop-color="#ffd76a"/><stop offset="1" stop-color="#ff5f7a"/></linearGradient></defs>
    <rect width="600" height="340" fill="url(#ocaso)"/>${[[60, 50], [130, 96], [210, 34], [470, 60], [548, 110], [400, 28], [320, 70], [30, 140]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.6 : 2.4}" fill="#fff" opacity=".8"/>`).join('')}<circle cx="300" cy="262" r="92" fill="url(#solj)"/>
    ${torre(0, 190, 70, '#33245f')}${torre(150, 214, 60, '#33245f')}${torre(390, 206, 64, '#33245f')}${torre(530, 176, 70, '#33245f')}${torre(54, 150, 84, '#1e1740', 1)}${torre(200, 244, 58, '#1e1740', 1)}${torre(350, 236, 54, '#1e1740', 1)}${torre(446, 158, 90, '#1e1740', 1)}
    <path d="M196 168V110M404 168V110" stroke="#0d0f1a" stroke-width="7"/><rect x="186" y="98" width="228" height="62" rx="14" fill="#0f1024" stroke="#7c6cff" stroke-width="4"/><g class="letras" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="42">${[...'RECREO'].map((l, i) => `<text class="l" style="--i:${i}" x="${217 + i * 33.2}" y="144">${l}</text>`).join('')}</g>
    <path d="M0 318h600v182H0z" fill="url(#cancha)"/><path d="M0 318h600" stroke="#7c6cff" stroke-width="3" opacity=".7"/>
    <g fill="none" stroke="#8f83ff" stroke-width="4" opacity=".75"><path d="M-40 500L150 318M640 500L450 318"/><ellipse cx="300" cy="404" rx="128" ry="36"/><path d="M-20 404H172M428 404H620"/></g>
    <path d="M540 330V212" stroke="#0d0f1a" stroke-width="9"/><path d="M500 168h78v56h-78z" fill="#e9ebff" stroke="#0d0f1a" stroke-width="5"/><path d="M526 190h26v20h-26z" fill="none" stroke="#ff5f7a" stroke-width="4"/><path d="M516 226h46" stroke="#ff7d4d" stroke-width="6" stroke-linecap="round"/><path d="M520 229l6 30h26l6-30M530 229l4 30M548 229l-4 30" fill="none" stroke="#fff" stroke-width="2"/>
    <circle cx="440" cy="446" r="20" fill="#ff8a4d"/><path d="M420 446h40M440 426v40M426 432q14 14 0 28M454 432q-14 14 0 28" stroke="#0d0f1a" stroke-width="2.500" fill="none"/>
    <ellipse class="sombra-p" cx="300" cy="410" rx="44" ry="10" fill="#000" opacity=".45"/><g class="bote"><g id="ficha" transform="translate(244 292) scale(1.12)"><!--ficha--></g></g><!--tiza--></svg>`;
  globalThis.PATIO = `<svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="300" fill="#8fd5f3"/><circle cx="508" cy="78" r="42" fill="#ffd034"/><circle cx="508" cy="78" r="60" fill="#ffd034" opacity=".25"/>${nube(96, 84, 1.2)}${nube(396, 52, .9)}
    <path d="M0 230Q120 150 300 206T600 176v110H0z" fill="#8fd07a"/><path d="M0 256Q200 206 600 248v50H0z" fill="#5fb35a"/>
    <path d="M128 142h344v132H128z" fill="#f7bd5b"/><path d="M128 142h344v14H128z" fill="#e39b34"/><path d="M116 144l22-34h324l22 34z" fill="#d6503a"/><path d="M236 104h128v170H236z" fill="#ffd68a"/><path d="M222 108l78-62 78 62z" fill="#f2643d"/><path d="M300 46V16h38l-10 10 10 10h-38" fill="#ffd034" stroke="#7a4b32" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="300" cy="92" r="19" fill="#fff" stroke="#1847aa" stroke-width="5"/><path d="M300 92V80M300 92l8 5" stroke="${T}" stroke-width="4" stroke-linecap="round"/><rect x="203" y="115" width="194" height="46" rx="12" fill="#1847aa" stroke="#fff" stroke-width="4"/><g class="letras" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="37">${[...'RECREO'].map((l, i) => `<text class="l" style="--i:${i}" x="${227 + i * 29.2}" y="151">${l}</text>`).join('')}</g>
    <path d="M272 274v-68a28 28 0 0156 0v68z" fill="#7a4b32"/><path d="M300 178v96" stroke="#5a2f1c" stroke-width="4"/>${vent(144, 182)}${vent(188, 182)}${vent(374, 182)}${vent(418, 182)}
    ${cop(64, 208, 1)}${cop(540, 204, 1.08)}
    <path d="M0 270h600v230H0z" fill="#1f56c9"/><path d="M0 270h600v10H0z" fill="#1847aa"/><path d="M-58 500L118 280M658 500L482 280" stroke="#fff" stroke-width="6" opacity=".75"/>
    <g stroke="#fff" stroke-width="5" stroke-linejoin="round">${cas(-72, 72, 286, 300, '#1847aa')}${cas(-144, 0, 300, 318, '#ff8fc0')}${cas(0, 144, 300, 318, '#38b35a')}${cas(-72, 72, 318, 340, '#ffd034')}${cas(-144, 0, 340, 370, '#7fd6f7')}${cas(0, 144, 340, 370, '#f2643d')}${cas(-72, 72, 370, 420, '#1847aa')}</g>
    <ellipse class="sombra-p" cx="300" cy="402" rx="38" ry="9" fill="${T}" opacity=".45"/><g class="bote"><g id="ficha" transform="translate(250 302) scale(1)"><!--ficha--></g></g><!--tiza--></svg>`;
}

const NOMBRES = (() => {
  const m = {};
  const poner = (art, l) => l.split(' ').forEach(p => { const [k, n = k] = p.split('='); m[k] = art + ' ' + n.replace(/_/g, ' '); });
  poner('la', 'pelota vaca silla cama llave mesa mochila vela leche oveja mano nariz bici guitarra flor bombilla oreja mariposa lunaLlena=luna_llena rana ola tortuga camiseta zanahoria carta casa lluvia seta rueda nieve playa gallina abeja arana=araña serpiente corona montana=montaña ciudad campana nina=niña abuela planta cueva gota lunaNueva=luna_nueva lunaCuarto=media_luna lunaCreciente=luna_creciente');
  poner('el', 'tren coche pan zapato lapiz=lápiz leon=león gato perro sol hospital dino=dinosaurio arbol=árbol pez caballo pato libro gorro velero avion=avión platano=plátano helado movil=móvil pajaro=pájaro autobus=autobús ojo cerdo elefante huevo tractor colegio castillo teatro cactus paraguas fuego tambor bebe=bebé casco=casco_de_caballero bombero=casco_de_bombero molino latido=corazón cepillo jabon=jabón otono=otoño cubito=cubito_de_hielo volcan=volcán semaforo=semáforo telViejo=teléfono_antiguo dolmen acueducto vapor vasoLleno=vaso_lleno vasoVacio=vaso_vacío vasoMedio=vaso_por_la_mitad rectangulo=rectángulo cascoBici=casco_de_la_bici');
  poner('las', 'tijeras piramides=pirámides'); m.hacha = 'el hacha';
  const COLOR = { '#d6263b': 'rojo', '#1f56c9': 'azul', '#ffd034': 'amarillo', '#38b35a': 'verde', '#f58a1f': 'naranja', '#8a4fd0': 'morado', '#ff8fc0': 'rosa', '#7a4a22': 'marrón', '#1a1a1a': 'negro', '#ffffff': 'blanco' };
  const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'], FEM = n => n === 1 ? 'una' : NUM[n], DE = { manzana: 'manzana', estrella: 'estrella', flor: 'flor', pez: 'pez' }, PL = { manzana: 'manzanas', estrella: 'estrellas', flor: 'flores', pez: 'peces' };
  const cuantos = v => { const [n, q] = v.split(':'); return (q === 'pez' ? +n === 1 ? 'un' : NUM[n] : FEM(+n)) + ' ' + (+n === 1 ? DE : PL)[q]; };
  const OTROS = {
    emo: v => 'la cara ' + ({ alegre: 'alegre', triste: 'triste', enfadado: 'enfadada', miedo: 'de miedo' })[v],
    fig: v => ({ 0: 'el círculo', 3: 'el triángulo', 4: 'el cuadrado', 5: 'el pentágono', 6: 'el hexágono' })[v],
    cont: cuantos, varios: cuantos, grupo: cuantos,
    plato: v => +v ? 'el plato con ' + NUM[v].replace(/^uno$/, 'una') + (+v === 1 ? ' manzana' : ' manzanas') : 'el plato vacío', num: v => 'el ' + NUM[v], globo: v => 'el globo ' + COLOR[v], torre: v => 'la torre de ' + (+v === 1 ? 'un bloque' : NUM[v] + ' bloques'),
    billete: v => 'el billete de ' + v + ' euros', moneda: v => 'la moneda de ' + v + (+v === 1 ? ' euro' : ' euros'), contenedor: v => 'el contenedor ' + v.replace('marron', 'marrón'),
    cuerpo: v => ({ esfera: 'la esfera', cubo: 'el cubo', cono: 'el cono', cilindro: 'el cilindro', piramide: 'la pirámide' })[v],
    flecha: v => 'la flecha hacia ' + (/(ch|d)a$/.test(v) ? 'la ' : '') + v, letra: v => 'la letra ' + v, palabra: v => 'la palabra «' + v.toLowerCase() + '»',
    vagon: v => 'el ' + ['', 'primer', 'segundo', 'tercer', 'cuarto', 'quinto'][v] + ' vagón', tam: v => 'la pelota ' + ({ 84: 'grande', 50: 'mediana', 26: 'pequeña' })[v],
    reloj: v => { const [h, min] = v.split(':').map(Number); return 'el reloj que marca ' + (h === 1 ? 'la 1' : 'las ' + h) + (min === 30 ? ' y media' : min ? ' y ' + min : ' en punto'); },
    frac: v => ({ '1:2': 'la mitad', '1:4': 'un cuarto', '2:3': 'dos tercios', '3:4': 'tres cuartos' })[v],
    pos: v => 'la pelota ' + ({ dentro: 'dentro', fuera: 'fuera', encima: 'encima', sobre: 'encima', debajo: 'debajo', lado: 'al lado' })[v]
  };
  return k => { const i = k.indexOf(':'); return i < 0 ? m[k] : OTROS[k.slice(0, i)]?.(k.slice(i + 1)); };
})();
const nombrar = k => NOMBRES(k) || '';

const ORD = ['1º', '2º', '3º', '4º', '5º', '6º'];
const CURSOS = { infantil: ['Infantil', '4', 'Infantil, 4 años', '2º de Infantil'], infantil5: ['Infantil', '5', 'Infantil, 5 años', '3º de Infantil'],
  ...Object.fromEntries(ORD.map((o, i) => ['p' + (i + 1), ['Primaria', o, o + ' de Primaria', `${i + 6} y ${i + 7} años`]])),
  eso: ['ESO', '1º', '1º de ESO', '12 y 13 años'], eso2: ['ESO', '2º', '2º de ESO', '13 y 14 años'], eso3: ['ESO', '3º', '3º de ESO', '14 y 15 años'],
  eso4c: ['ESO', '4º', '4º de ESO, ciencias', 'Ciencias'], eso4l: ['ESO', '4º', '4º de ESO, letras', 'Letras'],
  bach1c: ['Bachillerato', '1º', '1º de Bachillerato, ciencias', 'Ciencias'], bach1l: ['Bachillerato', '1º', '1º de Bachillerato, letras', 'Letras'],
  bach2c: ['Bachillerato', '2º', '2º de Bachillerato, ciencias', 'Ciencias'], bach2l: ['Bachillerato', '2º', '2º de Bachillerato, letras', 'Letras'],
  enb1: ['Inglés', 'B1', 'Inglés B1', 'Intermedio'], enb2: ['Inglés', 'B2', 'Inglés B2', 'Intermedio alto'], enc1: ['Inglés', 'C1', 'Inglés C1', 'Avanzado'], enc2: ['Inglés', 'C2', 'Inglés C2', 'Dominio'], enpro: ['Inglés', 'PRO', 'Inglés profesional', 'Para trabajar'] };
const ETAPAS = { Infantil: 'Se juega sin leer, tocando dibujos', Primaria: 'De 6 a 12 años', ESO: 'De 12 a 16 años. En 4º se separan ciencias y letras', Bachillerato: 'De 16 a 18 años, de ciencias o de letras', Inglés: 'Un camino aparte, del nivel B1 al C2 y al inglés del trabajo' };
const NOMBRE_MATERIA = { naturales: 'Naturales', biologia: 'Biología', geologia: 'Geología', fisica: 'Física', quimica: 'Química', mates: 'Matemáticas', matesl: 'Matemáticas aplicadas', lengua: 'Lengua', literatura: 'Literatura', geografia: 'Geografía', historia: 'Historia', arte: 'Historia del Arte', filosofia: 'Filosofía', latin: 'Latín', griego: 'Griego', economia: 'Economía', ingles: 'Inglés',
  vocabulario: 'Vocabulary', gramatica: 'Grammar', expresiones: 'Idioms', escucha: 'Listening', lectura: 'Reading', empresa: 'Business', correos: 'Emails', entrevista: 'Job interviews', viajes: 'Tourism', tecnologia: 'Technology', salud: 'Healthcare' };
const ALIAS = { 'eso/geologia': 'Geología y Astronomía', 'eso4l/mates': 'Matemáticas A', 'eso4c/mates': 'Matemáticas B', 'bach1l/historia': 'Historia Contemporánea', 'bach2c/historia': 'Historia de España', 'bach2l/historia': 'Historia de España', 'bach2c/filosofia': 'Historia de la Filosofía', 'bach2l/filosofia': 'Historia de la Filosofía', 'bach2l/economia': 'Empresa' };
const PLAN = (() => {
  const l = s => s.split(' '), en = l('vocabulario gramatica expresiones escucha lectura'), prim = l('naturales lengua mates ingles geografia historia');
  return { ...Object.fromEntries(ORD.map((_, i) => ['p' + (i + 1), prim])),
    eso: l('biologia geologia lengua mates ingles geografia historia'), eso2: l('fisica quimica lengua mates ingles geografia historia'),
    eso3: l('biologia geologia fisica quimica lengua mates ingles geografia historia'),
    eso4c: l('biologia geologia fisica quimica mates lengua historia ingles'), eso4l: l('latin economia matesl lengua historia filosofia ingles'),
    bach1c: l('mates fisica quimica biologia geologia lengua filosofia ingles'), bach1l: l('historia latin griego economia matesl literatura lengua filosofia ingles'),
    bach2c: l('mates fisica quimica biologia geologia lengua historia filosofia ingles'), bach2l: l('geografia arte latin griego economia matesl lengua historia filosofia ingles'),
    enb1: en, enb2: en, enc1: en, enc2: en, enpro: l('empresa correos entrevista viajes tecnologia salud') };
})();
const bancoDe = e => 'x' + e.replace(/^(eso4|bach\d)[cl]$/, '$1');
const SEPARADAS = { 'eso/biologia': ['naturales', [2, 0, 99]], 'eso/geologia': ['naturales', [0, 0, 99], [1, 0, 99]], 'eso2/fisica': ['naturales', [1, 0, 99], [2, 0, 23]], 'eso2/quimica': ['naturales', [0, 0, 99], [2, 24, 99]] };
const HEREDA = { 'geologia-0': 'naturales-0', 'geologia-1': 'naturales-1', 'biologia-0': 'naturales-2', 's-quimica-0': 's-naturales-0', 's-fisica-0': 's-naturales-1', 's-fisica-1': 's-naturales-2' };

const REPARTO = {
  lengua: ['6 7 8 9 11 12 13 14 15 16 17 25 28 45 46 47 49 51 56 57 58 59 60 61 62 66 67 68 69 70 71 72 73 74 75 76 77 78 79 82 83 84 86 87 88',
    '11 19 20 21 22 23 24 30 31 33 35 43 44 45 46 47 48 49 50 52 53 54 58 59 61 63 64 65 66 71 73 76 77 78 79 80 81 82',
    '14 17 20 21 22 23 24 26 27 28 29 34 35 39 41 50 56 57 58 60 61 62 63 64 65 66 67 68 71 72 73 78 79 80 81 82 84 85 86'],
  mates: ['8 12 15 19 21 22 27 28 31 32 37 38 39 40 43 46 52 54 55 56 61 62 63 64 65 66 67 68 71 72 74 76 77 78 79 80 81 82 83 85 86 87 88',
    '5 13 14 15 17 18 19 29 34 37 38 39 42 43 47 48 49 52 53 54 55 56 57 58 59 61 62 63 64 66 67 69 70 74 75 79 80 81 82 83',
    '10 12 19 28 30 33 34 36 37 38 39 42 43 45 46 47 55 56 59 60 61 62 63 64 65 70 71 72 73 74 75 76 77 78 79 82 83'],
  ingles: ['11 15 18 24 26 27 28 35 36 37 38 39 42 43 44 45 46 50 53 54 55 56 57 59 60 62 63 64 65 66 67 68 69 72 75 76 78 84 85 86',
    '14 16 19 28 34 35 36 37 39 41 42 53 54 55 56 57 58 59 60 61 62 63 64 66 71 72 74 75 76 77 78 80 81 82 84 85 86 87 88 89 90',
    '8 12 13 15 16 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 43 44 47 48 49 50 51 53 54 55 56 62 63 68 71 77 78 79 80 82 83 93'],
  naturales: ['3 11 14 16 19 27 28 33 38 39 40 41 43 44 45 46 47 48 51 52 53 54 55 57 58 59 65 66 67 68 72 76 77 78 79 80 81 82 83 85 86',
    '8 10 11 12 13 14 15 16 17 18 19 20 25 31 35 36 43 46 48 53 54 55 58 59 60 61 62 63 64 65 66 68 69 72 73 74 77 78 79 81 82 83',
    '10 12 13 16 17 22 24 25 26 30 31 32 33 34 35 36 48 49 51 52 53 54 57 58 61 62 63 64 65 68 72 77 78 79 80 81 82 83'],
  geografia: ['4 6 9 10 11 12 14 17 24 30 34 35 36 37 41 42 43 44 45 47 50 51 52 63 64 65 66 68 70 71 72 73 74 75 76 78 79 81 83 84 85',
    '3 4 5 8 9 13 14 16 17 22 23 26 27 29 33 34 37 42 43 45 46 47 49 50 51 53 54 55 56 60 61 65 68 73 75 76 77',
    '0 1 5 6 11 12 17 19 25 26 27 28 29 30 31 35 46 47 48 49 50 51 62 63 64 65 66 67 68 69 70 71 79 80 81 82 83 84 85 86'],
  historia: ['3 14 16 17 20 21 23 24 27 28 29 34 35 36 49 50 51 52 53 54 55 56 57 59 60 61 62 63 64 65 66 69 78 79 80 81 82 84 85',
    '3 6 8 11 12 13 15 16 17 18 20 39 40 41 42 43 44 45 46 47 48 49 50 51 52 55 57 58 59 60 62 63 64 65 69 70 72 73 74 75 76',
    '7 8 13 14 15 17 19 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 76 77 78 83']
};
for (const a in REPARTO) REPARTO[a] = REPARTO[a].map(l => new Set(l.split(' ').map(Number)));

const BANCO = {}, listas = {}, archivos = {};
const llenar = (e, m) => { for (const a in m) for (const n in m[a]) { const d = ((BANCO[e] ||= {})[a] ||= [])[n] ||= { nombre: m[a][n].nombre, q: [], g: m[a][n].g || [] }; Object.assign(d.q, m[a][n].q); } };
const bajar = f => archivos[f] ||= new Promise((si, no) => { const s = document.createElement('script'); s.src = f + '.js'; s.onload = si; s.onerror = () => { delete archivos[f]; s.remove(); no(Error(f)); }; document.head.append(s); });
const cargar = c => listas[c] ? Promise.resolve() : bajar('datos/' + bancoDe(c).slice(1)).then(() => { listas[c] = true; });
const cursoDe = ([k, n, i]) => k.includes('.') ? k.split('.')[0].slice(1) : k.startsWith('p-') ? 'p' + (n * 2 + (REPARTO[k.slice(2)][n].has(+i) ? 2 : 1)) : k.startsWith('i-') ? 'infantil' : k.startsWith('j-') ? 'infantil5' : k.startsWith('s-') ? 'eso2' : 'eso';
const esDe = (id, e) => { const c = cursoDe(id); return c === e || (bancoDe(e) === 'x' + c && id[0].includes('.') && PLAN[e].includes(id[0].split('.')[1])); };

const DIARIO = (() => {
  const hoy = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
  const ESPERA = [1, 3, 7], TOPE = 800, DIAS = 70;
  const fallar = (yo, f) => {
    const r = yo.rep ||= {}; delete r[f]; r[f] = [0, hoy() + ESPERA[0]];
    const k = Object.keys(r); if (k.length > TOPE) delete r[k[0]];
  };
  const acertar = (yo, f) => {
    const r = yo.rep?.[f]; if (!r) { if (yo.fallos.includes(f)) fallar(yo, f); return false; }
    if (r[1] > hoy()) return false;
    if (r[0] >= 2) { delete yo.rep[f]; return true; }
    r[0]++; r[1] = hoy() + ESPERA[r[0]]; return false;
  };
  const tocan = yo => Object.keys(yo.rep || {}).filter(k => yo.rep[k][1] <= hoy());
  const dia = yo => {
    const d = yo.dias ||= {}, h = hoy(); if (!d[h]) { d[h] = { s: 0, m: {} }; for (const k in d) if (+k < h - DIAS) delete d[k]; } return d[h];
  };
  const apuntar = (yo, e, a, ok) => { const m = dia(yo).m, c = m[e + '/' + a] ||= [0, 0]; c[1]++; if (ok) c[0]++; };
  const sumar = (yo, de, a = 0) => {
    const t = { s: 0, ok: 0, n: 0, dias: 0, m: {} }, h = hoy();
    for (let i = h - de; i <= h - a; i++) { const d = yo.dias?.[i]; if (!d) continue; let n = 0; t.s += d.s; for (const k in d.m) { const c = t.m[k] ||= [0, 0]; c[0] += d.m[k][0]; c[1] += d.m[k][1]; t.ok += d.m[k][0]; n += d.m[k][1]; } t.n += n; if (n || d.s > 59) t.dias++; }
    return t;
  };
  return { hoy, fallar, acertar, tocan, dia, apuntar, sumar };
})();

const ROPA = {
  gorra: ['Gorra', 'cabeza', 'estrellas', 3, '<path d="M22 24Q24-6 50-7q26 1 28 31-28-9-56 0z" fill="#e5484d"/><path d="M50-7q26 1 28 31-10-3-20-4Q60 2 50-7z" fill="#bf3036"/><path d="M58 19q30-4 42 10-22 2-42-2z" fill="#bf3036"/><circle cx="50" cy="-7" r="4" fill="#ffd034"/>'],
  lazo: ['Lazo', 'cabeza', 'estrellas', 6, '<path d="M50 8Q28-14 24 4t26 10zM50 8Q72-14 76 4T50 14z" fill="#ff6fae"/><path d="M50 8Q36 0 24 4q0 16 26 10zM50 8q14-8 26-4 0 16-26 10z" fill="#e04b8e"/><circle cx="50" cy="10" r="7" fill="#ffa3cc"/>'],
  fiesta: ['Gorro de fiesta', 'cabeza', 'retos', 3, '<path d="M50-24L74 21Q50 13 26 21z" fill="#4aa8ff"/><path d="M42-9l15 2 5 9-25-3zM33 8l35 4 5 8q-22-6-46 0z" fill="#ffd034"/><circle cx="50" cy="-24" r="7" fill="#ff6fae"/>'],
  lana: ['Gorro de lana', 'cabeza', 'estrellas', 15, '<path d="M20 20Q20-12 50-12t30 32z" fill="#2fb37c"/><path d="M35-7q-5 12-5 24M50-11v26M65-7q5 12 5 24" stroke="#228c60" stroke-width="3" fill="none"/><rect x="16" y="14" width="68" height="13" rx="6.500" fill="#eafff4"/><circle cx="50" cy="-14" r="8" fill="#eafff4"/>'],
  mago: ['Sombrero de mago', 'cabeza', 'retos', 10, '<path d="M54-30L76 16H24z" fill="#5b3fc4"/><path d="M54-30L76 16H56z" fill="#4530a0"/><ellipse cx="50" cy="18" rx="44" ry="8" fill="#5b3fc4"/><path d="M26 12q24 8 48 0l2 6q-26 8-52 0z" fill="#ffd034"/><path d="M46-8l2 5 5 .5-4 3.500 1.500 5-4.500-3-4.500 3 1.500-5-4-3.500 5-.5z" fill="#ffd034"/>'],
  corona: ['Corona', 'cabeza', 'estrellas', 60, '<path d="M22 22L16-12l18 14L50-20 66 2 84-12 78 22q-28-8-56 0z" fill="#ffd034" stroke="#c99500" stroke-width="2.500" stroke-linejoin="round"/><circle cx="50" cy="8" r="5" fill="#e5484d"/><circle cx="33" cy="11" r="3.500" fill="#4aa8ff"/><circle cx="67" cy="11" r="3.500" fill="#4aa8ff"/>'],
  redondas: ['Gafas redondas', 'cara', 'estrellas', 10, '<g fill="#fff" fill-opacity=".25" stroke="#10214a" stroke-width="4"><circle cx="33" cy="47" r="14"/><circle cx="67" cy="47" r="14"/><path d="M47 46q3-3 6 0M19 45L6 40M81 45l13-5" fill="none"/></g>'],
  sol: ['Gafas de sol', 'cara', 'duelos', 3, '<path d="M14 38h72v6q-2 18-18 18-12 0-16-15h-4q-4 15-16 15-16 0-18-18z" fill="#1b2140"/><path d="M22 43h14l-8 12q-6-4-6-12zM58 43h14l-8 12q-6-4-6-12z" fill="#5a6cb0"/>'],
  estrellas: ['Gafas de estrella', 'cara', 'estrellas', 40, '<g fill="#ffd034" stroke="#c99500" stroke-width="3" stroke-linejoin="round"><path d="M32 29l5.500 11 12 2-8.700 8.400 2 12L32 57l-10.800 5.400 2-12L14.500 42l12-2zM68 29l5.500 11 12 2-8.700 8.400 2 12L68 57l-10.800 5.400 2-12L50.500 42l12-2z"/></g><g fill="#1b2140"><circle cx="32" cy="47" r="7"/><circle cx="68" cy="47" r="7"/></g>'],
  bufanda: ['Bufanda', 'cuello', 'estrellas', 20, '<path d="M18 84q32 16 64 0l3 11q-35 17-70 0z" fill="#e5484d"/><path d="M60 92l14-3 6 22-15 3z" fill="#bf3036"/><path d="M30 89l2 11M46 92v11M62 91l-1 10" stroke="#ffd0d2" stroke-width="4"/>'],
  pajarita: ['Pajarita', 'cuello', 'duelos', 6, '<path d="M50 93L28 82v22zM50 93l22-11v22z" fill="#4aa8ff"/><path d="M50 93L28 82v11zM50 93l22-11v11z" fill="#7cc2ff"/><circle cx="50" cy="93" r="5.500" fill="#1f6fd0"/>'],
  medallon: ['Medalla', 'cuello', 'retos', 20, '<path d="M26 82l20 15h8l20-15" fill="none" stroke="#e5484d" stroke-width="6"/><circle cx="50" cy="101" r="11" fill="#ffd034" stroke="#c99500" stroke-width="2.500"/><path d="M50 94l2 4.500 5 .5-3.700 3.300 1.200 5-4.500-2.700-4.500 2.700 1.200-5-3.700-3.300 5-.5z" fill="#fff"/>'],
  cielo: ['Fondo de cielo', 'fondo', 'estrellas', 8, '<circle cx="50" cy="50" r="58" fill="#8fd6f5"/><path d="M4 74a12 12 0 012-22 16 16 0 0128 4 10 10 0 01-2 18zM72 34a8 8 0 012-15 12 12 0 0121 3 7 7 0 01-1 12z" fill="#fff"/>'],
  selva: ['Fondo de selva', 'fondo', 'estrellas', 30, '<circle cx="50" cy="50" r="58" fill="#2fa866"/><path d="M-4 30Q24 24 30-4 2-2-4 30zM104 30Q76 24 70-4q28 2 34 34zM-6 62q20 6 20 34-20-8-20-34zM106 62q-20 6-20 34 20-8 20-34z" fill="#1d7a49"/>'],
  espacio: ['Fondo del espacio', 'fondo', 'retos', 7, '<circle cx="50" cy="50" r="58" fill="#1d1a52"/><g fill="#fff"><circle cx="12" cy="22" r="2"/><circle cx="88" cy="18" r="2.500"/><circle cx="4" cy="58" r="1.800"/><circle cx="97" cy="60" r="2"/><circle cx="30" cy="3" r="1.800"/></g><circle cx="88" cy="88" r="11" fill="#ff8f5c"/><ellipse cx="88" cy="88" rx="18" ry="4" fill="none" stroke="#ffd9a0" stroke-width="3" transform="rotate(-20 88 88)"/>'],
  arcoiris: ['Fondo de arcoíris', 'fondo', 'estrellas', 100, '<circle cx="50" cy="50" r="58" fill="#dff3ff"/><g fill="none" stroke-width="8"><path d="M-2 66a52 52 0 01104 0" stroke="#f2643d"/><path d="M6 66a44 44 0 0188 0" stroke="#ffd034"/><path d="M14 66a36 36 0 0172 0" stroke="#38b35a"/><path d="M22 66a28 28 0 0156 0" stroke="#4aa8ff"/></g>']
};
const SITIOS = { cabeza: 'Cabeza', cara: 'Cara', cuello: 'Cuello', fondo: 'Fondo' };
const vestido = (a, r = {}, cascos = '') => { const p = s => ROPA[r[s]]?.[1] === s ? ROPA[r[s]][4] : ''; return p('fondo') + (CARAS[a] || CARAS.zorro) + p('cuello') + p('cara') + (p('cabeza') || cascos); };
const caraDe = d => `<svg viewBox="0 0 100 100" class="con-ropa" aria-hidden="true">${vestido(d.avatar, d.ropa)}</svg>`;

const LECTURA = (() => {
  const ES = 'es-ES', EN = 'en-GB';
  const clave = (t, l) => { let h = 2166136261; for (const c of new TextEncoder().encode(l + t)) h = Math.imul(h ^ c, 16777619) >>> 0; return h.toString(36).padStart(7, '0'); };
  const SALUDO = '¡Hola! Vamos a aprender jugando.', BIEN = '¡Muy bien!';
  const casi = nombre => nombre ? `Casi. Has tocado ${nombre}. Mira, es este.` : 'Casi. Mira, es este.';
  const antes = (q, { mini, ingles, orden = [], nuevo = '' }) => {
    if (mini) return q.en ? [['Toca', ES], [q.en, EN]] : [[q.p, ES]];
    if (q.en) return [[q.en, EN]];
    if (nuevo) return /^(Ordena|Une|Escribe|Completa|Clasifica|En |¿)|[áéíóúñ]/.test(q.p) ? [[q.p.replace('___', ', hueco, '), ES]] : [[q.p.replace('___', '...'), EN], ...(q.o ? orden.map(k => [q.o[k], EN]) : [])];
    if (ingles && /^(«[^»]*[a-z]|One)/.test(q.p)) return [[q.p.replace('___', '...'), EN]]; // frases en inglés con hueco
    return [[q.p.replace('___', ', hueco, '), ES], ...(q.o && !ingles ? orden.map(k => [q.o[k], ES]) : [])];
  };
  const despues = (q, { mini, acierto, nombre, nuevo = '' }) => mini
    ? [[acierto ? BIEN : casi(nombre), ES], q.en ? [q.en, EN] : [q.x, ES]]
    : [[q.x, /^enc/.test(nuevo) ? EN : ES], ...(q.m ? [[q.m, /^enc/.test(nuevo) ? EN : ES]] : [])];
  return { clave, SALUDO, BIEN, casi, antes, despues };
})();

const EFECTOS = (() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)'); let ahorro = false, sueno = false;
  const calma = { get matches() { return quieto.matches || ahorro; } }; // sin animaciones: lo pide el sistema o el modo ahorro
  const tiza = (g, d) => `<svg viewBox="-80 -80 160 160" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(${g})">${d}</g></svg>`;
  const IZQ = [
    tiza(0, '<circle r="34"/><path d="M0-52v-18M0 52v18M-52 0h-18M52 0h18M37-37l12-12M-37-37l-12-12M37 37l12 12M-37 37l-12 12"/>'),
    tiza(8, '<path d="M-30 30L0-34 30 30M-19 8h38"/>'),
    tiza(-10, '<path transform="translate(0 8) scale(1.2)" d="M0-44l13 28 31 4-23 21 6 31-27-15-27 15 6-31-23-21 31-4z"/>')];
  const DER = [
    tiza(14, '<path transform="translate(0 -18) scale(.84)" d="M0-60l40 54-40 66-40-66zM0-60V60M-40-6h80M0 60q-26 24 0 44t0 14"/>'),
    tiza(-10, '<path transform="scale(1.200)" d="M0 30Q-52-4-30-28 -10-44 0-20 10-44 30-28 52-4 0 30z"/>'),
    tiza(0, '<path transform="translate(0 8)" d="M-46 24a24 24 0 012-48 32 32 0 0160-6 26 26 0 0124 54z"/>')];
  const colina = (d, c, n) => `<svg class="colina ${n}" viewBox="0 0 1200 220" preserveAspectRatio="none"><path d="${d}" fill="${c}"/></svg>`;
  const arbol = n => `<svg class="pieza arbol ${n}" viewBox="0 0 100 130"><path d="M43 60h14v70H43z" fill="#113174"/><circle cx="50" cy="38" r="36" fill="#173f97"/><circle cx="25" cy="60" r="24" fill="#173f97"/><circle cx="75" cy="60" r="24" fill="#173f97"/></svg>`;
  const COLEGIO = '<svg class="pieza colegio" viewBox="0 0 200 180"><path d="M100 34V4h30l-9 9 9 9h-26v12zM2 86l98-56 98 56z" fill="#113174"/><path d="M15 84h170v96H15z" fill="#173f97"/><g fill="#3f70d8"><path d="M33 104h26v26H33zM141 104h26v26h-26zM84 128h32v52H84z"/><circle cx="100" cy="66" r="11"/></g></svg>';
  const fondo = document.createElement('div');
  fondo.id = 'fondo'; fondo.setAttribute('aria-hidden', 'true');
  fondo.innerHTML = `<div class="tizas izq">${IZQ.join('')}</div><div class="tizas der">${DER.join('')}</div><div class="paisaje">${colina('M0 130Q160 50 330 116T690 96t300 12 210-22v134H0z', '#1c4eb8', 'lejos')}<div class="cerca">${arbol('a1')}${arbol('a2')}${arbol('a3')}${COLEGIO}${arbol('a4')}</div>${colina('M0 180Q300 140 620 172T1200 158v62H0z', '#15398a', 'suelo')}</div>`;
  document.body.prepend(fondo);
  let mx = 0, pedido = 0;
  const mover = () => { pedido = 0; fondo.style.setProperty('--mx', mx.toFixed(3)); fondo.style.setProperty('--sy', Math.min(scrollY, 600)); };
  const pedir = () => { if (!calma.matches) pedido ||= requestAnimationFrame(mover); };
  if (matchMedia('(hover:hover)').matches) { addEventListener('scroll', pedir, { passive: true }); addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; pedir(); }, { passive: true }); }
  const COLORES = ['#ffd034', '#f2643d', '#38b35a', '#ff8fc0', '#7fd6f7', '#fff'];
  let lienzo, trozos = [], antes = 0;
  const cuadro = t => {
    const c = lienzo.getContext('2d'), dt = Math.min(32, t - antes || 16) / 16; antes = t;
    c.clearRect(0, 0, lienzo.width, lienzo.height);
    trozos = trozos.filter(p => (p.vida -= dt) > 0 && p.y < innerHeight + 20);
    for (const p of trozos) {
      p.vy += .22 * dt; p.vx *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
      c.save(); c.scale(lienzo.k, lienzo.k); c.translate(p.x, p.y); c.rotate(p.a); c.globalAlpha = Math.min(1, p.vida / 18); c.fillStyle = p.c;
      if (p.f) { c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? p.r * .5 : p.r * 1.15, g = i * Math.PI / 5; c.lineTo(Math.sin(g) * r, -Math.cos(g) * r); } c.fill(); } else c.fillRect(-p.r / 2, -p.r, p.r, p.r * 1.7 * Math.abs(Math.cos(p.a * 1.7)) + 1);
      c.restore();
    }
    if (trozos.length) requestAnimationFrame(cuadro); else { lienzo.remove(); lienzo = null; }
  };
  const echar = l => {
    if (calma.matches || sueno) return;
    trozos.push(...l);
    if (!lienzo) { lienzo = document.createElement('canvas'); lienzo.id = 'confeti'; lienzo.k = Math.min(2, devicePixelRatio || 1); lienzo.width = innerWidth * lienzo.k; lienzo.height = innerHeight * lienzo.k; document.body.append(lienzo); antes = 0; requestAnimationFrame(cuadro); }
  };
  const azar = (a, b) => a + Math.random() * (b - a);
  const trozo = o => ({ r: azar(5, 9), a: azar(0, 6), va: azar(-.2, .2), c: COLORES[Math.floor(azar(0, 6))], f: Math.random() < .4, ...o });
  const estallar = (el, n = 26) => { const r = el?.getBoundingClientRect(); if (r) echar(Array.from({ length: n }, () => trozo({ x: r.left + r.width * azar(.2, .8), y: r.top + r.height / 2, vx: azar(-6, 6), vy: azar(-9, -3), vida: azar(40, 70) }))); };
  const fiesta = () => echar(Array.from({ length: innerWidth < 600 ? 80 : 140 }, () => trozo({ x: azar(0, innerWidth), y: azar(-innerHeight * .6, -10), vx: azar(-1.5, 1.5), vy: azar(1, 4), vida: azar(120, 210) })));
  let audio;
  const oir = () => { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state !== 'running' && !document.hidden) audio.resume(); } catch {} return audio; };
  const nota = (f, i, d, v, tipo, salida) => { const o = audio.createOscillator(), g = audio.createGain(); o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(.0001, i); g.gain.exponentialRampToValueAtTime(v, i + .015); g.gain.exponentialRampToValueAtTime(.0001, i + d); o.connect(g).connect(salida); o.start(i); o.stop(i + d + .03); };
  const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = n => 440 * 2 ** ((SEMI[n[0]] + 12 * (+n[1] + 1) - 69) / 12), notas = t => t.trim().split(/\s+/);
  const VOZ = `E5 - G5 - E5 D5 C5 -  D5 - G4 - B4 - D5 -  C5 - E5 - A5 G5 E5 -  F5 - E5 D5 C5 - - -
    E5 - G5 - C6 B5 G5 -  D5 - E5 D5 B4 - G4 -  A4 C5 - F5 E5 - D5 -  C5 - - G4 C5 - - -
    A5 - F5 - A5 - C6 -  G5 - E5 - C5 - E5 -  F5 E5 D5 - A4 - D5 -  G5 - - F5 D5 - B4 -
    G5 - E5 - B4 - E5 -  A5 - G5 E5 C5 - - -  D5 - F5 - G5 F5 D5 -  C5 - E5 - C5 - - -`.trim().split(/\s+/);
  const BAJO = 'C3 G2 A2 F2 C3 G2 F2 C3 F2 C3 D3 G2 E3 A2 G2 C3'.split(' ');
  const ACORDE = { C3: 'E4 G4', G2: 'D4 G4', A2: 'E4 A4', F2: 'F4 A4', D3: 'F4 A4', E3: 'E4 G4' };
  const PASOS = { nino: 60 / 108 / 2, joven: 60 / 84 / 2 };
  const J_ACORDES = ['A3 C4 E4 G4', 'F3 A3 C4 E4', 'C4 E4 G4 B4', 'G3 B3 D4 E4', 'D4 F4 A4 C5', 'E3 G3 B3 D4', 'A3 C4 E4 G4', 'G3 B3 D4 A4'].map(a => a.split(' ')), J_BAJO = 'A2 F2 C3 G2 D3 E2 A2 G2'.split(' ');
  const J_VOZ = `- - E5 - - D5 - C5  - - - - A4 - C5 -  - G4 - - E5 - D5 -  - - - B4 - - - -
    - - F5 - E5 - D5 -  - - B4 - - D5 - -  C5 - - - E5 - G5 -  - - D5 - - - - -
    - - E5 - G5 - E5 -  - A5 - - G5 - - -  E5 - - D5 - - C5 -  - - D5 - B4 - - -
    - - A4 - C5 - F5 -  - E5 - - D5 - B4 -  - - C5 - - A4 - -  - - - - - - - -`.trim().split(/\s+/);
  let ruido, eco;
  const golpe = (i, d, v, paso) => { ruido ||= (() => { const b = audio.createBuffer(1, audio.sampleRate * .3, audio.sampleRate), c = b.getChannelData(0); for (let k = 0; k < c.length; k++) c[k] = Math.random() * 2 - 1; return b; })(); const s = audio.createBufferSource(), g = audio.createGain(), f = audio.createBiquadFilter(); s.buffer = ruido; f.type = paso > 5000 ? 'highpass' : 'bandpass'; f.frequency.value = paso; g.gain.setValueAtTime(v, i); g.gain.exponentialRampToValueAtTime(.0001, i + d); s.connect(f).connect(g).connect(volumen); s.start(i); s.stop(i + d); };
  const bombo = i => { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.setValueAtTime(120, i); o.frequency.exponentialRampToValueAtTime(42, i + .12); g.gain.setValueAtTime(.24, i); g.gain.exponentialRampToValueAtTime(.0001, i + .26); o.connect(g).connect(volumen); o.start(i); o.stop(i + .3); };
  const compasJoven = (paso, sig) => {
    const s = paso % 8, c = (paso >> 3) % 8, i = sig + (s % 2 ? .05 : 0), v = J_VOZ[paso]; // las corcheas pares llegan un pelín tarde
    if (s === 0 || s === 3) J_ACORDES[c].forEach((n, k) => nota(hz(n), i + k * .012, s ? .5 : 1.1, s ? .016 : .026, 'triangle', volumen));
    if (s === 0 || s === 5) nota(hz(J_BAJO[c]), i, .55, .15, 'sine', volumen);
    if (s === 0 || s === 5) bombo(i); if (s === 2 || s === 6) golpe(i, .16, .05, 1900); golpe(i, .05, s % 2 ? .012 : .02, 7500);
    if (v !== '-') { nota(hz(v), i, .6, .05, 'sine', eco); nota(hz(v), i, .5, .028, 'triangle', volumen); }
  };
  const T_VOZ = notas(`E5 - G5 - C6 -  B5 - G5 - E5 -  A5 - C6 - A5 -  G5 - - - - -  D5 - F5 - B5 -  A5 - G5 - F5 -  E5 - G5 - E5 -  D5 - - - - -
    E5 - G5 - C6 -  B5 - G5 - E5 -  A5 - C6 - A5 -  C6 - B5 - A5 -  F5 - A5 - F5 -  G5 - F5 - D5 -  E5 - D5 - B4 -  C5 - - - - -`), T_BAJO = notas('C3 E3 F2 C3 G2 G2 C3 G2 C3 E3 F2 A2 D3 G2 G2 C3');
  const compasTiovivo = (p, i) => {
    const s = p % 6, b = T_BAJO[Math.floor(p / 6)], v = T_VOZ[p];
    if (s === 0) nota(hz(b), i, .5, .13, 'triangle', volumen); if (s === 2 || s === 4) ACORDE[b].split(' ').forEach(n => nota(hz(n), i, .2, .032, 'triangle', volumen));
    if (v !== '-') { nota(hz(v), i, .7, .07, 'sine', volumen); nota(hz(v) * 2, i, .35, .022, 'triangle', volumen); nota(hz(v) * 4, i, .12, .006, 'sine', volumen); }
  };
  const N_VOZ = notas(`E5 - - - G5 - - -  A5 - G5 - E5 - - -  C5 - - D5 E5 - - -  D5 - - - - - - -  E5 - - - G5 - - -  C6 - A5 - G5 - - -  E5 - D5 - C5 - D5 -  C5 - - - - - - -
    A5 - - - G5 - E5 -  F5 - - - A5 - - -  G5 - E5 - D5 - C5 -  D5 - - - - - - -  A5 - - - C6 - - -  G5 - - - E5 - - -  F5 - E5 - D5 - B4 -  C5 - - - - - - -`), N_BAJO = notas('C3 A2 F2 G2 C3 F2 G2 C3 F2 D3 C3 G2 F2 C3 G2 C3'), N_ARP = { C3: 'C4 E4 G4 E4', A2: 'A3 C4 E4 C4', F2: 'F3 A3 C4 A3', G2: 'G3 B3 D4 B3', D3: 'D4 F4 A4 F4' };
  const compasNubes = (p, i) => {
    const s = p % 8, b = N_BAJO[p >> 3], v = N_VOZ[p]; if (s === 0) nota(hz(b), i, 1.6, .11, 'sine', volumen);
    nota(hz(N_ARP[b].split(' ')[s % 4]), i, .7, .028, 'sine', volumen); if (v !== '-') { nota(hz(v), i, 1.1, .06, 'sine', eco); nota(hz(v), i, .9, .03, 'triangle', volumen); }
  };
  const Z_VOZ = notas(`A4 - C5 - E5 - D5 C5  - - C5 - A4 - - -  G4 - C5 - E5 - G5 E5  - - D5 - B4 - - -  A5 - G5 - E5 - D5 C5  - - F5 - E5 - C5 -  E5 - - D5 C5 - G4 -  B4 - - - D5 - - -
    E5 - E5 - D5 - C5 -  C5 - - - A4 - C5 -  G5 - G5 - E5 - D5 -  D5 - - - B4 - D5 -  C6 - B5 - A5 - E5 -  F5 - - - E5 D5 C5 -  E5 - - - G5 - - -  D5 - - - - - - -`), Z_BAJO = notas('A2 F2 C3 G2'), Z_AC = { A2: 'A3 C4 E4', F2: 'A3 C4 F4', C3: 'G3 C4 E4', G2: 'G3 B3 D4' };
  const compasAzotea = (p, i) => {
    const s = p % 8, b = Z_BAJO[(p >> 3) % 4], v = Z_VOZ[p]; if (s % 2 === 0) bombo(i); else golpe(i, .05, .02, 7500); if (s === 2 || s === 6) golpe(i, .14, .05, 1900);
    nota(hz(b) * (s % 4 === 3 ? 2 : 1), i, .2, s % 2 ? .1 : .05, 'triangle', volumen); if (s === 0 || s === 3 || s === 6) Z_AC[b].split(' ').forEach(n => nota(hz(n), i, .22, .018, 'sawtooth', volumen));
    if (v !== '-') { nota(hz(v), i, .28, .018, 'square', eco); nota(hz(v), i, .32, .04, 'triangle', volumen); }
  };
  const L_AC = ['A3 C4 E4 G4 B4 G4 E4 C4', 'F3 A3 C4 E4 G4 E4 C4 A3', 'D3 A3 C4 F4 A4 F4 C4 A3', 'E3 G3 B3 D4 G4 D4 B3 G3'].map(notas), L_VOZ = notas(`E5 - - - - - - -  - - - - D5 - C5 -  A4 - - - - - - -  - - - - B4 - - -  C5 - - - E5 - - -  A5 - - - G5 - - -  F5 - - - E5 - C5 -  D5 - - - - - - -`);
  const compasLluvia = (p, i) => { const s = p % 8, c = (p >> 3) % 4, v = L_VOZ[p]; if (s === 0) { nota(hz(L_AC[c][0]) / 2, i, 2.6, .11, 'sine', volumen); } nota(hz(L_AC[c][s]), i, .9, .03, 'sine', eco); nota(hz(L_AC[c][s]), i, .5, .016, 'triangle', volumen); if (v !== '-') nota(hz(v), i, 1.8, .045, 'sine', eco); };
  const compasPatio = (p, i) => {
    const s = p % 8, b = BAJO[p >> 3], v = VOZ[p];
    if (v !== '-') { nota(hz(v), i, .42, .085, 'triangle', volumen); nota(hz(v) * 2, i, .16, .018, 'sine', volumen); }
    if (s === 0 || s === 4) nota(hz(b), i, .5, .13, 'triangle', volumen);
    if (s === 2 || s === 6) ACORDE[b].split(' ').forEach(n => nota(hz(n), i, .2, .035, 'triangle', volumen));
  };
  const CANCIONES = {
    nino: [['Patio', PASOS.nino, 128, compasPatio], ['Tiovivo', 60 / 132 / 2, 96, compasTiovivo], ['Nubes', 60 / 76 / 2, 128, compasNubes]],
    joven: [['Cancha', PASOS.joven, 128, compasJoven], ['Azotea', 60 / 108 / 2, 128, compasAzotea], ['Lluvia', 60 / 66 / 2, 64, compasLluvia]]
  };
  let estilo = 'nino', cual = 0; const suya = () => CANCIONES[estilo][cual] || CANCIONES[estilo][0], titulo = () => suya()[0];
  const tema = (t, c = cual) => { if (t !== estilo || c !== cual) { estilo = t; cual = c; paso = 0; if (suena) { musica(false); musica(true); } } };
  const cancion = c => tema(estilo, c);
  let vMus = .4, vEf = .16, volumen, reloj, sig = 0, paso = 0, suena = false;
  const programar = () => {
    if (audio.state !== 'running') return;
    volumen.gain.setTargetAtTime(vMus * (sueno ? .45 : 1) * (HABLA.hablando() ? .18 : 1), audio.currentTime, .15);
    if (sig < audio.currentTime) sig = audio.currentTime + .08;
    const [, dura, largo, toca] = suya();
    for (; sig < audio.currentTime + .5; sig += dura * (sueno ? 1.3 : 1), paso = (paso + 1) % largo) toca(paso, sig);
  };
  const musica = si => {
    if (si === suena) { if (si) oir(); return; }
    if (si) { if (!oir()) return; volumen = audio.createGain(); volumen.gain.value = .0001; volumen.connect(audio.destination); eco = audio.createDelay(1); eco.delayTime.value = PASOS.joven * 1.5; { const r = audio.createGain(); r.gain.value = .32; eco.connect(r).connect(eco); eco.connect(volumen); } sig = 0; suena = true; reloj = setInterval(programar, 150); programar(); }
    else { suena = false; clearInterval(reloj); const v = volumen; v.gain.cancelScheduledValues(0); v.gain.setTargetAtTime(0, audio.currentTime, .06); setTimeout(() => v.disconnect(), 700); }
  };
  document.addEventListener('visibilitychange', () => { if (audio) document.hidden ? audio.suspend() : audio.resume(); });
  const tocar = notas => { if (oir()) notas.forEach(([f, t, d, tipo = 'triangle', v = 1]) => nota(f, audio.currentTime + t, d, vEf * (sueno ? .4 : 1) * v, tipo, audio.destination)); };
  for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, () => { if (audio && audio.state !== 'running') audio.resume().catch(() => {}); }, true);
  const volumenes = (m, ef) => { vMus = .86 * m ** 1.5; vEf = Math.max(.0002, .225 * ef ** 1.5); if (suena) volumen.gain.setTargetAtTime(vMus, audio.currentTime, .05); };
  return { oir, tema, cancion, titulo, ahorrar: si => { ahorro = si; }, dormir: si => { sueno = si; }, volumenes, estallar, fiesta, musica, tocar, calma, get suena() { return suena; }, get sonando() { return suena && audio?.state === 'running'; }, get audio() { return audio; } };
})();

const HABLA = (() => {
  const puede = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const NOMBRES = {
    mujer: /elvira|abril|ximena|irene|estrella|triana|vera|m[oó]nica|marisol|conchita|luc[ií]a|helena|laura|google español|sonia|libby|maisie|kate|serena|martha|hazel|susan|stephanie|female|mujer|femenin/i,
    hombre: /[aá]lvaro|arnau|dar[ií]o|el[ií]as|sa[uú]l|teo\b|jorge|pablo|enrique|diego|ryan|thomas|daniel|arthur|oliver|george|\bmale|hombre|masculin/i
  };
  const BUENA = /natural|neural|online|premium|enhanced|mejorad|siri/i, RARA = /eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|espeak/i;
  const lengua = v => v.lang.replace('_', '-').toLowerCase();
  const elegir = (l, quien) => {
    const otra = quien === 'mujer' ? 'hombre' : 'mujer';
    const puntos = v => (lengua(v) === l.toLowerCase() ? 200 : 0) + (NOMBRES[quien].test(v.name) ? 60 : NOMBRES[otra].test(v.name) ? -40 : 0) + (BUENA.test(v.name) ? 35 : 0) + (/google/i.test(v.name) ? 20 : 0) - (RARA.test(v.name) ? 70 : 0);
    return speechSynthesis.getVoices().filter(v => lengua(v).startsWith(l.slice(0, 2))).map(v => [puntos(v), v]).sort((a, b) => b[0] - a[0])[0]?.[1] || null;
  };
  const conMaquina = (t, l, quien, volumen) => {
    if (!puede) return;
    const u = new SpeechSynthesisUtterance(t), v = elegir(l, quien) || (/^(ca|eu|gl)/.test(l) ? elegir('es-ES', quien) : null), suya = v && NOMBRES[quien].test(v.name);
    u.lang = v ? v.lang.replace('_', '-') : l; if (v) u.voice = v; // sin voz en catalán, euskera o gallego, lo lee la de castellano
    u.volume = volumen; u.rate = .92;
    u.pitch = quien === 'mujer' ? 1.12 : suya ? 1 : .75; // si no hay voz de hombre, se hace más grave la que haya
    speechSynthesis.speak(u);
  };
  let grabadas = {}, turno = 0, cola = [], ocupada = false, fuente = null;
  const lista = new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', () => setTimeout(r, 400))).then(() => fetch('voces/lista.json')).then(r => r.ok ? r.json() : {}).then(j => { for (const q in j) grabadas[q] = { carpeta: j[q].carpeta, hay: new Set(j[q].frases.match(/.{7}/g)) }; }).catch(() => {});
  const sonidos = new Map(); // las últimas frases descargadas
  const ruta = (t, l, quien) => { const g = grabadas[quien], h = LECTURA.clave(t, l); return g?.hay.has(h) ? `voces/${g.carpeta}/${h}.mp3` : ''; };
  const bajar = r => {
    if (!sonidos.has(r)) {
      const p = fetch(r).then(x => { if (!x.ok) throw 0; return x.arrayBuffer(); }).then(b => EFECTOS.oir().decodeAudioData(b)); p.catch(() => sonidos.delete(r));
      sonidos.set(r, p); if (sonidos.size > 40) sonidos.delete(sonidos.keys().next().value);
    }
    return sonidos.get(r);
  };
  const seguir = async () => {
    if (ocupada) return; ocupada = true; const mio = turno;
    while (cola.length && mio === turno) {
      const [t, l, quien, volumen] = cola.shift(), r = ruta(t, l, quien);
      if (!r) { conMaquina(t, l, quien, volumen); continue; }
      try {
        const b = await bajar(r); if (mio !== turno) return;
        await new Promise(fin => {
          const a = EFECTOS.oir(), g = a.createGain(); g.gain.value = volumen; g.connect(a.destination);
          fuente = a.createBufferSource(); fuente.buffer = b; fuente.onended = fin; fuente.connect(g); fuente.start();
        });
        fuente = null;
      } catch { if (mio === turno) conMaquina(t, l, quien, volumen); }
    }
    if (mio === turno) ocupada = false;
  };
  const decir = (...f) => { cola.push(f); seguir(); };
  const preparar = (frases, quien) => lista.then(() => frases.forEach(([t, l]) => { const r = ruta(t, l, quien); if (r) bajar(r).catch(() => {}); }));
  const callar = () => { turno++; cola = []; ocupada = false; if (fuente) { try { fuente.stop(); } catch {} fuente = null; } if (puede) speechSynthesis.cancel(); };
  const hablando = () => !!fuente || (puede && speechSynthesis.speaking);
  const hay = () => !!grabadas.mujer || puede && (!speechSynthesis.getVoices().length || speechSynthesis.getVoices().some(v => /^es/i.test(v.lang)));
  if (puede) speechSynthesis.getVoices();
  return { puede, decir, preparar, callar, hablando, hay, elegir };
})();

const CARRERA = (() => {
  const azar = l => l[Math.floor(Math.random() * l.length)];
  const CAMINO = {
    salida: ['¡Preparados, listos, ya!', '¡Vamos allá!', '¡A saltar!'],
    salto: ['¡Bien!', '¡Sigue así!', '¡Qué salto!', '¡Vas muy bien!', '¡Ánimo!', '¡Tú puedes!', '¡Una más!', '¡Genial!'],
    estrella: ['¡Una estrella para ti!', '¡Otra estrella!', '¡La tercera estrella!']
  };
  const META = [
    ['¡Buen intento! Cada fallo te enseña algo nuevo.', '¡Ya estás más cerca! Repasa tus fallos y vuelve a saltar.', '¡No te rindas! Equivocarse también es aprender.'],
    ['¡Has llegado a la meta! Lo has conseguido con tu esfuerzo.', '¡Meta! Hoy sabes más que ayer.'],
    ['¡Meta! ¡Qué bien lo has hecho!', '¡Has llegado volando! Ya casi lo sabes todo.'],
    ['¡Perfecto! Has llegado a la meta sin un solo fallo.', '¡Increíble! No se te ha escapado ni una.']
  ];
  const COL = ['#ffd034', '#7fd6f7', '#ff8fc0', '#8fdc7a'];
  const ruta = (n, alta) => {
    if (!alta) return [w => 900, h => 330, Array.from({ length: n + 2 }, (_, i) => { const t = i / (n + 1); return [62 + t * 748, 232 - Math.sin(t * Math.PI * 2.5) * 34 - (i > n ? 0 : 0)]; })].map((x, i) => i < 2 ? x() : x);
    const p = [], fila = 4, filas = Math.ceil((n + 2) / fila);
    for (let i = 0; i < n + 2; i++) { const f = Math.floor(i / fila), c = i % fila; p.push([58 + (f % 2 ? fila - 1 - c : c) * 95, 112 + (filas - 1 - f) * 112]); }
    return [400, 112 + (filas - 1) * 112 + 62, p];
  };
  const arco = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-44 26V-74M44 26V-74" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M-52-96H52v34H-52z" fill="#f2643d" stroke="#fff" stroke-width="4"/><text y="-71" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="25" fill="#fff">META</text><ellipse cy="24" rx="42" ry="11" fill="#fff"/>${Array.from({ length: 12 }, (_, i) => i % 2 === (i > 5) * 1 ? `<path d="M${-30 + (i % 6) * 10} ${i > 5 ? 24 : 18}h10v6h-10z" fill="#10214a"/>` : '').join('')}</g>`;
  const pintar = ({ total, hitos, avatar }) => {
    const alta = innerWidth < 620 && innerHeight > innerWidth, [w, h, p] = ruta(total, alta);
    const camino = `M${p.map(q => q.map(Math.round).join(' ')).join('L')}`;
    return `<div class="carrera"><p class="globo" aria-live="polite">${azar(CAMINO.salida)}</p><svg viewBox="0 0 ${w} ${h}" aria-hidden="true" data-p='${JSON.stringify(p.map(q => q.map(Math.round)))}'>
      <rect width="${w}" height="${h}" fill="#8fd6f5"/><circle cx="${w - 60}" cy="${alta ? 40 : 54}" r="${alta ? 0 : 26}" fill="#ffd034"/>
      <g fill="#fff"><path d="M90 66a17 17 0 012-33 24 24 0 0145-5 19 19 0 0120 38z"/><path d="M${w * .55} 52a14 14 0 012-27 20 20 0 0137-4 16 16 0 0117 31z"/></g>
      <path d="M0 ${h * .5}Q${w * .25} ${h * .3} ${w * .5} ${h * .48}T${w} ${h * .42}V${h}H0z" fill="#8fd07c"/><path d="M0 ${h * .66}Q${w * .3} ${h * .5} ${w * .6} ${h * .66}T${w} ${h * .6}V${h}H0z" fill="#6bbd62"/>
      <path d="${camino}" fill="none" stroke="#4a9a49" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path d="${camino}" fill="none" stroke="#f6dfa8" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/>
      ${p.slice(1, -1).map(([x, y], i) => `<g class="cas" transform="translate(${Math.round(x)} ${Math.round(y)})"><ellipse cy="5" rx="27" ry="18" fill="rgba(16,33,74,.3)"/><ellipse rx="27" ry="18" fill="${COL[i % 4]}" stroke="#fff" stroke-width="4"/><text y="7" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="20" fill="#10214a">${i + 1}</text>${hitos.includes(i + 1) ? `<g class="hito"><path transform="translate(0 -56)" d="M0-20l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#ffd034" stroke="#10214a" stroke-width="3" stroke-linejoin="round"/></g>` : ''}</g>`).join('')}
      ${arco(...p[total + 1])}<g class="corredor" style="transform:translate(${p[0][0]}px,${p[0][1]}px)"><ellipse class="sombra" cy="4" rx="22" ry="7" fill="rgba(16,33,74,.35)"/><g class="cuerpo"><g class="giro"><g transform="translate(-39 -74) scale(.78)">${avatar}</g></g></g></g></svg></div>`;
  };
  const correr = async ({ aciertos, total, hitos, estrellas, llega, decir, sonar, fin }) => {
    const caja = document.querySelector('.carrera'); if (!caja) return;
    const dibujo = caja.querySelector('svg'), p = JSON.parse(dibujo.dataset.p), yo = caja.querySelector('.corredor'), cuerpo = caja.querySelector('.cuerpo'), globo = caja.querySelector('.globo'), cas = caja.querySelectorAll('.cas');
    const final = azar(META[estrellas]), pasos = [...Array(aciertos).keys()].map(i => i + 1); if (llega) pasos.push(total + 1);
    let prisa = EFECTOS.calma.matches; caja.addEventListener('click', () => prisa = true);
    const espera = ms => new Promise(s => { const t0 = Date.now(), r = setInterval(() => { if (prisa || Date.now() - t0 >= ms) { clearInterval(r); s(); } }, 20); });
    await espera(650);
    let antes = 0, est = 0;
    for (const k of pasos) {
      if (!caja.isConnected) return;
      const meta = k > total, dur = meta ? 860 : 330, alto = meta ? 90 : 38;
      if (!prisa) {
        yo.style.transition = `transform ${dur}ms linear`;
        const pose = (y, sx, sy) => ({ transform: `translateY(${-y}px) scale(${sx},${sy})` });
        cuerpo.animate([pose(0, 1.1, .85), { ...pose(alto, .95, 1.08), offset: .5 }, pose(0, 1, 1)], { duration: dur, easing: 'ease-in-out' });
        if (meta) cuerpo.querySelector('.giro').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: dur * .8, delay: dur * .1, easing: 'ease-in-out' });
      } else yo.style.transition = 'none';
      yo.style.transform = `translate(${p[k][0]}px,${p[k][1]}px)`; antes = k;
      await espera(dur); if (!caja.isConnected) return;
      if (!meta) {
        cas[k - 1].classList.add('pisada');
        if (!prisa) sonar([[392 * 2 ** (k / 12), 0, .1]]);
        if (hitos.includes(k)) { est++; globo.textContent = CAMINO.estrella[est - 1]; if (!prisa) { sonar([[784, 0, .12], [1175, .09, .22]]); EFECTOS.estallar(cas[k - 1], 14); await espera(380); } }
        else if (k % 2 && !prisa) globo.textContent = azar(CAMINO.salto);
      }
      await espera(70);
    }
    globo.textContent = final; caja.classList.add('hecha', llega ? 'llega' : 'casi');
    decir(final); fin();
  };
  const marcador = (c, total, avatar) => `<div class="marcador"><svg viewBox="0 0 220 220" role="img" aria-label="${c} de ${total} aciertos"><circle cx="110" cy="110" r="94" class="aro"/><circle cx="110" cy="110" r="94" class="lleno" pathLength="100" style="--p:${100 * c / total}" transform="rotate(-90 110 110)"/><g transform="translate(62 58) scale(.96)">${avatar}</g></svg></div>`;
  const FINALES = ['Aún no. Mira abajo lo que ha fallado y vuelve a intentarlo.', 'Nivel superado.', 'Muy buen resultado.', 'Pleno: todas correctas.'];
  const contar = ({ estrellas, decir, fin }) => { const m = document.querySelector('.marcador'); m.insertAdjacentHTML('beforeend', `<p>${FINALES[estrellas]}</p>`); requestAnimationFrame(() => m.classList.add('hecha')); decir(FINALES[estrellas]); setTimeout(fin, EFECTOS.calma.matches ? 0 : 700); };
  return { pintar, correr, marcador, contar };
})();

const CUADRO = (() => {
  const C = Object.fromEntries(Object.entries(CARAS).map(([k, s]) => [k, s.match(/<(path|circle|ellipse)[^>]*\/>/g)]));
  const CUERPO = {
    zorro: [['M372 262q86-10 96-84 40 60 4 118-34 52-96 30z', '#f47b45'], ['M238 236h124q36 60 20 128H218q-16-68 20-128z', '#f47b45'], ['M268 246h64q20 54 6 118h-76q-14-64 6-118z', '#fff3e6'], ['M214 352q34-22 62 12h-70zM386 352q-34-22-62 12h70z', '#5a2618']],
    buho: [['M222 236q-70 40-50 124 46-20 62-70z', '#6e4630'], ['M378 236q70 40 50 124-46-20-62-70z', '#6e4630'], ['M232 226h136q30 80-10 138H242q-40-58-10-138z', '#8a5a3b'], ['M262 250h76q16 60-10 112h-56q-26-52-10-112z', '#d9ab7c']],
    rana: [['M232 290q-84-10-82 74h96z', '#4cb04a'], ['M368 290q84-10 82 74h-96z', '#4cb04a'], ['M232 240h136q24 70 2 124H230q-22-54 2-124z', '#66c95b'], ['M260 254h80q16 56 0 110h-80q-16-54 0-110z', '#d6f2b0']],
    gato: [['M376 330q70 6 62-64-4-40 30-44-2 20 0 52 4 92-84 90z', '#4a4f68'], ['M240 236h120q36 60 20 128H220q-16-68 20-128z', '#6d7390'], ['M272 250h56q18 54 6 114h-68q-12-60 6-114z', '#ffffff'], ['M214 352q34-22 62 12h-70zM386 352q-34-22-62 12h70z', '#9aa1bd']],
    pulpo: [['M236 244q-90 10-92 84 30 24 44-6 20-20 60-10z', '#9440ab'], ['M364 244q90 10 92 84-30 24-44-6-20-20-60-10z', '#9440ab'], ['M238 262q-64 50-36 100 34 8 32-26 10-26 44-30zM362 262q64 50 36 100-34 8-32-26-10-26-44-30z', '#d796e6'], ['M264 250h72q10 70-10 114h-52q-20-44-10-114z', '#b254c9']],
    panda: [['M230 250q-74 20-62 84 34 16 74-30z', '#262b3d'], ['M370 250q74 20 62 84-34 16-74-30z', '#262b3d'], ['M238 240h124q34 62 14 124H224q-20-62 14-124z', '#ffffff'], ['M222 330q-40 4-32 34h86q0-34-54-34zM378 330q40 4 32 34h-86q0-34 54-34z', '#262b3d']]
  };
  const TIPO = { leon: ['zorro', '#b5541c', '#f7b64a', '#fff1d6', '#a8622a'], tigre: ['gato', '#10214a', '#f79a3a', '#ffffff', '#e57a1f'], perro: ['zorro', '#8a5a3b', '#eec48a', '#fff6ea', '#8a5a3b'], pajaro: ['buho', '#1f6fd0', '#1f6fd0', '#3aa0f0', '#e6f5ff'], pinguino: ['buho', '#1d2642', '#1d2642', '#2b3658', '#ffffff'], elefante: ['panda', '#8297bd', '#8297bd', '#a9bbd8', '#8297bd'] };
  for (const k in TIPO) { const [de, ...c] = TIPO[k]; CUERPO[k] = CUERPO[de].map(([d], i) => [d, c[i]]); }
  const cop = 'M88 262q-62-6-54-62 2-34 36-40 8-44 54-40 44 2 46 46 34 12 26 52-10 46-60 44z';
  const FONDO = {
    zorro: ['#bfe8fb', '#ffd034', '#ffffff', '#d7e0f2', '#9db6dd', '#8fd07c', '#2f9e4f', '#7a4b32', '#f2643d', '#6bbd62'], buho: ['#31427f', '#fff0a8', '#8794c9', '#a8b2dc', '#46579c', '#2f7a52', '#226844', '#5c3a28', '#ff8fc0', '#3b9a63'],
    rana: ['#c8f0ee', '#ffd034', '#ffffff', '#e1f4f4', '#7cc7a4', '#6cc7ee', '#38b35a', '#8a5a3b', '#ff8fc0', '#4aa9dc'], gato: ['#ffd9a8', '#f2643d', '#fff3e0', '#ffe6c9', '#e59a6c', '#b9d977', '#7fae3d', '#7a4b32', '#d6263b', '#98c456'],
    pulpo: ['#7fd0f0', '#ffe27a', '#d7f3fd', '#c2ebfa', '#4f9fd1', '#f6dfa8', '#ff8f70', '#d76a52', '#ffd034', '#e8c987'], panda: ['#d3f3dc', '#ffd034', '#ffffff', '#eafaee', '#a8d8b4', '#a6dd88', '#37a15b', '#6a8a3b', '#ff8fc0', '#7cc768']
  };
  Object.assign(FONDO, { leon: ['#ffe3a6', '#f2643d', '#fff6e0', '#ffedc4', '#e0a95e', '#e9c46a', '#8fb04a', '#8a5a3b', '#d6263b', '#d9a94e'], tigre: FONDO.rana, perro: FONDO.zorro, pajaro: FONDO.panda, pinguino: ['#bfe4fb', '#fff0a8', '#ffffff', '#eaf6ff', '#9cc9ea', '#e6f4ff', '#3b9a7a', '#7a4b32', '#ff8fc0', '#ffffff'], elefante: FONDO.gato });
  const partes = k => {
    const f = FONDO[k], cab = C[k], fijas = cab.filter(s => /fill="[^"]+"/.test(s) && !/fill="none"/.test(s)).slice(0, 4);
    return [
      ['<path d="M0 0h600v400H0z"/>', f[0]], ['<circle cx="506" cy="82" r="44"/>', f[1]], ['<path d="M96 96a24 24 0 012-48 36 36 0 0166-8 28 28 0 0132 56z"/>', f[2]], ['<path d="M352 70a18 18 0 012-36 27 27 0 0150-6 21 21 0 0124 42z"/>', f[3]],
      ['<path d="M0 280Q110 150 240 236 380 110 600 250v60H0z"/>', f[4]], ['<path d="M0 290q160-44 320-12t280-16v138H0z"/>', f[5]], [`<path d="${cop}"/>`, f[6]], ['<path d="M104 256h30l10 92H94z"/>', f[7]],
      ['<path d="M500 330q-30-6-24-28 20-10 28 6 0-26 22-24 18 8 6 28 24-4 26 16-10 20-30 8 2 26-18 26-20-6-10-32zM512 356h10v36h-10z"/>', f[8]], ['<path d="M0 366q150-34 300-8t300-10v52H0z"/>', f[9]],
      ...CUERPO[k].map(([d, c]) => [`<path d="${d}"/>`, c]),
      ...fijas.map(s => { const c = s.match(/fill="([^"]+)"/)[1]; return [`<g transform="translate(176 8) scale(2.480)">${s.replace(/ fill="[^"]+"/, '')}</g>`, c, 1]; })
    ];
  };
  const PALETA = ['#d6263b', '#f2643d', '#ffd034', '#38b35a', '#7fd6f7', '#1f56c9', '#9a57c4', '#ff8fc0', '#8a5a3b', '#ffffff'];
  const pintar = ({ a, c }, alt = 'Mi cuadro') => {
    const P = partes(a), cab = C[a], ya = cab.filter(s => /fill="[^"]+"/.test(s) && !/fill="none"/.test(s)).slice(0, 4), resto = cab.filter(s => !ya.includes(s)).join('');
    return `<svg viewBox="0 0 600 400" role="img" aria-label="${alt}, ${Object.keys(c).length} de ${P.length} partes pintadas">${P.map(([d, m, fina], i) => `<g class="parte${i in c ? ' ya' : ''}" data-parte="${i}" fill="${i in c ? c[i] || m : '#fff'}" stroke="#10214a" stroke-width="${fina ? 1.4 : 3.5}" stroke-linejoin="round">${d}</g>`).join('')}<g transform="translate(176 8) scale(2.480)" pointer-events="none">${resto}</g></svg>`;
  };
  return { pintar, PALETA, TOTAL: 18, partes };
})();

const CUENTAS = (() => {
  const dig = n => String(n).split('').map(Number);
  const preparar = (op, a, b) => {
    const fijas = [], pasos = [], rayas = []; let filas, cols;
    const escribir = (n, f, cFin, clase) => dig(n).reverse().forEach((d, i) => fijas.push([f, cFin - i, d, clase]));
    if (op === '+' || op === '−') {
      const r = op === '+' ? a + b : a - b; cols = Math.max(String(a).length, String(b).length, String(r).length) + 1; filas = 3;
      escribir(a, 0, cols - 1); escribir(b, 1, cols - 1); fijas.push([1, 0, op, 'signo']); rayas.push([2, 0, cols]);
      const A = dig(a).reverse(), B = dig(b).reverse(); let ll = 0;
      for (let i = 0; i < String(r).length; i++) {
        const x = A[i], y = B[i], c = cols - 1 - i; let p, v;
        if (op === '+') { const s = (x || 0) + (y || 0) + ll; v = s % 10; const l = [x, y].filter(z => z !== undefined); p = `${[...l, ...(ll ? [ll + ' que llevas'] : [])].join(' + ') || ll} = ${s}.${s > 9 && i < String(r).length - 1 ? ` Escribe el ${v} y te llevas ${Math.floor(s / 10)}.` : ` Escribe el ${v}.`}`; if (!l.length) p = `Solo queda lo que te llevabas: ${ll}.`; ll = Math.floor(s / 10); }
        else { const y2 = (y || 0) + ll, x2 = x < y2 ? x + 10 : x; v = x2 - y2; p = `${ll && y !== undefined ? `${y} y 1 que llevas son ${y2}. ` : ll ? 'Te llevabas 1. ' : ''}De ${y2} a ${x2} van ${v}.${x < y2 ? ' Te llevas 1.' : ''}`; ll = x < y2 ? 1 : 0; }
        pasos.push([2, c, v, p]);
      }
    } else if (op === '×') {
      const B = dig(b).reverse(), r = a * b, P = B.map(d => a * d), una = B.length === 1; cols = String(r).length + 1; filas = una ? 3 : 3 + B.length;
      cols = Math.max(cols, String(a).length + 1, String(b).length + 1);
      escribir(a, 0, cols - 1); escribir(b, 1, cols - 1); fijas.push([1, 0, '×', 'signo']); rayas.push([2, 0, cols]);
      B.forEach((d, j) => {
        const A = dig(a).reverse(); let ll = 0;
        A.forEach((x, i) => { const s = d * x + ll, fin = i === A.length - 1, v = s % 10; const base = `${d} × ${x} = ${d * x}${ll ? `, más ${ll} que llevas, ${s}` : ''}.`;
          pasos.push([2 + j, cols - 1 - j - i, v, base + (s > 9 && !fin ? ` Escribe el ${v} y te llevas ${Math.floor(s / 10)}.` : s > 9 ? ` Escribe el ${v} y delante el ${Math.floor(s / 10)}.` : ` Escribe el ${v}.`) + (j && !i ? ' Empieza un lugar más a la izquierda.' : '')]);
          if (fin && s > 9) pasos.push([2 + j, cols - 2 - j - i, Math.floor(s / 10), `Ahora escribe el ${Math.floor(s / 10)} que falta.`]); ll = Math.floor(s / 10); });
      });
      if (!una) { rayas.push([2 + B.length, 0, cols]); let ll = 0; const R = String(r).length;
        for (let i = 0; i < R; i++) { const l = P.map((p, j) => dig(p).reverse()[i - j]).filter(z => z !== undefined), s = l.reduce((x, y) => x + y, 0) + ll, v = s % 10; pasos.push([2 + B.length, cols - 1 - i, v, `Suma la columna: ${[...l, ...(ll ? [ll + ' que llevas'] : [])].join(' + ') || 0} = ${s}. Escribe el ${v}${s > 9 && i < R - 1 ? ` y te llevas ${Math.floor(s / 10)}` : ''}.`]); ll = Math.floor(s / 10); } }
    } else {
      const A = dig(a), nb = String(b).length; let k = nb, R = +String(a).slice(0, nb); if (R < b && A.length > nb) R = +String(a).slice(0, ++k);
      const q = Math.floor(a / b), Q = dig(q), c0 = A.length + 1; cols = c0 + Math.max(nb, Q.length); filas = 1;
      A.forEach((d, i) => fijas.push([0, i, d, i < k ? 'coge' : ''])); dig(b).forEach((d, i) => fijas.push([0, c0 + i, d])); rayas.push([1, c0 - .35, cols, 'llave']);
      Q.forEach((c, i) => {
        const resto = R - c * b;
        pasos.push([1, c0 + i, c, `¿Cuántas veces cabe ${b} en ${R}? ${c === 0 ? 'Ninguna: escribe 0 en el cociente.' : `${c} ${c === 1 ? 'vez' : 'veces'}, porque ${c} × ${b} = ${c * b}${(c + 1) * b > R ? ` y ${c + 1} × ${b} = ${(c + 1) * b} ya se pasa` : ''}.`}`]);
        const col = k - 1 + i, f = 1 + i, dr = dig(resto);
        [...dr].reverse().forEach((d, j) => pasos.push([f, col - j, d, `Resta: ${R} − ${c * b} = ${resto}. Escribe el resto debajo${dr.length > 1 ? ', empezando por la derecha' : ''}.`]));
        if (i < Q.length - 1) { const baja = A[k + i]; pasos.push([f, col + 1, baja, `Baja la cifra siguiente, el ${baja}.`]); R = resto * 10 + baja; }
        filas = Math.max(filas, f + 1);
      });
    }
    return { fijas, pasos, rayas, filas, cols };
  };
  const resultado = (op, a, b) => op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : Math.floor(a / b);
  const solucion = ({ op, a, b }) => `${a} ${op} ${b} = ${resultado(op, a, b)}${op === ':' && a % b ? ` y sobran ${a % b}` : ''}`;
  const celda = ([f, c, d, k], hueco, i) => `<span class="cifra ${k || ''}${hueco ? ' falta' : ''}" ${hueco ? `data-h="${i}"` : ''} style="grid-row:${f + 1};grid-column:${c + 1}">${hueco ? '' : d}</span>`;
  const dibujo = p => `<div class="cuenta" style="--cols:${p.cols};--filas:${p.filas}">${p.fijas.map(x => celda(x)).join('')}${p.pasos.map((x, i) => celda(x, true, i)).join('')}${p.rayas.map(([f, c, h, k]) => `<i class="raya ${k || ''}" style="--f:${f};--c:${c};--h:${h}"></i>`).join('')}</div>`;
  const pintar = q => `<div class="tablero manual"><div class="hoja">${dibujo(preparar(q.op, q.a, q.b))}</div><div class="lado"><p class="pista" aria-live="polite"></p><div class="teclado">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button type="button" data-n="${n}">${n}</button>`).join('')}</div></div></div>`;
  const montar = (raiz, q, fin) => {
    const P = preparar(q.op, q.a, q.b).pasos, pista = raiz.querySelector('.pista'); let i = 0, malas = 0, seguidas = 0;
    const PREG = { '+': 'Suma esta columna y escribe la cifra.', '−': 'Resta esta columna y escribe la cifra.', '×': 'Multiplica y escribe la cifra.' };
    const pedir = () => { raiz.querySelectorAll('.ahora').forEach(x => x.classList.remove('ahora')); raiz.querySelector(`[data-h="${i}"]`).classList.add('ahora'); const t = P[i][3];
      pista.textContent = q.op === ':' ? (/^¿/.test(t) ? t.split('?')[0] + '?' : t.startsWith('Resta') ? 'Ahora escribe lo que sobra, debajo.' : t) : PREG[q.op]; };
    const poner = n => {
      if (!raiz.isConnected || i >= P.length) return; const h = raiz.querySelector(`[data-h="${i}"]`);
      if (n === P[i][2]) { h.textContent = n; h.classList.remove('falta'); h.classList.add('puesta'); seguidas = 0; i++; if (i === P.length) { h.classList.remove('ahora'); removeEventListener('keydown', tecla); raiz.querySelectorAll('button').forEach(b => b.disabled = true); raiz.classList.add('hecho'); pista.textContent = solucion(q) + '.'; fin(malas < 3); } else pedir(); }
      else { malas++; seguidas++; h.classList.add('tiembla'); setTimeout(() => h.classList.remove('tiembla'), 450); pista.textContent = P[i][3]; }
    };
    const tecla = e => { if (!raiz.isConnected) return removeEventListener('keydown', tecla); if (/^\d$/.test(e.key) && !e.repeat) poner(+e.key); };
    addEventListener('keydown', tecla); raiz.querySelector('.teclado').onclick = e => { const b = e.target.closest('button'); if (b) poner(+b.dataset.n); }; pedir();
  };
  const colocada = (op, a, b) => { const p = preparar(op, a, b); return dibujo({ ...p, pasos: [], filas: p.filas }); };
  return { pintar, montar, solucion, resultado, colocada };
})();
const PIZARRA = (() => {
  let trazos = [], de = '', color = '#10214a', grosor = 1; const COLORES = [['#10214a', 'azul oscuro'], ['#d6263b', 'rojo'], ['#f28a1d', 'naranja'], ['#1f8a4c', 'verde'], ['#2f7fe0', 'azul'], ['#9b4fd0', 'morado']], GROSORES = [[3, 'fino'], [6, 'medio'], [13, 'grueso']];
  const I = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const crear = (clave, cuenta, cerrar) => {
    if (clave !== de) { trazos = []; de = clave; }
    const d = document.createElement('section'); d.className = 'pizarra'; d.setAttribute('aria-label', 'Pizarra');
    d.innerHTML = `<div class="pz-cab"><button type="button" data-pz="atras" aria-label="Deshacer" title="Deshacer">${I('M8 5L4 9l4 4M4 9h10a6 6 0 010 12H9')}</button><button type="button" data-pz="limpiar" aria-label="Borrar todo" title="Borrar todo">${I('M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6')}</button><button type="button" class="pz-cierra" data-pz="cerrar">${I('M6 6l12 12M18 6L6 18')}<span>Cerrar</span></button></div>
      <div class="pz-hoja">${cuenta ? `<div class="pz-cuenta">${CUENTAS.colocada(...cuenta)}</div>` : ''}<canvas></canvas></div>
      <div class="pz-mandos" role="group" aria-label="Lápices">${COLORES.map(([c, n]) => `<button type="button" data-color="${c}" aria-label="Color ${n}" title="Color ${n}"><i style="background:${c}"></i></button>`).join('')}<button type="button" data-pz="grosor"><i></i></button><button type="button" data-pz="goma" aria-label="Goma de borrar" title="Goma">${I('M7 20h12M4 14l9-9 7 7-8 8H8z')}</button></div>`;
    const lz = d.querySelector('canvas'), x = lz.getContext('2d'), op = d.querySelector('.pz-cuenta'); let goma = false, s = 1, medio = 0;
    const pintar = t => { x.globalCompositeOperation = t.goma ? 'destination-out' : 'source-over'; x.strokeStyle = t.c; x.lineWidth = t.w; x.lineCap = x.lineJoin = 'round'; const p = t.p; x.beginPath(); x.moveTo(...p[0]); if (p.length < 2) x.lineTo(p[0][0] + .1, p[0][1]); for (let i = 1; i < p.length; i++) { const m = [(p[i - 1][0] + p[i][0]) / 2, (p[i - 1][1] + p[i][1]) / 2]; x.quadraticCurveTo(...p[i - 1], ...m); } if (p.length > 1) x.lineTo(...p.at(-1)); x.stroke(); };
    const todo = () => { x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, lz.width, lz.height); x.restore(); trazos.forEach(pintar); };
    const medir = () => {
      const r = lz.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); if (!r.width) return; let ax = 1, ay = 1;
      for (const t of trazos) if (!t.goma) for (const [a, b] of t.p) { ax = Math.max(ax, Math.abs(a) + t.w); ay = Math.max(ay, b + t.w); }
      if (op) { ax = Math.max(ax, op.offsetWidth / 2 + 8); ay = Math.max(ay, op.offsetHeight + 24); }
      medio = r.width / 2; s = Math.min(1, medio / ax, r.height / ay); lz.width = r.width * k; lz.height = r.height * k; x.setTransform(k * s, 0, 0, k * s, k * medio, 0);
      if (op) { const z = lz.offsetWidth ? r.width / lz.offsetWidth : 1; op.style.transform = `translate(-50%,${14 * s / z}px) scale(${s})`; } todo();
    };
    new ResizeObserver(medir).observe(lz);
    const punto = e => { const r = lz.getBoundingClientRect(); return [(e.clientX - r.left - medio) / s, (e.clientY - r.top) / s]; };
    let ahora = null, lapiz = false;
    lz.onpointerdown = e => { if (ahora || e.button || (lapiz && e.pointerType === 'touch')) return; if (e.pointerType === 'pen') lapiz = true; try { lz.setPointerCapture(e.pointerId); } catch {} ahora = { c: color, goma, w: goma ? 34 : GROSORES[grosor][0], p: [punto(e)], id: e.pointerId }; trazos.push(ahora); pintar(ahora); e.preventDefault(); };
    lz.onpointermove = e => { if (!ahora || ahora.id !== e.pointerId) return; for (const v of e.getCoalescedEvents?.() || [e]) ahora.p.push(punto(v)); todo(); };
    lz.onpointerup = lz.onpointercancel = e => { if (ahora?.id === e.pointerId) ahora = null; };
    const marcar = () => {
      d.querySelectorAll('[data-color]').forEach(b => b.setAttribute('aria-pressed', !goma && b.dataset.color === color)); d.querySelector('[data-pz=goma]').setAttribute('aria-pressed', goma);
      const g = d.querySelector('[data-pz=grosor]'), [w, n] = GROSORES[grosor]; g.setAttribute('aria-label', `Trazo ${n}. Cambiar el grosor`); g.title = `Trazo ${n}`; g.firstChild.style.cssText = `width:${w * 1.5 + 3}px;height:${w * 1.5 + 3}px;background:${color}`;
    }; marcar();
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); const q = b.dataset;
      if (q.color) { color = q.color; goma = false; } else if (q.pz === 'goma') goma = !goma; else if (q.pz === 'grosor') { grosor = (grosor + 1) % 3; goma = false; } else if (q.pz === 'atras') { trazos.pop(); todo(); } else if (q.pz === 'limpiar') { trazos = []; todo(); } else return cerrar(); marcar(); });
    return d;
  };
  return { crear };
})();

const PIEZAS = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const mezclar = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const distinta = l => { for (let n = 0; n < 12; n++) { const m = mezclar(l); if (l.length < 2 || m.some((x, i) => x !== l[i])) return m; } return [...l].reverse(); };
  const pieza = (t, k) => `<button type="button" class="trozo" data-pz="${k}">${esc(t)}</button>`;
  const llano = (s, tildes) => { let t = s.toLowerCase().replace(/[’`´]/g, "'").replace(/[.,;:!?¿¡"«»]/g, '').replace(/\s+/g, ' ').trim(); if (!tildes) t = t.normalize('NFD').replace(/[\u0300-\u0302\u0308]/g, ''); return t; };
  const COMPROBAR = '<button type="button" class="boton comprobar" disabled>Comprobar</button>';
  const pintar = q => {
    if (q.t === 'cuenta') return CUENTAS.pintar(q);
    if (q.t === 'orden') return `<div class="tablero orden${q.junto ? ' junto' : ''}"><div class="huecos">${q.pz.map((_, i) => `<span class="sitio" data-sitio="${i}"></span>`).join('')}</div><div class="monton">${distinta(q.pz.map((_, i) => i)).map(i => pieza(q.pz[i], i)).join('')}</div>${COMPROBAR}</div>`;
    if (q.t === 'clases') { const l = q.cl.flatMap(([, v], c) => v.map(x => [x, c])); return `<div class="tablero clases"><div class="sacos">${q.cl.map(([n], i) => `<div class="saco" data-caja="${i}" role="group" aria-label="${esc(n)}"><b>${esc(n)}</b><div></div></div>`).join('')}</div><div class="monton">${mezclar(l).map(([x, c]) => pieza(x, c)).join('')}</div>${COMPROBAR}</div>`; }
    if (q.t === 'pares') return `<div class="tablero pares"><div>${mezclar(q.pr.map((_, i) => i)).map(i => `<button type="button" class="trozo" data-izq="${i}">${esc(q.pr[i][0])}</button>`).join('')}</div><div>${mezclar(q.pr.map((_, i) => i)).map(i => `<button type="button" class="trozo" data-der="${i}">${esc(q.pr[i][1])}</button>`).join('')}</div></div>`;
    return `<form class="tablero escribe"><input id="escrito" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Tu respuesta" placeholder="${q.ingles ? 'Write here' : 'Escribe aquí'}"><button class="boton comprobar" type="submit">Comprobar</button></form>`;
  };
  const arrastrar = (raiz, { tocar, soltar }) => {
    raiz.addEventListener('pointerdown', e => {
      const p = e.target.closest('.trozo'); if (!p || p.disabled || e.button) return;
      const x0 = e.clientX, y0 = e.clientY; let mueve = false;
      const ir = v => {
        if (v.pointerId !== e.pointerId) return; const dx = v.clientX - x0, dy = v.clientY - y0;
        if (!mueve && Math.hypot(dx, dy) < 7) return;
        if (!mueve) { mueve = true; p.classList.add('en-mano'); }
        v.preventDefault(); const z = parseFloat(getComputedStyle(p).getPropertyValue('--z')) || 1; p.style.transform = `translate(${dx / z}px,${dy / z}px) rotate(2deg)`;
      };
      const fin = v => {
        if (v.pointerId !== e.pointerId) return;
        removeEventListener('pointermove', ir); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin);
        if (!mueve) return; p.style.transform = ''; p.classList.remove('en-mano'); p.dataset.movida = 1; setTimeout(() => delete p.dataset.movida, 60);
        if (v.type === 'pointerup') { p.style.visibility = 'hidden'; const d = document.elementFromPoint(v.clientX, v.clientY); p.style.visibility = ''; if (raiz.contains(d)) soltar(p, d); }
      };
      addEventListener('pointermove', ir, { passive: false }); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
    });
    raiz.addEventListener('click', e => { const p = e.target.closest('.trozo'); if (p && p.dataset.movida) return; tocar(p, e.target); });
  };
  const montar = (raiz, q, fin) => {
    if (q.t === 'cuenta') return CUENTAS.montar(raiz, q, fin);
    const todo = s => [...raiz.querySelectorAll(s)], boton = raiz.querySelector('.comprobar'), monton = raiz.querySelector('.monton');
    const cerrar = ok => { todo('button,input').forEach(b => b.disabled = true); raiz.classList.add('hecho', ok ? 'bien' : 'mal'); fin(ok); };
    if (q.t === 'orden') {
      const sitios = todo('.sitio'), listo = () => boton.disabled = sitios.some(s => !s.firstChild);
      const poner = (p, s) => { const de = p.parentNode, hay = s.firstChild; if (hay === p) return; if (hay) (de.classList.contains('sitio') ? de : monton).append(hay); s.append(p); listo(); };
      arrastrar(raiz, {
        tocar: p => { if (!p) return; if (p.parentNode === monton) { const s = sitios.find(s => !s.firstChild); if (s) poner(p, s); } else { monton.append(p); listo(); } },
        soltar: (p, d) => { const s = d.closest('.sitio'); if (s) poner(p, s); else if (d.closest('.monton') || d === raiz) { monton.append(p); listo(); } }
      });
      boton.onclick = () => { let ok = true; sitios.forEach((s, i) => { const b = q.pz[+s.firstChild.dataset.pz] === q.pz[i]; s.classList.add(b ? 'si' : 'no'); ok &&= b; }); cerrar(ok); };
    } else if (q.t === 'clases') {
      let mano = null; const elegir = p => { mano?.classList.remove('elegida'); mano = p; p?.classList.add('elegida'); raiz.classList.toggle('eligiendo', !!p); };
      const meter = (p, c) => { c.querySelector('div').append(p); elegir(null); boton.disabled = !!monton.children.length; };
      arrastrar(raiz, {
        tocar: (p, d) => { const c = d.closest('.saco'); if (mano && c && mano !== p) return meter(mano, c); elegir(p === mano ? null : p); },
        soltar: (p, d) => { const c = d.closest('.saco'); if (c) meter(p, c); else if (d.closest('.monton')) { monton.append(p); boton.disabled = true; elegir(null); } }
      });
      boton.onclick = () => { let ok = true; todo('.saco').forEach(c => c.querySelectorAll('.trozo').forEach(p => { const b = p.dataset.pz === c.dataset.caja; p.classList.add(b ? 'si' : 'no'); if (!b) { ok = false; p.insertAdjacentHTML('beforeend', `<small>${esc(q.cl[+p.dataset.pz][0])}</small>`); } })); cerrar(ok); };
    } else if (q.t === 'pares') {
      let mano = null, hechas = 0, malas = 0; const lado = p => p.dataset.izq !== undefined ? 'izq' : 'der';
      const unir = (a, b) => {
        if (a.dataset[lado(a)] === b.dataset[lado(b)]) { hechas++; [a, b].forEach(x => { x.disabled = true; x.classList.remove('elegida'); x.classList.add('si', 'par' + hechas % 6); }); if (hechas === q.pr.length) cerrar(malas < 2); }
        else { malas++; [a, b].forEach(x => { x.classList.remove('elegida'); x.classList.add('tiembla'); setTimeout(() => x.classList.remove('tiembla'), 450); }); }
        mano = null;
      };
      arrastrar(raiz, {
        tocar: p => { if (!p || p.disabled) return; if (mano && lado(mano) !== lado(p)) return unir(mano, p); mano?.classList.remove('elegida'); mano = mano === p ? null : p; mano?.classList.add('elegida'); },
        soltar: (p, d) => { const o = d.closest('.trozo'); if (o && !o.disabled && lado(o) !== lado(p)) { mano?.classList.remove('elegida'); unir(p, o); } }
      });
    } else raiz.addEventListener('submit', e => { e.preventDefault(); const v = raiz.querySelector('input').value; if (!v.trim()) return; cerrar(q.r.some(r => llano(r, q.tildes) === llano(v, q.tildes))); });
  };
  const solucion = q => q.t === 'cuenta' ? CUENTAS.solucion(q) : q.t === 'orden' ? q.pz.join(q.junto ? ' ' : q.flecha ? ' → ' : ' ') : q.t === 'clases' ? q.cl.map(([n, l]) => `${n}: ${l.join(', ')}`).join('. ') : q.t === 'pares' ? q.pr.map(p => p.join(': ')).join('. ') : q.r[0];
  const rendirse = raiz => { raiz.querySelectorAll('button,input').forEach(b => b.disabled = true); raiz.classList.add('hecho', 'mal'); };
  return { pintar, montar, solucion, llano, mezclar, arrastrar, rendirse };
})();

const JUEGOS = ({ SI, NO, pintar, esc, yo, sonar, guardar, decir, ayuda }) => {
  const azar = l => l[Math.floor(Math.random() * l.length)], mezclar = PIEZAS.mezclar;
  const $ = s => document.querySelector(s), todos = s => [...document.querySelectorAll(s)];
  const limpia = s => s.toUpperCase().replace(/Ñ/g, '~').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/~/g, 'Ñ');
  const mini = () => yo.etapa.startsWith('inf'), chico = () => mini() || /^p[12]$/.test(yo.etapa), ingles = () => yo.etapa.startsWith('en');
  const tramo = () => mini() ? 0 : chico() ? 1 : /^p[34]$/.test(yo.etapa) ? 2 : /^p[56]$/.test(yo.etapa) ? 3 : /^eso/.test(yo.etapa) ? 4 : 5, movil = () => Math.min(innerWidth, innerHeight) < 520;
  const nota = bien => sonar(bien ? SI : NO);
  let conDibujo; // se prepara al usarse: los dibujos llegan después que este archivo
  const dibujosPalabra = () => conDibujo ||= 'vaca gato perro sol pez pato libro tren coche pan zapato leon caballo helado avion elefante huevo tractor castillo casa luna flor llave mesa silla cama oveja guitarra rana tortuga zanahoria gallina abeja serpiente corona campana paraguas tambor cerdo raton globo barco platano mano nariz mochila leche vela mariposa camiseta'.split(' ').filter(k => nombrar(k) && hayDibujo(k));
  function hayDibujo(k) { try { return /<(path|circle|rect|ellipse|g)/.test(verDibujo(k)); } catch { return false; } }
  const sinArticulo = k => nombrar(k).replace(/^(el|la|los|las|un|una) /, '');
  const palabras = (min, max, junta) => {
    const B = ayuda.niveles(yo.etapa), l = chico() ? [] : B.flatMap(n => n.g || []).filter(([t]) => junta ? /^[\p{L}]+$/u.test(t) : /^[\p{L} ]+$/u.test(t));
    const s = l.length > 11 ? l : [...l, ...dibujosPalabra().map(k => [sinArticulo(k), '', k])];
    return s.filter(([t]) => t.length >= min && t.length <= max && (!junta || !t.includes(' ')));
  };
  const usadas = []; const elegir = (l, n) => { const r = mezclar(l).sort((a, b) => usadas.includes(a[0]) - usadas.includes(b[0])).filter((x, i, a) => a.findIndex(y => limpia(y[0]) === limpia(x[0])) === i).slice(0, n); usadas.push(...r.map(x => x[0])); usadas.splice(0, usadas.length - 60); return r; };
  const LISTA = {
    rompe: ['Rompecabezas', 'Coloca las piezas del dibujo', '<path fill="#ffd034" d="M8 8h22v9a6 6 0 1 1 0 12v9H21a6 6 0 1 0-12 0H8z"/><path fill="#f2643d" d="M34 8h22v22h-9a6 6 0 1 1-12 0h-1v-3a8 8 0 0 0 0-10z"/><path fill="#36b37e" d="M8 42h3a8 8 0 0 1 10 0h9v14H8z"/><path fill="#4aa8ff" d="M34 34h3a8 8 0 0 0 10 0h9v22H34z"/>'],
    parejas: ['Parejas', 'Encuentra las cartas que van juntas', '<rect x="8" y="12" width="26" height="36" rx="5" fill="#f2643d" transform="rotate(-10 21 30)"/><rect x="30" y="16" width="26" height="36" rx="5" fill="#fff" stroke="#cddafb" stroke-width="2" transform="rotate(8 43 34)"/><path d="M43 27l2 5 5 .4-4 3.4 1.4 5-4.4-2.8-4.400 2.800 1.400-5-4-3.400 5-.4z" fill="#ffd034"/>'],
    sopa: ['Sopa de letras', 'Busca palabras escondidas', '<rect x="8" y="8" width="48" height="48" rx="8" fill="#fff" stroke="#cddafb" stroke-width="2"/><rect x="12" y="25" width="40" height="14" rx="7" fill="#ffd034"/><g font-family="Baloo 2" font-weight="800" font-size="12" fill="#101f4a" text-anchor="middle"><text x="18" y="20">M</text><text x="32" y="20">R</text><text x="46" y="20">L</text><text x="18" y="36">S</text><text x="32" y="36">O</text><text x="46" y="36">L</text><text x="18" y="52">E</text><text x="32" y="52">A</text><text x="46" y="52">U</text></g>'],
    ahorcado: ['Ahorcado', 'Adivina la palabra antes de que se escapen los globos', '<path d="M22 28L32 54M42 24L32 54M32 20v34" stroke="#7f8fb8" stroke-width="2"/><ellipse cx="18" cy="20" rx="10" ry="12" fill="#f2643d"/><ellipse cx="46" cy="18" rx="10" ry="12" fill="#36b37e"/><ellipse cx="32" cy="15" rx="10" ry="12" fill="#ffd034"/>'],
    rapido: ['Un minuto', '¿Verdadero o falso? Responde sin pararte', '<circle cx="32" cy="35" r="22" fill="#fff" stroke="#1847aa" stroke-width="5"/><path d="M26 6h12M32 6v7" stroke="#1847aa" stroke-width="5" stroke-linecap="round"/><path d="M32 35V19A16 16 0 0 1 46 43z" fill="#ffd034"/><circle cx="32" cy="35" r="3.500" fill="#f2643d"/>'],
    cuerpo: ['El cuerpo', 'Pon cada nombre en su sitio', '<path d="M32 6C18 6 11 15 11 26c0 8 3 11 7 14v9h28v-9c4-3 7-6 7-14C53 15 46 6 32 6z" fill="#fffaf0" stroke="#8f7548" stroke-width="2.500"/><circle cx="23" cy="27" r="6" fill="#10214a"/><circle cx="41" cy="27" r="6" fill="#10214a"/><path d="M32 33l-3.500 6h7z" fill="#10214a"/><path d="M25 43v6M32 43v6M39 43v6" stroke="#10214a" stroke-width="2"/>'],
    mapa: ['Mapas', 'Encuentra y coloca cada lugar', '<rect x="6" y="10" width="52" height="44" rx="8" fill="#9fdcf5"/><path d="M14 22l16-4 6 6 14-2-4 14-8 4-4 10-14-2-8-10z" fill="#fff4dc" stroke="#c9a86a" stroke-width="2"/><path d="M30 18l6 6 14-2-4 14-12-2z" fill="#f2643d"/>']
  };
  const deCurso = () => [['cuerpo', 'rompe', 'parejas'], ['rompe', 'parejas', 'sopa', 'ahorcado', 'cuerpo'], ['ahorcado', 'sopa', 'parejas', 'mapa', 'cuerpo', 'rompe'], ['ahorcado', 'sopa', 'parejas', 'mapa', 'cuerpo', 'rapido', 'rompe'], ['rapido', 'ahorcado', 'mapa', 'sopa', 'cuerpo', 'parejas'], ingles() ? ['rapido', 'ahorcado', 'sopa', 'parejas'] : ['rapido', 'ahorcado', 'mapa', 'sopa', 'cuerpo', 'parejas']][tramo()];
  const sala = volver => pintar(`<div class="tope">${volver}<h1>Juegos</h1></div><p class="adulto">${ayuda.conCuadro() ? 'Cada dos juegos terminados ganas una pincelada para tu cuadro.' : 'Juega con las palabras y los mapas de tu curso.'}</p><div class="sala">${deCurso().map(k => `<button class="juego-b" data-juego="${k}"><svg viewBox="0 0 64 64" aria-hidden="true">${LISTA[k][2]}</svg><span><b>${LISTA[k][0]}</b><small>${LISTA[k][1]}</small></span></button>`).join('')}</div>`);
  const marco = (k, dentro, extra = '') => pintar(`<div class="sala-j j-${k}"><div class="arriba"><button class="salir" data-ir="juegos">Salir</button><h1>${LISTA[k][0]}</h1>${extra || '<span></span>'}</div><p class="guia" id="guia-j" role="status"></p>${dentro}</div>`);
  const guia = t => { const g = $('#guia-j'); if (g) g.textContent = t; };
  const fin = (k, titulo, texto, l = [], feliz = true) => {
    (yo.juegos ||= {})[yo.etapa] = (yo.juegos[yo.etapa] || 0) + 1; guardar(); if (feliz) EFECTOS.fiesta(); if (feliz) sonar([[523, 0, .16], [659, .12, .16], [784, .24, .3]]); if (mini() && feliz) decir('¡Muy bien!', 'es-ES');
    guia(''); teclado = null; $('.final-j')?.remove();
    ($('.sala-j') || $('.atlas-p')).insertAdjacentHTML('beforeend', `<div class="final-j"><div><h2>${titulo}</h2>${texto ? `<p>${texto}</p>` : ''}${l.length ? `<ul>${l.map(([t, d]) => `<li><b>${esc(t)}</b>${d ? ': ' + esc(d) : ''}</li>`).join('')}</ul>` : ''}</div><div class="fila"><button class="boton" data-juego="${k}">Jugar otra vez</button><button class="boton blanco" data-ir="juegos">Otros juegos</button></div></div>`);
  };
  let teclado = null;
  const COLORES = ['#f2643d', '#ffd034', '#36b37e', '#4aa8ff', '#b06be0', '#ff8fb3', '#ffa63d'];
  const ahorcado = () => {
    const N = tramo(), [t, def, dib] = elegir(palabras(...[[3, 6], [3, 7], [4, 9], [4, 12], [4, 14], [5, 16]][N]), 1)[0] || elegir(palabras(3, 16), 1)[0], W = limpia(t), dichas = new Set(); let globos = 7, acabado = false, pistas = N < 2 ? 3 : 2;
    const escena = () => `<svg viewBox="0 8 220 216" role="img" aria-label="Quedan ${globos} globos">${COLORES.map((c, i) => { const x = 35 + i * 25, y = 42 + Math.abs(3 - i) * 9; return i < globos ? `<g class="globo"><path d="M${x} ${y + 24}Q${(x + 110) / 2} ${y + 60} 110 128" fill="none" stroke="#dfe8fd" stroke-width="1.600"/><ellipse cx="${x}" cy="${y}" rx="19" ry="24" fill="${c}"/><path d="M${x - 8} ${y - 12}q4-7 10-6" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".7"/></g>` : ''; }).join('')}<g transform="translate(74 ${128 + (7 - globos) * 3})"><svg width="72" height="72" viewBox="0 0 100 100">${ayuda.cara()}</svg></g></svg>`;
    marco('ahorcado', `<div class="dos"><div class="globos">${escena()}</div><div><div class="pista-j">${dib ? verDibujo(dib) : ''}${def ? `<p>${esc(def[0].toUpperCase() + def.slice(1))}.</p>` : ''}</div><div class="letras-j" style="--l:${Math.max(...W.split(' ').map(p => p.length))}" aria-live="polite"></div><button type="button" class="pista-b" id="pista-b"></button><div class="teclas">${(ingles() ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ').split('').map(c => `<button type="button" data-letra="${c}">${c}</button>`).join('')}</div></div></div>`);
    const ver = () => { const P = $('#pista-b'); P.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.500 16c-2-1.500-3.500-3.500-3.500-6.500a7 7 0 0114 0c0 3-1.500 5-3.500 6.500V18h-7z" fill="#ffd034" stroke="#b98500" stroke-width="1.500"/><path d="M9.500 21h5" stroke="#8796b8" stroke-width="2.500" stroke-linecap="round"/></svg>Pista <b>${pistas}</b>`; P.disabled = acabado || !pistas; $('.letras-j').innerHTML = W.split(' ').map(p => `<span class="palabra">${[...p].map(c => `<i>${dichas.has(c) || acabado ? c : ''}</i>`).join('')}</span>`).join(''); };
    guia('Toca las letras. Si fallas, se escapa un globo.');
    const descubrir = c => { dichas.add(c); const b = $(`[data-letra="${c}"]`); if (b) { b.disabled = true; b.classList.add('si'); } };
    if (N < 3) descubrir(W[0]); ver();
    $('#pista-b').onclick = () => { if (acabado || !pistas) return; const f = [...new Set(W)].filter(c => c !== ' ' && !dichas.has(c)); if (!f.length) return; pistas--; const c = f.includes(W[0]) ? W[0] : azar(f); if (f.length === 1) return probar(c); descubrir(c); sonar([[659, 0, .1], [880, .08, .14]]); guia(`Pista: la palabra lleva la letra ${c}.`); ver(); };
    const probar = c => {
      const b = $(`[data-letra="${c}"]`); if (acabado || !b || b.disabled) return; b.disabled = true; dichas.add(c); const ok = W.includes(c); b.classList.add(ok ? 'si' : 'no'); nota(ok);
      if (!ok) { globos--; $('.globos').innerHTML = escena(); }
      const gana = [...W].every(c => c === ' ' || dichas.has(c)); acabado = gana || !globos; ver();
      if (acabado) { todos('.teclas button').forEach(b => b.disabled = true); fin('ahorcado', gana ? '¡La has adivinado!' : 'Se han escapado los globos', gana ? '' : 'No pasa nada: ahora ya conoces la palabra.', [[t, def]], gana); }
    };
    $('.teclas').onclick = e => { const b = e.target.closest('button'); if (b) probar(b.dataset.letra); };
    teclado = probar;
  };
    addEventListener('keydown', e => { if (teclado && $('.j-ahorcado') && /^[a-zñ]$/i.test(e.key) && !e.repeat) teclado(e.key.toUpperCase()); });
  const sopa = () => {
    const facil = chico() || /^p[34]$/.test(yo.etapa), N = tramo() < 2 ? 7 : movil() ? 9 : facil ? 9 : 11, quiero = chico() ? 4 : movil() ? 5 : 6, l = elegir(palabras(3, N - 1, true), 14), dirs = facil ? [[0, 1], [1, 0]] : [[0, 1], [1, 0], [1, 1], [-1, 1]];
    const G = Array.from({ length: N }, () => Array(N).fill('')), P = [];
    for (const [t, def, dib] of l) {
      if (P.length === quiero) break; const W = [...limpia(t)];
      for (let n = 0; n < 120; n++) {
        const [df, dc] = azar(dirs), f = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N), fin = [f + df * (W.length - 1), c + dc * (W.length - 1)];
        if (fin.some(x => x < 0 || x >= N) || !W.every((x, i) => ['', x].includes(G[f + df * i][c + dc * i]))) continue;
        W.forEach((x, i) => G[f + df * i][c + dc * i] = x); P.push({ t, def, dib, a: [f, c], b: fin, n: W.length }); break;
      }
    }
    const AB = ingles() ? 'ABCDEFGHIJKLMNOPRSTUVWY' : 'AAABCDEEEFGHIIJLMNÑOOOPRSTUVZ';
    G.forEach(f => f.forEach((x, i) => { if (!x) f[i] = azar(AB); }));
    marco('sopa', `<div class="dos"><div class="rejilla" style="--n:${N}">${G.map((f, i) => f.map((x, j) => `<button type="button" data-c="${i},${j}">${x}</button>`).join('')).join('')}</div><ol class="busca">${P.map((p, i) => `<li data-p="${i}">${p.dib ? verDibujo(p.dib) : ''}<button type="button" data-pista="${i}">${p.def && !facil ? `<span>${esc(p.def[0].toUpperCase() + p.def.slice(1))}</span><b>${p.n} letras</b>` : `<b>${esc(p.t)}</b>`}</button></li>`).join('')}</ol></div>`);
    guia(facil ? 'Arrastra desde la primera letra hasta la última.' : 'Arrastra por encima de cada palabra. Toca una pista para verla.');
    const R = $('.rejilla'), celda = ([f, c]) => R.children[f * N + c], de = e => { const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-c]'); return b && b.dataset.c.split(',').map(Number); };
    let ini = null, tocada = null, quedan = P.length;
    const linea = (a, b) => { const df = b[0] - a[0], dc = b[1] - a[1], n = Math.max(Math.abs(df), Math.abs(dc)); if (df && dc && Math.abs(df) !== Math.abs(dc)) return [a]; return Array.from({ length: n + 1 }, (_, i) => [a[0] + Math.sign(df) * i, a[1] + Math.sign(dc) * i]); };
    const marca = l => { todos('.rejilla .en').forEach(x => x.classList.remove('en')); l.forEach(c => celda(c).classList.add('en')); };
    const acaba = (a, b) => {
      const igual = (x, y) => x[0] === y[0] && x[1] === y[1]; let i = P.findIndex(p => !p.ya && (igual(p.a, a) && igual(p.b, b) || igual(p.a, b) && igual(p.b, a)));
      if (i < 0) { const s = linea(a, b).map(([f, c]) => G[f][c]), d = s.join(''), v = s.reverse().join(''); i = P.findIndex(p => !p.ya && [d, v].includes(limpia(p.t))); if (i >= 0) Object.assign(P[i], { a, b }); }
      marca([]);
      if (i < 0) return nota(false); const p = P[i]; p.ya = true; quedan--; nota(true); linea(p.a, p.b).forEach(c => { const x = celda(c); x.classList.add('hallada'); x.style.setProperty('--c', ['#ffd034', '#8fdcb0', '#ffb8a3', '#a9d8ff', '#dcc2f5', '#ffc6da'][i]); });
      const li = $(`[data-p="${i}"]`); li.classList.add('ya'); li.querySelector('b').textContent = p.t;
      if (!quedan) fin('sopa', '¡Las has encontrado todas!', '', P.filter(p => p.def).map(p => [p.t, p.def]));
    };
    R.onpointerdown = e => { const c = de(e); if (!c || !quedan) return; e.preventDefault(); ini = c; try { R.setPointerCapture(e.pointerId); } catch {} marca(tocada ? linea(tocada, c) : [c]); };
    R.onpointermove = e => { if (!ini) return; const c = de(e); if (c) marca(linea(ini, c)); };
    R.onpointerup = e => { if (!ini) return; const c = de(e) || ini, a = ini; ini = null; if (c[0] !== a[0] || c[1] !== a[1]) { tocada = null; return acaba(a, c); } if (tocada) { const t = tocada; tocada = null; if (t[0] === c[0] && t[1] === c[1]) return marca([]); return acaba(t, c); } tocada = c; };
    R.onpointercancel = () => { ini = null; marca([]); };
    $('.busca').onclick = e => { const b = e.target.closest('[data-pista]'); if (b && !P[b.dataset.pista].ya) b.querySelector('b').textContent = P[b.dataset.pista].t; };
  };
  const parejas = () => {
    const n = mini() ? 3 : tramo() > 2 && !movil() ? 8 : 6, corta = s => s.length < 27; let l = [];
    if (!chico()) { const q = mezclar(ayuda.niveles(yo.etapa).flatMap(n => n.q).filter(q => q[3]?.t === 'pares' && q[3].pr.every(p => p.every(corta)))); for (const x of q) for (const p of x[3].pr) if (l.length < n && !l.some(y => y.some(z => p.includes(z)))) l.push(p.map(t => `<span>${esc(t)}</span>`)); }
    if (l.length < n) l = elegir(dibujosPalabra().map(k => [k]), n).map(([k]) => [verDibujo(k), mini() ? verDibujo(k) : `<span>${esc(sinArticulo(k))}</span>`]);
    const cartas = mezclar(l.flatMap((p, i) => p.map(x => [x, i]))); let una = null, quieto = false, quedan = n, intentos = 0;
    marco('parejas', `<div class="tapete" style="--c:${cartas.length === 6 ? 3 : 4};--f:${cartas.length === 6 ? 2 : cartas.length / 4};--v:${cartas.length === 6 ? 2 : cartas.length === 16 ? 4 : 3};--w:${cartas.length === 16 ? 4 : cartas.length === 6 ? 3 : 4}">${cartas.map(([x, i], k) => `<button type="button" class="naipe" data-k="${k}" aria-label="Carta ${k + 1}"><span class="giro-n"><span class="cara-a">?</span><span class="cara-b">${x}</span></span></button>`).join('')}</div>`);
    guia('Da la vuelta a dos cartas que vayan juntas.'); if (mini()) decir('Busca los dibujos iguales.', 'es-ES');
    $('.tapete').onclick = e => {
      const b = e.target.closest('.naipe'); if (!b || quieto || b.classList.contains('vista')) return; b.classList.add('vista');
      if (!una) { una = b; return; } intentos++; const a = una; una = null;
      if (cartas[a.dataset.k][1] === cartas[b.dataset.k][1]) { [a, b].forEach(x => x.classList.add('lista')); nota(true); if (!--quedan) setTimeout(() => $('.j-parejas') && fin('parejas', '¡Todas emparejadas!', `Lo has conseguido en ${intentos} intentos.`), 500); }
      else { quieto = true; setTimeout(() => { [a, b].forEach(x => x.classList.remove('vista')); quieto = false; }, 1100); }
    };
  };
  const LAMINAS = { mapa: [, , ['comunidades', 'continentes'], ['comunidades', 'rios-espana', 'relieve-espana', 'continentes', 'europa', 'provincias'], ['europa', 'africa', 'sudamerica', 'asia', 'capitales-europa', 'rios-europa', 'relieve-mundo', 'rios-mundo'], ['mundo', 'provincias', 'rios-espana', 'relieve-espana', 'capitales-europa', 'mares', 'asia', 'africa']],
    cuerpo: [['cuerpo-partes'], ['cuerpo-partes'], ['cuerpo-partes', 'cuerpo-huesos'], ['cuerpo-huesos', 'cuerpo-organos'], ['cuerpo-huesos', 'cuerpo-organos'], ['cuerpo-huesos', 'cuerpo-organos']] };
  const antes = {};
  const lamina = k => () => { const L = LAMINAS[k][tramo()], id = azar(L.length > 1 ? L.filter(x => x !== antes[k]) : L); antes[k] = id; ayuda.lamina(id, mini() || Math.random() < .5 ? 'busca' : 'coloca', [5, 6, 8, 8, 10, 10][tramo()], (ok, total) => fin(k, ok === total ? '¡Perfecto!' : '¡Ronda terminada!', `${ok} de ${total} a la primera.`)); };
  let reloj = 0;
  const rapido = () => {
    const G = ayuda.niveles(yo.etapa).flatMap(n => (n.g || []).map(x => [x, n.g])).filter(([[t, d]]) => d.length < 110); if (G.length < 10) return sala(ayuda.volver());
    clearInterval(reloj); const cola = elegir(G.map(([x, g]) => [x[0], x[1], g]), 60); let i = 0, ok = 0, racha = 0, mejor = 0, quedan = 60, parado = false, frase; const fallos = [];
    marco('rapido', `<div class="reloj-j"><i></i></div><div class="frase-j"><b></b><p></p><span class="sello-r" aria-hidden="true"></span></div><div class="vf"><button type="button" class="boton no" data-vf="0">Falso</button><button type="button" class="boton si" data-vf="1">Verdadero</button></div>`, '<b class="puntos-j">0</b>');
    guia('¿Va esta definición con esta palabra?');
    const sigue = () => { if (i >= cola.length) return acaba(); const [t, d, g] = cola[i++], otras = g.filter(x => x[0] !== t && x[1].length < 110), v = Math.random() < .5 || !otras.length; frase = { t, d, v }; $('.frase-j b').textContent = t[0].toUpperCase() + t.slice(1); const D = v ? d : azar(otras)[1]; $('.frase-j p').textContent = D[0].toUpperCase() + D.slice(1) + '.'; $('.frase-j').className = 'frase-j'; todos('.vf button').forEach(b => b.disabled = false); parado = false; };
    const acaba = () => { clearInterval(reloj); parado = true; todos('.vf button').forEach(b => b.disabled = true); fin('rapido', `${ok} ${ok === 1 ? 'acierto' : 'aciertos'}`, mejor > 2 ? `Tu mejor racha: ${mejor} seguidos.` : 'Cada partida salen palabras distintas.', fallos.slice(0, 3), ok > 4); };
    $('.vf').onclick = e => { const b = e.target.closest('button'); if (!b || parado) return; parado = true; const bien = !!+b.dataset.vf === frase.v; nota(bien); if (bien) { ok++; racha++; mejor = Math.max(mejor, racha); } else { racha = 0; fallos.push([frase.t, frase.d]); } $('.puntos-j').textContent = ok; $('.sello-r').textContent = bien ? '✓' : '✗'; $('.frase-j').classList.add(bien ? 'bien' : 'mal'); todos('.vf button').forEach(b => b.disabled = true); setTimeout(() => $('.j-rapido') && quedan > 0 && sigue(), bien ? 450 : 900); };
    reloj = setInterval(() => { if (!$('.j-rapido')) return clearInterval(reloj); if (document.hidden) return; quedan--; $('.reloj-j i').style.width = quedan / .6 + '%'; if (quedan <= 0) acaba(); }, 1000); sigue();
  };
  const rompe = () => {
    const [cols, filas] = mini() ? [3, 2] : /^p[123]$/.test(yo.etapa) ? [4, 3] : [5, 4], n = cols * filas, pinta = Object.fromEntries(Array.from({ length: CUADRO.TOTAL }, (_, i) => [i, 0]));
    const l = chico() ? Object.keys(ayuda.caras).map(a => CUADRO.pintar({ a, c: pinta })) : [...Object.values(ESCENAS)], s = azar(l), [x, y, w, h] = s.match(/viewBox="([^"]+)"/)[1].split(/[ ,]+/).map(Number);
    const trozo = i => s.replace(/<svg[^>]*>/, `<svg viewBox="${x + i % cols * w / cols} ${y + Math.floor(i / cols) * h / filas} ${w / cols} ${h / filas}" preserveAspectRatio="none" aria-hidden="true">`);
    const dibujos = Array.from({ length: n }, (_, i) => trozo(i)); let orden; do orden = mezclar(dibujos.map((_, i) => i)); while (orden.filter((v, i) => v === i).length > 1);
    marco('rompe', `<div class="dos puz"><div class="puzle" style="--c:${cols};--r:${w}/${h}"></div><div class="modelo"><b>Modelo</b>${s}</div></div>`); const Z = $('.puzle'); let mano = null, mov = 0, hecho = false;
    Z.innerHTML = orden.map((v, i) => `<div class="hueco-p" data-h="${i}"><button type="button" class="trozo" data-pz="${v}" aria-label="Pieza ${v + 1}">${dibujos[v]}</button></div>`).join('');
    const mirar = () => { let ok = 0; todos('.hueco-p').forEach((d, i) => { const t = d.firstChild, b = +t.dataset.pz === i; t.classList.toggle('fija', b); t.disabled = b; ok += b; }); if (ok === n && !hecho) { hecho = true; fin('rompe', '¡Rompecabezas terminado!', `Lo has hecho en ${mov} movimientos.`); } };
    const cambiar = (a, b) => { if (a === b || b.disabled) return; const A = a.parentNode, B = b.parentNode; A.append(b); B.append(a); mov++; mano?.classList.remove('elegida'); mano = null; const bien = +a.dataset.pz === +B.dataset.h || +b.dataset.pz === +A.dataset.h; if (bien) nota(true); mirar(); };
    guia('Arrastra una pieza sobre otra para cambiarlas de sitio.'); if (mini()) decir('Arrastra las piezas para hacer el dibujo.', 'es-ES');
    PIEZAS.arrastrar(Z, { tocar: p => { if (!p || p.disabled) return; if (mano && mano !== p) return cambiar(mano, p); mano?.classList.remove('elegida'); mano = mano === p ? null : p; mano?.classList.add('elegida'); }, soltar: (p, d) => { const o = d.closest('.trozo') || d.closest('.hueco-p')?.firstChild; if (o) cambiar(p, o); } }); mirar();
  };
  const jugar = { ahorcado, sopa, parejas, mapa: lamina('mapa'), cuerpo: lamina('cuerpo'), rapido, rompe };
  return { sala, abrir: k => jugar[k](), cuantos: () => deCurso().length };
};

{
const CLAVE = 'recreo-v1', MINIMO = 6;
const $ = s => document.querySelector(s), pantalla = $('#pantalla');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const barajar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const estrellasDe = n => n === 10 ? 3 : n >= 8 ? 2 : n >= MINIMO ? 1 : 0;
const ZONAS = { animales: ['Animales', 'vaca'], contar: ['Contar', 'varios:3:estrella'], formas: ['Colores y formas', 'globo:#d6263b'], palabras: ['Palabras', 'tambor'], cuerpo: ['Yo y mi día', 'nina'], ingles: ['Inglés', 'pato'] };
const sinLeer = e => e.startsWith('infantil');
const nombreDe = (e, a) => sinLeer(e) ? (e === 'infantil5' && a === 'palabras' ? 'Letras y palabras' : ZONAS[a][0]) : ALIAS[e + '/' + a] || NOMBRE_MATERIA[a];
const esIngles = e => e.startsWith('en'); // los cursos de inglés del B1 al profesional
const esMini = k => /^[ij]-/.test(k);
const PREFIJO = { infantil: 'i-', infantil5: 'j-', eso: '', eso2: 's-' };
const clave = (e, a) => (/^p\d$/.test(e) ? e + '-' : PREFIJO[e] ?? bancoDe(e) + '.') + a;
const deClave = k => k.includes('.') ? k.split('.') : k.startsWith('p-') ? ['primaria', k.slice(2)] : esMini(k) ? [k[0] === 'i' ? 'infantil' : 'infantil5', k.slice(2)] : k.startsWith('s-') ? ['eso2', k.slice(2)] : ['eso', k];
const leer = (k, n, i) => { const [e, a] = deClave(k), q = BANCO[e]?.[a]?.[n]?.q[i]; return q && { p: q[0], o: q[1], x: q[2], bien: 0, ...q[3] }; };
const zonasDe = e => sinLeer(e) ? Object.keys(ZONAS) : PLAN[e];
const cuantos = e => sinLeer(e) ? 1 : 3; // niveles de cada materia
const TERCIOS = ids => [0, 1, 2].map(l => ids.filter((_, j) => j % 3 === l));
const nivelesDe = (e, a) => {
  if (sinLeer(e)) return BANCO[e][a].map((n, i) => ({ nombre: n.nombre, ids: n.q.map((_, j) => [clave(e, a), i, j]) }));
  const nuevo = BANCO[bancoDe(e)]?.[a] || [], sep = SEPARADAS[e + '/' + a], viejo = BANCO[e]?.[a]; let base = [[], [], []], nombres = nuevo.map(n => n.nombre);
  if (/^p/.test(e)) { const n = Math.floor((e[1] - 1) / 2); base = TERCIOS(Object.keys(BANCO.primaria[a][n].q).map(j => ['p-' + a, n, +j]).filter(id => cursoDe(id) === e)); nombres = ['Nivel 1', 'Nivel 2', 'Nivel 3']; }
  else if (sep) { const ids = sep.slice(1).flatMap(([n, d, h]) => BANCO[e][sep[0]][n].q.map((_, j) => [PREFIJO[e] + sep[0], n, j]).filter(id => id[2] >= d && id[2] <= h)), t = Math.ceil(ids.length / 3); base = [0, 1, 2].map(l => ids.slice(l * t, l * t + t)); }
  else if (viejo) { base = viejo.map((n, i) => n.q.map((_, j) => [clave(e, a), i, j])); nombres = viejo.map(n => n.nombre); }
  return [0, 1, 2].map(l => ({ nombre: nombres[l] || 'Nivel ' + (l + 1), ids: [...base[l], ...(nuevo[l]?.q || []).map((_, j) => [bancoDe(e) + '.' + a, l, j])] }));
};
let yo = { nombre: '', avatar: 'zorro', etapa: '', sonido: true, musica: null, segundos: 0, aciertos: 0, respuestas: 0, racha: 0, mejorRacha: 0, partidas: 0, repasadas: 0, niveles: {}, logros: [], fallos: [], vistas: {}, asig: null };
try { yo = { ...yo, ...JSON.parse(localStorage.getItem(CLAVE) || '{}') }; } catch {}
if (yo.nombre && !yo.etapa) yo.etapa = 'eso'; // partidas de la primera versión, que solo tenía Naturales de ESO
yo.musica ??= yo.sonido; // quien ya tenía el juego en silencio sigue en silencio
yo.asig ||= yo.respuestas ? { naturales: [yo.aciertos, yo.respuestas] } : {};
for (const a of PLAN.p1) for (const n of [0, 1, 2]) { const k = `p-${a}-${n}`, v = yo.niveles[k]; if (v) { yo.vistas[`p-${a}/${n}`] ||= v.veces ? Array(10).fill(1) : []; yo.niveles[`p${n * 2 + 1}-${a}-0`] ||= v; delete yo.niveles[k]; } }
for (const k in HEREDA) if (yo.niveles[HEREDA[k]] && !yo.niveles[k]) yo.niveles[k] = { ...yo.niveles[HEREDA[k]] };
for (const k in yo.niveles) if (/^(s-)?naturales-/.test(k)) delete yo.niveles[k]; // ya se han repartido entre las materias nuevas
if (!CURSOS[yo.etapa]) yo.etapa = '';
const fallosDe = e => [...new Set([...yo.fallos, ...DIARIO.tocan(yo)])].filter(f => esDe(f.split('/'), e));
const materiaDe = ([k, n, i]) => { const [e, a] = deClave(k), m = Object.entries(SEPARADAS).find(([c, v]) => c.startsWith(e + '/') && v[0] === a && v.slice(1).some(([x, d, h]) => x === +n && i >= d && i <= h)); return m ? m[0].split('/')[1] : a; };
yo.vol = { musica: yo.musica ? 60 : 0, efectos: 80, voz: 100, ...yo.vol };
if (yo.voz !== 'hombre') yo.voz = 'mujer';
yo.idioma ||= !yo.nombre && /^(ca|eu|gl)/.exec(navigator.language)?.[0] || 'es';
const conMayuscula = t => t.replace(/(^|[\s-])(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase());
yo.nombre = conMayuscula(yo.nombre);
const MAYORES = /^(eso|bach|en)/, joven = () => yo.estilo ? yo.estilo === 'joven' : yo.edad ? yo.edad >= 12 : MAYORES.test(yo.etapa);
const vestir = (si = joven()) => { document.documentElement.classList.toggle('joven', si); $('meta[name=theme-color]').content = si ? '#14132a' : '#1847aa'; EFECTOS.tema(si ? 'joven' : 'nino', yo.cancion?.[si ? 'joven' : 'nino'] || 0); };
let guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(yo)); } catch {} };
const nivelDe = (k, n) => yo.niveles[k + '-' + n] || { mejor: 0, veces: 0 };
const superados = (e, a) => Array.from({ length: cuantos(e) }, (_, n) => nivelDe(clave(e, a), n).mejor >= MINIMO).filter(Boolean).length;
const hechos = () => Object.values(yo.niveles).filter(v => v.mejor >= MINIMO).length;
const estrellas = () => Object.values(yo.niveles).reduce((s, v) => s + estrellasDe(v.mejor), 0);
const abierto = (k, n) => n === 0 || nivelDe(k, n - 1).mejor >= MINIMO;
const estrellasEn = (e, a) => Array.from({ length: cuantos(e) }, (_, n) => estrellasDe(nivelDe(clave(e, a), n).mejor));
const dominada = (e, a) => estrellasEn(e, a).every(x => x >= 2);
const suma = l => l.reduce((s, x) => s + x, 0);
const resumen = e => { const z = zonasDe(e); return { est: suma(z.map(a => suma(estrellasEn(e, a)))), max: z.length * cuantos(e) * 3, dom: z.filter(a => dominada(e, a)).length, materias: z.length }; };
const dominadas = () => suma(Object.keys(CURSOS).map(e => resumen(e).dom));
const cadaMateria = f => Object.keys(CURSOS).some(e => !sinLeer(e) && PLAN[e].some(a => f(e, a)));

const materia = k => k.replace(/^((p\d?|[ijs])-|x\w+\.)/, '');
const LOGROS = [
  ['primero', 'Primer salto', 'Supera tu primer nivel', () => hechos() >= 1],
  ['racha5', 'En racha', 'Acierta 5 preguntas seguidas', () => yo.mejorRacha >= 5],
  ['racha10', 'Imparable', 'Acierta 10 preguntas seguidas', () => yo.mejorRacha >= 10],
  ['racha25', 'De carrerilla', 'Acierta 25 preguntas seguidas', () => yo.mejorRacha >= 25],
  ['perfecto', 'Nivel perfecto', 'Consigue 3 estrellas en un nivel', () => Object.values(yo.niveles).some(v => v.mejor === 10)],
  ['mejora', 'A la segunda', 'Repite un nivel y mejora tu resultado', () => Object.values(yo.niveles).some(v => v.mejoro)],
  ['repaso', 'Borrón y cuenta nueva', 'Corrige 10 fallos en el repaso', () => yo.repasadas >= 10],
  ['todas', 'Mochila llena', 'Prueba 6 asignaturas', () => [false, true].some(m => new Set(Object.keys(yo.asig).filter(k => esMini(k) === m).map(materia)).size >= 6)],
  ['asignatura', 'Asignatura completa', 'Supera los 3 niveles de una asignatura', () => cadaMateria((e, a) => superados(e, a) === 3)],
  ['naturales', 'Mente científica', 'Supera los 3 niveles de una materia de ciencias', () => cadaMateria((e, a) => /^(naturales|biologia|geologia|fisica|quimica)$/.test(a) && superados(e, a) === 3)],
  ['dominada', 'Materia dominada', 'Consigue 2 estrellas o más en todos los niveles de una materia', () => dominadas() >= 1],
  ['dominadas6', 'Sabelotodo', 'Domina 6 materias', () => dominadas() >= 6],
  ['curso', 'Fin de curso', 'Supera todos los niveles de un curso', () => Object.keys(CURSOS).some(e => zonasDe(e).every(a => superados(e, a) === cuantos(e)))],
  ['estrellas25', 'Bolsillo de estrellas', 'Consigue 25 estrellas', () => estrellas() >= 25],
  ['estrellas100', 'Cielo estrellado', 'Consigue 100 estrellas', () => estrellas() >= 100],
  ['cincuenta', 'Cabeza llena', 'Llega a 50 aciertos', () => yo.aciertos >= 50],
  ['doscientos', 'Biblioteca andante', 'Llega a 200 aciertos', () => yo.aciertos >= 200],
  ['media', 'Media hora de recreo', 'Juega 30 minutos en total', () => yo.segundos >= 1800]
];
const revisarLogros = () => { const n = LOGROS.filter(l => !yo.logros.includes(l[0]) && l[3]()); yo.logros.push(...n.map(l => l[0])); return n; };
let partida = null, ruta = 'menu', vista = 'materias', visto = '', actual = 'lengua', ultimoToque = Date.now();
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => ultimoToque = Date.now(), true);
setInterval(() => { if (partida && ruta === 'jugar' && !document.hidden && Date.now() - ultimoToque < 120000) { yo.segundos++; DIARIO.dia(yo).s++; if (yo.segundos % 5 === 0) guardar(); } }, 1000);
const SI = [[659, 0, .12], [880, .08, .12], [1319, .16, .34]], NO = [[196, 0, .2, 'sawtooth', .5], [139, .16, .38, 'sawtooth', .5]];
const sonar = notas => { if (yo.sonido && yo.vol.efectos) try { EFECTOS.tocar(notas); } catch {} };
const V = () => yo.vista ||= {};
const esNoche = () => { const h = new Date().getHours(); return h >= 21 || h < 7; };
const aplicarVista = () => {
  const v = V(), r = document.documentElement, sueno = v.sueno === 'si' || (v.sueno === 'noche' && esNoche());
  r.classList.toggle('facil', !!v.letra); r.classList.toggle('daltonico', !!v.dalt); r.classList.toggle('ahorro', !!v.ahorro); r.classList.toggle('sueno', sueno);
  r.style.removeProperty('--z'); if (v.tam) r.style.setProperty('--z', (parseFloat(getComputedStyle(r).getPropertyValue('--z')) || 1) * [1, 1.15, 1.3][v.tam]);
  let velo = $('#velo'); if (!velo) { velo = document.createElement('div'); velo.id = 'velo'; velo.setAttribute('aria-hidden', 'true'); document.body.append(velo); }
  velo.style.background = sueno ? '#d29a6c' : ['', '#fff1d8', '#ffe2b8', '#ffd294'][v.filtro || 0]; velo.hidden = !sueno && !v.filtro;
  EFECTOS.ahorrar(!!v.ahorro); EFECTOS.dormir(sueno);
};
addEventListener('resize', aplicarVista); setInterval(() => { if (V().sueno === 'noche') aplicarVista(); }, 60000);
let finDescanso = 0; const descanso = m => { if (m === undefined) return finDescanso ? Math.max(1, Math.ceil((finDescanso - Date.now()) / 6e4)) : 0; finDescanso = m ? Date.now() + m * 6e4 : 0; };
setInterval(() => { if (!finDescanso || Date.now() < finDescanso) return; finDescanso = 0; callar(); EFECTOS.musica(false); const d = document.createElement('div'); d.id = 'dormir'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Hora de descansar'); d.innerHTML = `<div><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M64 14a38 38 0 1022 54A32 32 0 0164 14z" fill="#ffe9a8"/><g fill="#fff"><circle cx="80" cy="24" r="3"/><circle cx="92" cy="44" r="2"/><circle cx="70" cy="40" r="2"/></g></svg><h2>Hora de descansar</h2><p>Tu progreso está guardado. Mañana seguimos.</p><button type="button" class="boton" data-despierta="1">Seguir un poco más</button></div>`; document.body.append(d); d.querySelector('button').focus(); }, 1000);
vestir();
EFECTOS.cancion(yo.cancion?.[joven() ? 'joven' : 'nino'] || 0); aplicarVista();
const botonCancion = () => `<button type="button" class="salir lengua" data-cancion="1" title="Cambiar de canción" aria-label="Cambiar de canción">${MANDOS.musica[1]}<span>${EFECTOS.titulo()}</span></button>`;
const volumenes = () => EFECTOS.volumenes(yo.vol.musica / 100, yo.vol.efectos / 100);
volumenes();
const hayVoz = HABLA.puede;
const hablaSola = () => yo.sonido && hayVoz && yo.vol.voz > 0;
const callar = () => HABLA.callar();
const decir = (t, l) => HABLA.decir(...(enCastellano() ? [t, l] : IDIOMA.voz(t, l)), yo.voz, (yo.vol.voz || 100) / 100);
const enCastellano = () => /^[ij]-palabras$/.test(partida?.items[partida.i]?.id[0]);
const oirTexto = t => { let quien = yo.voz; (t.match(/[^.!?…:]+[.!?…:]+[»"]?/g) || [t]).forEach(f => { const h = f.trim().match(/^(Man|Woman|Interviewer|Guest):$/); if (h) { quien = /^(Man|Guest)$/.test(h[1]) ? 'hombre' : 'mujer'; return; } HABLA.decir(f.trim(), 'en-GB', quien, (yo.vol.voz || 100) / 100); }); };
const leerPregunta = () => {
  const it = partida.items[partida.i], q = leer(...it.id), mini = esMini(it.id[0]), d = partida.dada, si = { mini, ingles: deClave(it.id[0])[1] === 'ingles', nuevo: it.id[0].startsWith('x') && (esIngles(yo.etapa) || deClave(it.id[0])[1] === 'ingles') ? yo.etapa : '', orden: it.orden }; callar();
  (d === null ? LECTURA.antes(q, si) : LECTURA.despues(q, { ...si, acierto: d === q.bien, nombre: tocado(q) })).forEach(f => decir(...f));
};
const prepararVoz = () => {
  if (yo.idioma !== 'es' && !enCastellano()) return; // solo hay grabaciones en castellano
  const it = partida.items[partida.i], sig = partida.items[partida.i + 1], q = leer(...it.id), s = sig && leer(...sig.id);
  HABLA.preparar([...LECTURA.despues(q, { mini: true, acierto: true }), ...(q.imgs || []).map((k, i) => i === q.bien ? ['', ''] : [LECTURA.casi(nombrar(k)), 'es-ES']), ...(s ? LECTURA.antes(s, { mini: true }) : [])], yo.voz);
};

let aviso = null; // permiso del navegador para instalar la app, si lo ofrece
const esTienda = !!window.Capacitor?.isNativePlatform?.(); // versión de Google Play o App Store
const esApp = () => esTienda || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const instalar = async () => { const a = aviso; aviso = null; if (!a) return ir('app'); a.prompt(); await a.userChoice.catch(() => {}); if (ruta === 'menu' || ruta === 'app') PANTALLAS[ruta](); };
const I_IDEA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z" fill="#ffd034" stroke="#17224f" stroke-width="2"/><path d="M9 20h6M10.5 22.5h3" stroke="#17224f" stroke-width="2" stroke-linecap="round"/></svg>';
const I_VOZ = svg(24, 24, `<path d="M3 9v6h4l6 5V4L7 9z" fill="${T}"/><path d="M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13" fill="none" stroke="${T}" stroke-width="2" stroke-linecap="round"/>`);
const TACHA = '<path d="M3.500 3.500l17 17" stroke="#fff" stroke-width="6"/><path d="M3.500 3.500l17 17" stroke="#c22f3b" stroke-width="2.800" stroke-linecap="round"/>';
const iSon = si => svg(24, 24, `<path d="M3 9v6h4l6 5V4L7 9z" fill="${si ? '#fff' : T}"/><path d="M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13" fill="none" stroke="${si ? '#fff' : T}" stroke-width="2" stroke-linecap="round"/>${si ? '' : TACHA}`);
const hayMusica = () => yo.sonido && yo.vol.musica > 0;
const icono = d => svg(24, 24, `<g fill="none" stroke="${T}" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round">${d}</g>`);
const trazo = d => svg(24, 24, `<g fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${d}</g>`);
const MANDOS = {
  musica: ['Música', trazo('<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500" fill="#fff"/><circle cx="17.500" cy="16" r="2.500" fill="#fff"/>')],
  efectos: ['Sonidos', trazo('<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>')],
  voz: ['Voz', trazo('<path d="M4 5h16v11h-8l-5 4v-4H4zM8 9h8M8 12h5"/>')]
};
const VOCES = { mujer: ['Voz de mujer', '<path d="M5 12Q4 3 12 3t7 9l1 5h-4M5 12l-1 5h4"/><circle cx="12" cy="10" r="4.500"/><path d="M5 22q1-5 7-5t7 5"/>'], hombre: ['Voz de hombre', '<path d="M7 9Q6 4 12 4t5 5"/><circle cx="12" cy="9.500" r="4.700"/><path d="M4 22q1-6 8-6t8 6"/>'] };
const MESA = `<div class="mesa" role="group" aria-label="Sonido"><button class="son" id="sonido"></button>${Object.entries(MANDOS).map(([k, [n, i]]) => `<div class="mando"><button type="button" class="calla" data-calla="${k}">${i}</button><b>${n}</b><input type="range" min="0" max="100" step="5" data-vol="${k}" aria-label="Volumen: ${n}"></div>`).join('')}${hayVoz ? `<div class="quien-lee" role="group" aria-label="Voz que lee">${Object.entries(VOCES).map(([k, [n, i]]) => `<button data-voz="${k}" aria-label="${n}" title="${n}">${icono(i)}</button>`).join('')}</div>` : ''}</div>`;
const verMesa = () => {
  const b = $('#sonido'); if (!b) return;
  b.classList.toggle('apagado', !yo.sonido); b.innerHTML = iSon(yo.sonido); b.title = yo.sonido ? 'Silenciar todo' : 'Activar el sonido'; b.setAttribute('aria-label', b.title);
  $('.mesa').classList.toggle('mudo', !yo.sonido);
  for (const k in MANDOS) { const i = $(`[data-vol=${k}]`); i.value = yo.vol[k]; i.style.setProperty('--v', yo.vol[k] + '%'); const c = $(`[data-calla=${k}]`), mudo = !yo.sonido || !yo.vol[k]; c.classList.toggle('mudo-uno', mudo); c.setAttribute('aria-pressed', mudo); c.title = `${mudo ? 'Activar' : 'Silenciar'}: ${MANDOS[k][0]}`; c.setAttribute('aria-label', c.title); }
  document.querySelectorAll('[data-voz]').forEach(x => x.setAttribute('aria-pressed', x.dataset.voz === yo.voz));
};
const tres = n => `<span class="tres" role="img" aria-label="${n} de 3 estrellas">${[1, 2, 3].map(i => estrella(i <= n)).join('')}</span>`;
const tiempo = s => s < 60 ? s + ' s' : s < 3600 ? Math.floor(s / 60) + ' min' : Math.floor(s / 3600) + ' h ' + Math.floor(s % 3600 / 60) + ' min';
const letras = t => `<span class="letras" aria-hidden="true">${[...t].map((l, i) => `<b style="--i:${i}">${l}</b>`).join('')}</span>`;
const I_CASA = svg(24, 24, '<path d="M12 3L2.500 11.500H5V21h5v-6h4v6h5v-9.500h2.500z" fill="#fff" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/>');
const I_MUNDO = svg(24, 24, '<g fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="9.500"/><path d="M2.500 12h19M12 2.500q-8 9.500 0 19M12 2.500q8 9.500 0 19"/></g>');
const I_GENTE = trazo('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20q.5-6.500 6.500-6.500t6.500 6.500M16 4.700a3.500 3.500 0 010 6.600M17.500 14q3.700 1 4 6"/>');
const lenguas = () => `<div class="lenguas" role="group" aria-label="Idioma">${Object.entries(IDIOMA.TODOS).map(([k, n]) => `<button type="button" data-idioma="${k}" lang="${k}" aria-pressed="${k === yo.idioma}">${n}</button>`).join('')}</div>`;
const figura = a => vestido(a, yo.ropa, joven() ? CASCOS : '');
const miCara = () => caraDe(yo);
const escena = a => joven() ? CARTEL(a) : ESCENAS[a];
const portada = (avatar, nombre) => `<div class="portada">${(joven() ? PATIO_JOVEN : PATIO).replace('<!--ficha-->', figura(avatar)).replace('<!--tiza-->', TIZA(esc(nombre), [...nombre].length))}</div>`;
const cabecera = () => {
  const c = $('#cabecera'); c.hidden = !yo.nombre || ruta === 'entrada'; if (c.hidden) return;
  if (!$('.mesa')) c.innerHTML = `<div class="in"><button class="marca" data-ir="menu" title="Ir al menú principal" aria-label="Recreo, ir al menú principal">${I_CASA}${letras('Recreo')}</button>${MESA}<span class="est" role="img"></span><button class="yo" data-ir="perfil" aria-label="Mi progreso"></button></div>`;
  const e = c.querySelector('.in>.est'), y = c.querySelector('.yo'), n = estrellas();
  e.setAttribute('aria-label', n + ' estrellas'); e.innerHTML = estrella(true) + n; y.innerHTML = `${miCara()}<span>${esc(yo.nombre)}</span>`; verMesa();
};
const pintar = html => { document.body.classList.toggle('jugando', ruta === 'jugar'); cabecera(); pantalla.innerHTML = html; scrollTo(0, 0); pantalla.focus({ preventScroll: true }); };
const volver = (r, t = 'Volver') => `<button class="salir" data-ir="${r}">${I_ATRAS}${t}</button>`;
const I_PINTAR = svg(32, 32, '<path d="M4 25q5-7 9-3t8-1" fill="none" stroke="#f2643d" stroke-width="3.500" stroke-linecap="round"/><path d="M12 18L24 4l5 4.500-13 13-5 1.500z" fill="#ffd034" stroke="#10214a" stroke-width="2.200" stroke-linejoin="round"/><path d="M21 7.500l5 4.500" stroke="#10214a" stroke-width="2.200"/><path d="M12 18l4 3.500-5 1.500z" fill="#10214a"/>');
const I_ATRAS = svg(24, 24, '<path d="M15 5l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>');
const ICONOS = {
  estudiar: svg(40, 40, '<path d="M20 11Q12 5 3 8v23q9-3 17 3 8-6 17-3V8q-9-3-17 3z" fill="#fff" stroke="#10214a" stroke-width="2.500" stroke-linejoin="round"/><path d="M20 11v23M8 14q4-1 8 1M8 20q4-1 8 1M32 14q-4-1-8 1M32 20q-4-1-8 1" fill="none" stroke="#4aa8ff" stroke-width="2.500" stroke-linecap="round"/>'),
  jugar: icono(`<path d="M8 5l11 7-11 7z" fill="${T}"/>`),
  cursos: icono('<path d="M12 4L2 9l10 5 10-5zM6 11v5q6 4 12 0v-5M22 9v6"/>'),
  progreso: icono('<path d="M5 20v-6M12 20V4M19 20v-9"/>'),
  repaso: icono('<path d="M4 12a8 8 0 118 8M4 12l-2-3M4 12l3-2.500"/>'),
  app: icono('<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>'),
  reto: icono('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2.500V6M16 2.500V6M8.500 15.500l2.500 2.500 4.500-5"/>'),
  personaje: icono('<circle cx="12" cy="8" r="4"/><path d="M4 20q1-6 8-6t8 6"/>')
};
const ATAJOS = {
  ropa: trazo('<path d="M4 11h16v9H4zM2.500 7.500h19V11h-19zM12 7.500V20M12 7.500Q6 7 7 4t5 3.500Q16 1 17 4t-5 3.500"/>'), duelo: trazo('<circle cx="7" cy="8" r="3.500"/><circle cx="17" cy="8" r="3.500"/><path d="M1.500 20q.5-6 5.500-6 3 0 5 3 2-3 5-3 5 0 5.500 6"/>'),
  ajustes: trazo('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>'), familias: trazo('<path d="M12 21Q2 14 3 8q1-4 5-4 3 0 4 3 1-3 4-3 4 0 5 4 1 6-9 13z"/>'), app: trazo('<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>')
};
const barra = (n, max, que) => `<span class="medida" role="img" aria-label="${n} de ${max} ${que}"><i style="width:${max ? 100 * n / max : 0}%"></i></span>`;
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

const SALA = '<svg viewBox="0 0 128 80" aria-hidden="true"><rect width="128" height="80" fill="#36b37e"/><path d="M0 52q32-16 64 0t64 0v28H0z" fill="#2a9a69"/><g transform="rotate(-8 40 40)"><rect x="18" y="18" width="42" height="42" rx="9" fill="#fff"/><g fill="#1847aa"><circle cx="29" cy="29" r="4.500"/><circle cx="49" cy="29" r="4.500"/><circle cx="39" cy="39" r="4.500"/><circle cx="29" cy="49" r="4.500"/><circle cx="49" cy="49" r="4.500"/></g></g><path d="M72 24h14a7 7 0 1 1 13 0h13v14a7 7 0 1 0 0 13v13H72V51a7 7 0 1 1 0-13z" fill="#ffd034"/></svg>';
const EXAMEN = '<svg viewBox="0 0 128 80" aria-hidden="true"><rect width="128" height="80" fill="#f2703f"/><g transform="rotate(-5 60 40)"><rect x="34" y="10" width="52" height="66" rx="5" fill="#fff"/><path d="M42 24h26M42 36h30M42 48h22M42 60h28" stroke="#9db2e6" stroke-width="4" stroke-linecap="round"/><circle cx="82" cy="22" r="14" fill="#ffd034"/><path d="M75 22l5 5 9-10" fill="none" stroke="#10214a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M98 66l14-34 8 3-14 34-9 6z" fill="#1847aa"/></svg>';
const PIZARRIN = '<svg viewBox="0 0 128 80" aria-hidden="true"><rect width="128" height="80" fill="#8a6bea"/><path d="M14 68h24V52h24V36h24V20h28" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="54" r="7" fill="#ffd034"/><circle cx="50" cy="38" r="7" fill="#ffd034"/><circle cx="74" cy="22" r="7" fill="#ffd034"/><path d="M104 20V4l14 5-14 5" fill="#ff8f5c" stroke="#10214a" stroke-width="2.500" stroke-linejoin="round"/></svg>';
const OTROS = 'recreo-jugadores';
const perfiles = () => { try { return JSON.parse(localStorage.getItem(OTROS)) || []; } catch { return []; } };
const cambiarJugador = id => {
  const l = perfiles(), i = l.findIndex(p => p.id === id), entra = i < 0 ? null : l.splice(i, 1)[0].datos;
  if (yo.nombre) { guardar(); l.push({ id: 'j' + Date.now().toString(36), datos: yo }); }
  try { localStorage.setItem(OTROS, JSON.stringify(l)); localStorage.setItem(CLAVE, JSON.stringify(entra || { idioma: yo.idioma, sonido: yo.sonido, musica: yo.musica, vol: yo.vol, voz: yo.voz })); } catch { return; }
  guardar = () => {}; location.reload(); // se vuelve a abrir con los datos del otro jugador
};
const disenos = () => `<div class="disenos" role="group" aria-label="Diseño del juego">${[['nino', 'Patio', 'Para peques'], ['joven', 'Noche', 'Para mayores']].map(([k, t, s]) => `<button type="button" data-estilo="${k}" aria-pressed="${(k === 'joven') === joven()}"><i class="muestra ${k}"></i><span><b>${t}</b><small>${s}</small></span></button>`).join('')}</div>`;
const PANTALLAS = {
  entrada() {
    const otros = perfiles().length;
    pintar(`${otros && !yo.nombre ? volver('jugadores', 'Jugadores') : ''}<div class="menu alta">${portada(yo.avatar, yo.nombre)}<form class="entrada" id="alta"><h1>${yo.nombre ? 'Mi perfil' : letras('Recreo') + '<span class="solo-voz">Recreo</span>'}</h1>${yo.nombre ? '' : '<p>Salta por la rayuela acertando preguntas de clase. Elige quién vas a ser.</p>' + lenguas()}
      <div class="avatares" role="group" aria-label="Personaje">${Object.keys(CARAS).map(k => `<button type="button" data-avatar="${k}" aria-pressed="${k === yo.avatar}" aria-label="${NOMBRES_CARA[k]}">${cara(k)}</button>`).join('')}</div>
      <div class="dos-campos"><div><label for="apodo">Tu apodo o nombre</label><input id="apodo" maxlength="14" autocomplete="off" autocapitalize="words" value="${esc(yo.nombre)}" placeholder="Saldrá en el patio"></div><div><label for="edad">Tu edad</label><input id="edad" type="number" inputmode="numeric" min="3" max="99" value="${yo.edad || ''}" placeholder="Años"></div></div>
      <div><b class="rotulo-c">Diseño del juego</b>${disenos()}</div>
      <div><button class="boton" type="submit">${yo.nombre ? 'Guardar' : 'Elegir mi curso'}</button></div></form></div>`);
  },
  jugadores() {
    const l = [...(yo.nombre ? [[null, yo]] : []), ...perfiles().map(p => [p.id, p.datos])];
    pintar(`<div class="tope">${volver(yo.nombre ? 'menu' : 'entrada', yo.nombre ? 'Menú' : 'Volver')}<h1>¿Quién juega?</h1></div><p class="adulto">Cada jugador guarda sus estrellas, su curso y su diseño en este dispositivo.</p><div class="jugadores">${l.map(([id, d]) => `<div class="jugador${id ? '' : ' actual'}"><button type="button" class="elige-j" data-jugador="${id || ''}">${caraDe(d)}<span><b>${esc(d.nombre)}</b><small>${[d.edad ? d.edad + ' años' : '', d.etapa && CURSOS[d.etapa] ? CURSOS[d.etapa][2] : ''].filter(Boolean).join(', ') || 'Sin curso'}</small>${id ? '' : '<em>Jugando ahora</em>'}</span></button>${id ? `<button type="button" class="quita-j" data-quita="${id}">Quitar</button>` : ''}</div>`).join('')}<button type="button" class="elige-j nuevo-j" data-jugador="nuevo"><span class="mas-j" aria-hidden="true">+</span><span><b>Nuevo jugador</b></span></button></div>`);
  },
  menu() {
    if (hayVersion) return location.reload(); // hay una versión nueva ya descargada
    const e = yo.etapa, f = e ? fallosDe(e).length : 0;
    if (e) cargar(e).catch(() => {});
    const op = (clase, datos, ic, t, sub) => `<button class="menu-op ${clase}" ${datos}><span class="ic">${ICONOS[ic]}</span><span><b>${t}</b><small>${sub}</small></span></button>`;
    pintar(`<div class="menu">${portada(yo.avatar, yo.nombre)}<div><div class="saludo"><h1>¡Hola, ${esc(yo.nombre)}!</h1><div class="saludo-b">${botonCancion()}<button class="salir lengua" data-ir="jugadores">${I_GENTE}<span>Jugadores</span></button><button class="salir lengua" data-ir="idioma" title="Cambiar de idioma" aria-label="Cambiar de idioma">${I_MUNDO}<span lang="${yo.idioma}">${yo.idioma.toUpperCase()}</span></button></div></div><div class="menu-ops">
      <div class="duo">${op('principal', `data-ir="${e ? 'patio' : 'cursos'}"`, 'jugar', 'Jugar', e ? 'A por las estrellas' : 'Elige primero tu curso')}
      ${op('principal naranja', 'data-ir="cursos"', 'cursos', 'Curso', e ? `<strong>${CURSOS[e][2]}</strong><i>Cambiar curso</i>` : '<i>Elegir</i>')}</div>
      <div class="duo">${op('verde', `data-ir="${e ? 'estudio' : 'cursos-estudio'}"`, 'estudiar', 'Estudiar', 'Apuntes y mapas, sin puntos')}
      ${op('rosa', `data-ir="${e ? 'reto' : 'cursos'}"`, 'reto', 'Reto del día', yo.reto?.d === DIARIO.hoy() ? 'Hecho. Mañana hay otro' : 'Cinco preguntas')}</div>
      ${f ? op('', 'data-repaso="1"', 'repaso', 'Repaso de hoy', plural(f, 'pregunta para no olvidar', 'preguntas para no olvidar')) : ''}
      <div class="duo corto">${op('', 'data-ir="perfil"', 'progreso', 'Mi progreso', `${plural(estrellas(), 'estrella', 'estrellas')}`)}
      ${op('', 'data-ir="entrada"', 'personaje', 'Mi perfil', 'Nombre y edad')}</div>
      <div class="atajos"><button class="salir" data-ir="ropa">${ATAJOS.ropa}<span>Premios</span></button><button class="salir" data-ir="duelo">${ATAJOS.duelo}<span>Duelo</span></button><button class="salir" data-ir="ajustes">${ATAJOS.ajustes}<span>Ajustes</span></button><button class="salir" data-ir="familias">${ATAJOS.familias}<span>Familias</span></button>${esApp() ? '' : `<button class="salir" ${aviso ? 'id="instalar"' : 'data-ir="app"'}>${ATAJOS.app}<span>App</span></button>`}</div></div></div></div>`);
  },
  idioma() {
    pintar(`<div class="tope">${volver('menu', 'Menú')}<h1>Elige el idioma</h1></div>${lenguas()}<p class="nota-lengua">En catalán, euskera y gallego están los menús y las preguntas de Infantil. Las preguntas de los demás cursos siguen en castellano.</p>`);
  },
  app() {
    const PASOS = {
      ios: ['iPhone y iPad', ['Abre recreo-tau.vercel.app en Safari.', 'Toca el botón Compartir (el cuadrado con una flecha hacia arriba).', 'Elige «Añadir a pantalla de inicio» y toca «Añadir».'], 'La app puede empezar de cero, sin el progreso que ya tengas en Safari.'],
      android: ['Android', ['Abre recreo-tau.vercel.app en Chrome.', 'Toca el menú de los tres puntos.', 'Elige «Instalar aplicación» o «Añadir a pantalla de inicio».']],
      pc: ['Ordenador', ['Abre recreo-tau.vercel.app en Chrome o Edge.', 'Pulsa el icono de instalar, a la derecha de la barra de direcciones.', 'Confirma con «Instalar».'], 'En un Mac también puedes usar Safari: menú Archivo, «Añadir al Dock».']
    };
    const ua = navigator.userAgent, mio = /iPhone|iPad|iPod/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(ua) ? 'android' : 'pc';
    const lista = ([, p, nota]) => `<ol>${p.map(x => `<li>${x}</li>`).join('')}</ol>${nota ? `<p class="nota">${nota}</p>` : ''}`;
    pintar(`<div class="app">${volver('menu', 'Menú')}<div class="ficha-app"><img src="icono-192.png" alt=""><div><h1>Descargar la app</h1><p>Se abre como cualquier otra, con su icono, y funciona sin conexión.</p></div></div>
      ${esApp() ? '<p>Ya estás usando la app.</p>' : aviso ? '<div><button class="boton" id="instalar">Instalar ahora</button></div>' : `<div class="pasos"><h2>${PASOS[mio][0]}</h2>${lista(PASOS[mio])}</div>`}
      ${Object.keys(PASOS).filter(k => k !== mio).map(k => `<details><summary>${PASOS[k][0]}</summary>${lista(PASOS[k])}</details>`).join('')}</div>`);
  },
  cursos(estudio) {
    if (!estudio) trasCurso = 'patio';
    pintar(`<div class="tope">${volver(estudio && yo.etapa ? 'estudio' : 'menu')}<h1>Elige tu curso</h1></div>${Object.entries(ETAPAS).filter(([et]) => Object.values(CURSOS).some(c => c[0] === et)).map(([et, sub]) => `<section class="etapa ${et.toLowerCase()}"><h2>${et}</h2><p>${sub}</p><div class="cursos">${Object.entries(CURSOS).filter(c => c[1][0] === et).map(([k, c]) => { const r = resumen(k); return `<button class="curso" data-etapa="${k}" aria-pressed="${k === yo.etapa}" aria-label="${c[2]}. ${c[3]}. ${r.est} de ${r.max} estrellas"><span class="num">${c[1]}${et === 'Infantil' ? '<i>años</i>' : ''}</span><small>${c[3]}</small><span class="est">${estrella(true)}${r.est}<em>/${r.max}</em></span></button>`; }).join('')}</div></section>`).join('')}`);
  },
  patio() {
    if (!yo.etapa) return ir('cursos');
    cargar(yo.etapa).catch(() => {});
    const f = fallosDe(yo.etapa).length, mini = sinLeer(yo.etapa);
    const sinVoz = !HABLA.hay();
    const zona = (a, dibujo, nombre, est) => `<button class="zona" data-asig="${a}">${dibujo}<span class="pie">${nombre}${est}</span></button>`;
    pintar(`<div class="tope">${volver('menu', 'Menú')}<h1>${CURSOS[yo.etapa][2]}</h1><button class="salir" data-ir="cursos" >Cambiar curso</button></div>${mini ? `<p class="adulto">Se juega sin leer: ${sinVoz ? 'este navegador no puede hablar en español, así que un mayor tiene que leer las preguntas' : hablaSola() ? 'el juego dice cada pregunta en voz alta y se responde tocando un dibujo' : 'activa el sonido y la voz arriba para que el juego diga las preguntas'}.</p>` : ''}<div class="patio">${mini
      ? Object.entries(ZONAS).map(([a, [n, d]]) => zona(a, verDibujo(d).replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"'), nombreDe(yo.etapa, a), tres(estrellasDe(nivelDe(clave(yo.etapa, a), 0).mejor)))).join('')
      : PLAN[yo.etapa].map(a => { const h = superados(yo.etapa, a); return zona(a, escena(a), nombreDe(yo.etapa, a), `<span class="est" role="img" aria-label="${h} de 3 niveles superados">${h}/3</span>`); }).join('')}</div>
      <div class="extras">${conCuadro(yo.etapa) ? `<button class="mi-cuadro" data-ir="cuadro">${CUADRO.pintar(cuadrosDe(yo.etapa).at(-1))}<span><b>Mi cuadro</b><small>${pinceladas(yo.etapa) ? `Tienes ${plural(pinceladas(yo.etapa), 'pincelada', 'pinceladas')} para pintar` : 'Cada estrella te da una pincelada'}</small></span></button>` : ''}<button class="mi-cuadro" data-ir="juegos">${SALA}<span><b>Juegos</b><small>${sinLeer(yo.etapa) ? 'Rompecabezas y parejas' : 'Ahorcado, sopa de letras, parejas y puzles'}</small></span></button>${/^(eso|bach)/.test(yo.etapa) ? `<button class="mi-cuadro" data-ir="examen">${EXAMEN}<span><b>Examen</b><small>Elige temas y tiempo, con nota sobre 10</small></span></button>` : ''}${/^(p5|p6|eso|bach)/.test(yo.etapa) ? `<button class="mi-cuadro" data-ir="problemas">${PIZARRIN}<span><b>Problemas paso a paso</b><small>Por partes y con pistas</small></span></button>` : ''}</div>
      ${f ? `<div class="repaso"><div><h2>Repaso de hoy</h2><p>${f === 1 ? 'Tienes 1 pregunta' : `Tienes ${f} preguntas`} para no olvidar lo aprendido.</p></div><button class="boton" data-repaso="1">Repasar</button></div>` : ''}`);
  },
  asignatura() {
    const k = clave(yo.etapa, actual), niveles = nivelesDe(yo.etapa, actual);
    if (niveles.some(n => n.ids.some(conMapa))) bajar('mapas').catch(() => {}); // se adelanta mientras se elige nivel
    pintar(`<div class="dentro">${escena(actual)}<div>${volver('patio', CURSOS[yo.etapa][2])}<h1>${nombreDe(yo.etapa, actual)}</h1><p>Acierta ${MINIMO} de 10 para abrir el siguiente nivel. Con 2 estrellas en los tres, dominas la materia.</p><div class="niveles">` + niveles.map((n, i) => {
      const d = nivelDe(k, i), ok = abierto(k, i), vistas = n.ids.filter(id => vistasDe(id[0], id[1])[id[2]]).length;
      return `<button class="nivel" data-nivel="${i}" ${ok ? '' : 'disabled'}><span class="num">${i + 1}</span><span><h3>${n.nombre}</h3><small>${!ok ? 'Supera antes el nivel ' + i : d.veces ? `Tu mejor resultado: ${d.mejor} de 10. Has visto ${vistas} de ${n.ids.length} preguntas` : `${n.ids.length} preguntas. Sin jugar todavía`}</small></span>${ok ? tres(estrellasDe(d.mejor)) : ''}</button>`;
    }).join('') + '</div></div></div>');
  },
  juegos() { if (!yo.etapa) return ir('cursos'); JUGAR.sala(volver('patio', CURSOS[yo.etapa][2])); },
  cuadro() {
    const e = yo.etapa; if (!conCuadro(e)) return ir('patio');
    const l = cuadrosDe(e), q = l.at(-1), n = pinceladas(e), lleno = Object.keys(q.c).length === CUADRO.TOTAL, hechos = l.filter(x => Object.keys(x.c).length === CUADRO.TOTAL), libres = Object.keys(CARAS);
    pintar(`<div class="tope">${volver('patio', CURSOS[e][2])}<h1>Mi cuadro</h1><span class="est">${I_BROCHA}${n}</span></div>
      <p class="adulto" id="guia">${lleno ? '¡Has terminado el cuadro! Elige el animal del siguiente.' : n ? `Tienes ${plural(n, 'pincelada', 'pinceladas')}. Elige un color y toca una parte del dibujo.` : 'Gana estrellas o repasa tus fallos para conseguir pinceladas.'}</p>
      <div class="lienzo${n && !lleno ? ' activo' : ''}">${CUADRO.pintar(q)}</div>
      ${lleno ? `<div class="avatares">${libres.map(k => `<button type="button" data-cuadro="${k}" aria-label="${NOMBRES_CARA[k]}">${cara(k)}</button>`).join('')}</div>` : `<div class="brochas" role="group" aria-label="Colores"><button type="button" class="magica" data-brocha="0" aria-pressed="${brocha === '0'}" aria-label="Color mágico: el suyo" title="Color mágico"></button>${CUADRO.PALETA.map(c => `<button type="button" data-brocha="${c}" aria-pressed="${brocha === c}" aria-label="Color" style="background:${c}"></button>`).join('')}</div>`}
      ${!n && !lleno ? `<div class="fila centro"><button class="boton" data-ir="patio">Jugar</button>${fallosDe(e).length ? '<button class="boton blanco" data-repaso="1">Repasar fallos</button>' : ''}</div>` : ''}
      ${hechos.length ? `<h2>Mis cuadros terminados</h2><div class="galeria">${hechos.map(x => CUADRO.pintar(x, 'Cuadro terminado')).join('')}</div>` : ''}`);
  },
  jugar() { pregunta(); },
  'cursos-estudio'() { trasCurso = 'estudio'; PANTALLAS.cursos(true); },
  ...Object.fromEntries('estudio tema apuntes tarjetas fotos mentales mental mudos mudo cuerpo siluetas'.split(' ').map(r => [r, () => conEstudio(E => E.pantallas[r]())])),
  ...Object.fromEntries('familias copia reto duelo ropa examen problemas problema ajustes'.split(' ').map(r => [r, () => conExtras(E => E.pantallas[r]())])),
  perfil() {
    if (!CURSOS[visto]) visto = yo.etapa || 'p1';
    const pc = yo.respuestas ? Math.round(100 * yo.aciertos / yo.respuestas) : 0, tab = (k, t) => `<button type="button" data-vista="${k}" aria-pressed="${k === vista}">${t}</button>`;
    const VISTAS = {
      materias() {
        const r = resumen(visto);
        return `<div class="tope"><h2>${CURSOS[visto][2]}</h2><p>${r.dom} de ${r.materias} materias dominadas</p></div><div class="materias">${zonasDe(visto).map(a => {
          const l = estrellasEn(visto, a), n = suma(l), max = l.length * 3, sup = superados(visto, a), jugada = l.some((_, i) => nivelDe(clave(visto, a), i).veces), dom = dominada(visto, a);
          return `<button class="materia${dom ? ' dom' : ''}" data-asig="${a}" data-de="${visto}">${sinLeer(visto) ? verDibujo(ZONAS[a][1]) : joven() ? `<span class="ficha-i" style="--f1:${(ICONO_M[a] || ICONO_M.lengua)[1]};--f2:${(ICONO_M[a] || ICONO_M.lengua)[2]}">${iconoDe(a, '#fff')}</span>` : escena(a)}<span><b>${nombreDe(visto, a)}</b><em>${dom ? 'Dominada' : sup === l.length ? 'Superada' : jugada ? 'En marcha' : 'Sin empezar'}</em>${barra(n, max, 'estrellas')}<small>${n} de ${max} estrellas</small></span></button>`;
        }).join('')}</div><p class="nota">Dominas una materia con 2 estrellas o más en ${sinLeer(visto) ? 'su juego' : 'sus tres niveles'}.</p>`;
      },
      cursos: () => `<div class="filas">${Object.entries(CURSOS).map(([k, c]) => { const r = resumen(k); return `<button class="fila-curso" data-ver="${k}"><b>${c[2]}</b>${barra(r.est, r.max, 'estrellas')}<span class="est">${estrella(true)}${r.est}/${r.max}</span><small>${r.dom} de ${r.materias} materias dominadas</small></button>`; }).join('')}</div>`,
      logros: () => `<h2>${yo.logros.length} de ${LOGROS.length} logros</h2><ul class="logros">${LOGROS.map(l => { const si = yo.logros.includes(l[0]); return `<li class="${si ? 'si' : ''}">${medalla(si)}<div><b>${l[1]}</b><span>${l[2]}${si ? '. ¡Conseguido!' : ''}</span></div></li>`; }).join('')}</ul>`
    };
    pintar(`${volver('menu', 'Menú')}<div class="quien">${miCara()}<div><h1>${esc(yo.nombre)}</h1><p class="datos-yo">${[yo.edad ? yo.edad + ' años' : '', yo.etapa ? CURSOS[yo.etapa][2] : ''].filter(Boolean).join(', ')}</p><div class="fila"><button class="salir" data-ir="entrada">Cambiar mis datos</button><button class="salir" data-ir="jugadores">Cambiar de jugador</button></div></div>${disenos()}</div>
      <div class="cifras"><div><b>${estrellas()}</b>${estrellas() === 1 ? 'estrella' : 'estrellas'}</div><div><b>${dominadas()}</b>${dominadas() === 1 ? 'materia dominada' : 'materias dominadas'}</div><div><b>${hechos()}</b>${hechos() === 1 ? 'nivel superado' : 'niveles superados'}</div><div><b>${yo.respuestas ? pc + '\u00a0%' : '–'}</b>de aciertos</div><div><b>${yo.mejorRacha}</b>mejor racha</div><div><b>${tiempo(yo.segundos)}</b>jugando</div></div>
      <div class="etapas" role="group" aria-label="Qué ver">${tab('materias', 'Materias')}${tab('cursos', 'Cursos')}${tab('logros', 'Logros')}</div>
      <div class="vista">${VISTAS[vista]()}</div>
      <p class="nota">Tu progreso se guarda solo en este dispositivo. Los mapas usan datos del ${esTienda ? 'Instituto Geográfico Nacional' : '<a style="color:inherit" href="https://www.ign.es">Instituto Geográfico Nacional</a>'} (CC BY 4.0) y de Natural Earth. <a style="color:inherit" href="privacidad.html">Privacidad</a></p>`);
  }
};
let brocha = '0';
const I_BROCHA = svg(24, 24, '<path d="M20 3q-9 4-12 10l3 3q6-3 9-13z" fill="#ffd034" stroke="#10214a" stroke-width="1.600" stroke-linejoin="round"/><path d="M8 13q-4 0-4 4 0 2-2 3 7 3 9-4z" fill="#f2643d" stroke="#10214a" stroke-width="1.600" stroke-linejoin="round"/>');
const conCuadro = e => /^(infantil5?|p\d)$/.test(e);
const cuadrosDe = e => (yo.cuadros ||= {})[e] ||= [{ a: yo.avatar in CARAS ? yo.avatar : 'zorro', c: {} }];
const pinceladas = e => Math.max(0, resumen(e).est + Math.floor((yo.reparos?.[e] || 0) / 3) + Math.floor((yo.juegos?.[e] || 0) / 2) - suma(cuadrosDe(e).map(q => Object.keys(q.c).length)));
pantalla.addEventListener('click', ev => {
  const g = ev.target.closest('.lienzo.activo .parte'); if (!g) return;
  const e = yo.etapa, q = cuadrosDe(e).at(-1), i = g.dataset.parte, nueva = !(i in q.c); if (nueva && !pinceladas(e)) return;
  q.c[i] = brocha === '0' ? 0 : brocha; guardar(); sonar([[523 * 2 ** (Object.keys(q.c).length / 12), 0, .16]]);
  const lleno = Object.keys(q.c).length === CUADRO.TOTAL; PANTALLAS.cuadro(); $(`.parte[data-parte="${i}"]`).classList.add('recien');
  if (lleno && nueva) { EFECTOS.fiesta(); sonar([[523, 0, .16], [659, .12, .16], [784, .24, .16], [1047, .36, .4]]); if (hablaSola()) decir('¡Qué cuadro tan bonito!', 'es-ES'); }
});
const conMapa = id => { const q = leer(...id); return q && [q.img, ...(q.imgs || [])].some(d => /^(ccaa|rio|mundo|eu)(:|[A-Z]|$)/.test(d || '')); };
const esperar = (promesa, f) => {
  const e = yo.etapa; document.body.classList.add('cargando');
  promesa.then(() => { if (yo.etapa === e) f(); }, () => { $('#aviso').textContent = 'No se ha podido cargar esta parte.'; if (!$('.fallo')) pantalla.insertAdjacentHTML('afterbegin', '<p class="fallo">No se ha podido cargar esta parte. Comprueba la conexión y vuelve a tocar.</p>'); }).finally(() => document.body.classList.remove('cargando'));
};
const conPreguntas = f => listas[yo.etapa] ? f() : esperar(cargar(yo.etapa), f);
let estudio = null, trasCurso = 'patio';
const conEstudio = f => {
  if (!yo.etapa) return ir('cursos-estudio', false);
  if (estudio && listas[yo.etapa]) return f(estudio);
  esperar(Promise.all([cargar(yo.etapa), bajar('estudio')]), () => { estudio ||= ESTUDIO({ SI, NO, joven, guardar, pintar, esc, yo, sonar, volver, ir, bajar, esperar, barajar, leer, practicar, conMapas, esTienda, decir: (t, l) => { if (hablaSola()) { callar(); decir(t, l); } },
    nombreDe: a => a ? nombreDe(yo.etapa, a) : CURSOS[yo.etapa][2], niveles: a => nivelesDe(yo.etapa, a).map((n, i) => ({ ...n, g: BANCO[bancoDe(yo.etapa)]?.[a]?.[i]?.g })),
    materias: () => zonasDe(yo.etapa).map(a => [a, nombreDe(yo.etapa, a), sinLeer(yo.etapa) ? verDibujo(ZONAS[a][1]).replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"') : escena(a)]) }); f(estudio); });
};
const practicar = (a, n) => { actual = a; const { nombre, ids } = nivelesDe(yo.etapa, a)[n], l = barajar([...ids]); conMapas(l, () => nueva(nombreDe(yo.etapa, a) + (sinLeer(yo.etapa) || /^Nivel/.test(nombre) ? '' : ': ' + nombre), l, { estudio: true, bien: 0, total: l.length })); };
let extras = null;
const conExtras = f => {
  if (extras && laminas && (!yo.etapa || listas[yo.etapa])) return f(extras);
  esperar(Promise.all([bajar('extras'), conLaminas(), yo.etapa && cargar(yo.etapa)]), () => { extras ||= EXTRAS({ yo, $, esc, pintar, volver, ir, guardar, sonar, barajar, leer, joven, nueva, conMapas, bajar, cargar, esperar, clave, nivelesDe, nombreDe, sinLeer, esMini, buena, recuerda, estrellas, estrellasDe, resumen, perfiles, cabecera, callar, tiempo, plural, zonasDe, dominada, nivelDe, fallosDe, materia, materiaDe, conMayuscula, miCara, ver: aplicarVista, estrella, esIngles, conMapa, icono, medalla, lograda, premios, revisarLogros, descanso, decir: (t, l) => { if (hablaSola()) { callar(); decir(t, l); } }, CLAVE, OTROS, SI, NO, esTienda, sellar: () => { guardar = () => {}; }, curso: e => CURSOS[e]?.[2] || '' }); f(extras); });
};
const conMapas = (ids, f) => typeof MAPAS === 'undefined' && ids.some(conMapa) ? esperar(bajar('mapas'), f) : f();
let laminas = false; const LIGERAS = ['menu', 'jugadores', 'idioma', 'entrada', 'cursos', 'cursos-estudio', 'app'], conLaminas = () => bajar('laminas').then(() => { laminas = true; });
const ir = (r, apuntar = true) => { if (!laminas && !LIGERAS.includes(r)) return esperar(conLaminas(), () => ir(r, apuntar)); callar(); if (apuntar) try { history[ruta === r && r !== 'jugar' ? 'replaceState' : 'pushState']({ r }, ''); } catch {} if (r !== 'jugar') partida = null; ruta = r; PANTALLAS[r](); };
addEventListener('popstate', e => { let r = e.state?.r; if (ruta === 'jugar' && partida?.i > 0) { try { history.pushState({ r: 'jugar' }, ''); } catch {} return moverse(-1); } if (r === 'jugar') r = partida?.modo || ruta === 'fin' ? 'menu' : partida?.estudio ? 'estudio' : 'asignatura'; if (!PANTALLAS[r]) r = 'menu'; if (r === 'asignatura' && (!listas[yo.etapa] || sinLeer(yo.etapa))) r = 'patio'; ir(yo.nombre ? r : 'entrada', false); });
const CASILLAS = [[0, .5], [1, .5], [2, .5], [3, 0], [3, 1], [4, .5], [5, 0], [5, 1], [6, .5], [7, .5]];
const rayuela = () => partida.modo === 'duelo' ? marcas() : joven() ? `<div class="rayuela pasos-p" role="img" aria-label="Pregunta ${partida.i + 1} de ${partida.items.length}">${partida.items.map((_, i) => `<i class="${partida.res[i] === true ? 'si' : partida.res[i] === false ? 'no' : ''}${i === partida.i ? ' aqui' : ''}"></i>`).join('')}</div>` : svg(esMini(partida.items[0].id[0]) ? 212 : 412, 104, CASILLAS.slice(0, partida.items.length).map(([c, f], i) => { const r = partida.res[i], x = 6 + c * 50, y = 2 + f * 50; return `<rect x="${x}" y="${y}" width="50" height="50" fill="${r === true ? '#ffd034' : r === false ? '#f2643d' : '#1847aa'}" stroke="#fff" stroke-width="4"/><text x="${x + 25}" y="${y + 34}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="25" fill="${r === undefined ? '#fff' : T}">${i + 1}</text>`; }).join('') + `<g class="ficha" style="transform:translate(${CASILLAS[partida.i][0] * 50 + 10}px,${CASILLAS[partida.i][1] * 50 + 6}px)"><g class="salto"><g transform="scale(.42)">${vestido(yo.avatar, yo.ropa)}</g></g></g>`, `Pregunta ${partida.i + 1} de ${partida.items.length}`).replace('<svg', '<svg class="rayuela"');
const marcas = () => `<div class="rayuela marcas">${partida.j.map((j, n) => `<div class="${partida.i % 2 === n ? 'turno' : ''}">${caraDe(j)}<span><b>${esc(j.nombre)}</b><span class="bolas" role="img" aria-label="${partida.res.filter((x, i) => i % 2 === n && x).length} aciertos">${Array.from({ length: partida.items.length / 2 }, (_, i) => { const x = partida.res[i * 2 + n]; return `<i class="${x === true ? 'si' : x === false ? 'no' : ''}"></i>`; }).join('')}</span></span></div>`).join('')}</div>`;
const item = id => { const q = leer(...id), n = [...(q.o || q.imgs || []).keys()]; return { id, orden: q.orden ? n : barajar(n) }; };
const nueva = (titulo, ids, extra) => { partida = { titulo, i: 0, res: [], dadas: [], dada: null, items: ids.map(item), ...extra }; ir('jugar'); };
const vistasDe = (k, n) => yo.vistas[k + '/' + n] ||= nivelDe(k, n).veces ? Array(10).fill(1) : [];
const esCuenta = q => /\d\s?[+−×:·÷]\s?\(?\d/.test(q.p) && q.p.length < 60;
const laCuenta = q => { const m = q.p.replace(/(\d)\.(?=\d{3})/g, '$1').match(/(?<![\d,+−×:] ?)(\d+) ([+−×:]) (\d+)(?! ?[\d,+−×:/])/); if (!m) return null; const a = +m[1], b = +m[3]; return a > 9 && b && !(m[2] === '−' && b > a) && !(m[2] === ':' && a < b) && a < 1e6 && b < 1e4 ? [m[2], a, b] : null; };
const empezar = n => {
  const k = clave(yo.etapa, actual), { nombre, ids: todas } = nivelesDe(yo.etapa, actual)[n], v = id => vistasDe(id[0], id[1])[id[2]] || 0;
  const cola = barajar(todas).sort((a, b) => v(a) - v(b)), sale = [], quedan = []; let cuentas = 0, piezas = 0;
  for (const id of cola) { const q = leer(...id), c = esCuenta(q), t = !!q.t; (c && ++cuentas > 3) || (t && ++piezas > 4) ? quedan.push(id) : sale.push(id); }
  const ids = barajar([...sale, ...quedan].slice(0, esMini(k) ? 5 : 10));
  conMapas(ids, () => nueva(nombreDe(yo.etapa, actual) + (esMini(k) ? '' : ': ' + nombre), ids, { k, nivel: n }));
};
const repasar = () => { const ids = barajar(fallosDe(yo.etapa).map(f => { const p = f.split('/'); return [p[0], +p[1], +p[2]]; }).filter(id => leer(...id))).slice(0, sinLeer(yo.etapa) ? 5 : 10); if (ids.length) conMapas(ids, () => nueva('Repaso de hoy', ids, { repaso: true })); else { const e = fallosDe(yo.etapa); yo.fallos = yo.fallos.filter(f => !e.includes(f)); for (const f of e) delete yo.rep?.[f]; guardar(); ir('patio'); } };
const TAPADA = svg(320, 200, `<rect width="320" height="200" fill="#dfe8fd"/><path d="M0 0h320L0 200z" fill="#cfdcfb"/><circle cx="160" cy="92" r="56" fill="#1847aa"/><text x="160" y="118" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="76" fill="#ffd034">?</text><text x="160" y="180" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="700" font-size="17" fill="#1847aa">Se descubre al responder</text>`, 'Imagen tapada: se descubre al responder');
const lamina = (q, d) => !q.tarde || d !== null ? verDibujo(q.img) : /^(ccaa|rio|mundo|eu):/.test(q.img) ? verDibujo(q.img.replace(/:.*/, ':-')) : TAPADA;
const buena = q => q.t ? PIEZAS.solucion(q) : q.o ? q.o[q.bien] : nombrar(q.imgs[q.bien]);
const tocado = q => q.imgs && partida.dada !== q.bien && partida.dada >= 0 ? nombrar(q.imgs[partida.dada]) : '';
const recuerda = q => q.m ? `<p class="recuerda">${I_IDEA}<span>${esc(q.m)}</span></p>` : '';
const explicacion = q => {
  const ok = partida.dada === q.bien, mini = esMini(partida.items[partida.i].id[0]), otro = tocado(q);
  return `<div class="expl${ok ? '' : ' casi-bien'}"><div><b>${ok ? (yo.racha > 2 && !mini && !partida.estudio && partida.modo !== 'duelo' ? `¡Bien! ${yo.racha} seguidas` : '¡Bien!') : mini ? 'Mira, es este' : partida.dada < 0 ? 'Esta es la respuesta' : partida.estudio ? 'Casi. Luego volverá a salir' : 'Casi. Mira por qué'}</b><p>${otro ? `Has tocado ${esc(otro)}. ` : ''}${q.t && !ok && q.t !== 'pares' ? `<strong>${esc(buena(q))}</strong><br>` : ''}${esc(q.x)}</p>${recuerda(q)}</div><button class="boton" id="seguir">${partida.i < partida.items.length - 1 ? 'Siguiente' : partida.estudio ? 'Terminar' : 'Ver resultado'}</button></div>`;
};
const sello = si => `<span class="marca-r" role="img" aria-label="${si ? 'Correcta' : 'Tu respuesta'}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11"/><path d="${si ? 'M6.500 12.500l3.800 3.800 7.200-8' : 'M8 8l8 8M16 8l-8 8'}"/></svg></span>`;
const corregir = q => {
  const d = partida.dada, i = partida.i, casilla = document.querySelectorAll('.rayuela rect')[i];
  document.querySelectorAll('.op').forEach(b => { const k = +b.dataset.op; b.disabled = true; if (k === q.bien || k === d) { b.classList.add(k === q.bien ? 'ok' : 'no'); b.insertAdjacentHTML('beforeend', `${sello(k === q.bien)}`); } });
  if (partida.modo === 'duelo') $('.marcas').outerHTML = marcas();
  $('.pasos-p .aqui')?.classList.add(partida.res[i] ? 'si' : 'no');
  if (casilla) { casilla.setAttribute('fill', partida.res[i] ? '#ffd034' : '#f2643d'); casilla.nextElementSibling.setAttribute('fill', T); }
  if (q.tarde) { const l = $('.lamina'); l.innerHTML = lamina(q, d); l.classList.add('descubre'); }
  const h = $('.hueco'); if (h) h.textContent = q.o?.[q.bien] ?? '';
  $('.oye')?.classList.add('abierto'); $('#ver-texto')?.remove();
  $('.juego').classList.remove('nueva'); $('.juego').classList.add('vista-r'); $('.juego').insertAdjacentHTML('beforeend', explicacion(q)); medirHoja();
  if (esMini(partida.items[i].id[0]) && hablaSola()) leerPregunta();
};
const pregunta = () => {
  const it = partida.items[partida.i], q = leer(...it.id), bien = q.bien, cortas = q.o && q.o.every(o => o.length < 9), d = partida.dada, mini = esMini(it.id[0]), peque = mini || (it.id[0].startsWith('p-') && it.id[1] === 0);
  const marca = k => d === null ? '' : k === bien ? sello(true) : k === d ? sello(false) : '';
  const clase = k => d === null ? '' : k === bien ? ' ok' : k === d ? ' no' : '';
  const titulo = esc(q.p).replace(/ (€|%)/g, '\u00a0$1').replace('___', `<span class="hueco" style="min-width:${Math.min(16, Math.max(3, ...(q.o || ['']).map(o => o.length)) * .62)}em">${d === null ? '<span aria-label="hueco">&nbsp;</span>' : esc(q.o?.[bien] ?? '')}</span>`);
  pintar(`<div class="juego${peque ? ' peque' : ''}${mini ? ' mini' : ''}${enCastellano() ? ' castellano' : ''}${d === null ? ' nueva' : ''}"><div class="arriba"><button class="salir" data-ir="${partida.modo ? partida.modo : partida.estudio ? mini ? 'estudio' : 'tema' : partida.repaso || mini ? 'patio' : 'asignatura'}">Salir</button><button class="salir previa" data-previa="1" ${partida.i ? '' : 'disabled'} aria-label="Ver la pregunta anterior" title="Ver la pregunta anterior">${I_ATRAS}<span>Anterior</span></button><span>${partida.titulo}</span></div>${partida.estudio ? `<div class="sin-prisa">${mini ? '' : `${partida.bien} de ${partida.total} aprendidas`}</div>` : rayuela()}
    <div class="carta${q.img || q.g ? ' con-lamina' : ''}"><div class="titulo"><h2>${titulo}</h2><button type="button" class="dibuja" id="pizarra" aria-label="Dibujar en la pizarra" title="Dibujar en la pizarra">${I_PINTAR}<span>Dibujar</span></button>${hayVoz ? `<button class="voz" id="voz" aria-label="${q.en ? 'Escuchar en inglés' : 'Leer en voz alta'}">${I_VOZ}</button>` : ''}</div>${q.img ? `<div class="lamina">${lamina(q, d)}</div>` : q.g ? `<div class="lamina">${grafica(q.g)}</div>` : ''}${q.lee ? `<blockquote class="lee" lang="en">${esc(q.lee)}</blockquote>` : q.oye ? `<div class="oye${d !== null || !HABLA.puede ? ' abierto' : ''}"><button type="button" class="boton" id="oir">${I_VOZ}Escuchar</button><button type="button" class="salir" id="ver-texto">Ver el texto</button><blockquote class="lee" lang="en">${esc(q.oye)}</blockquote></div>` : ''}
    ${q.t && d !== null ? `<p class="resuelta">${esc(buena(q))}</p>` : q.t ? PIEZAS.pintar(q) : `<div class="ops${q.imgs ? ' imgs' : cortas ? ' cortas' : ''}">${it.orden.map((k, v) => `<button class="op${q.imgs ? ' img' : ''}${clase(k)}" data-op="${k}" ${d === null ? '' : 'disabled'}><kbd>${v + 1}</kbd>${q.imgs ? verDibujo(q.imgs[k]) : `<span>${esc(q.o[k])}</span>`}${marca(k)}</button>`).join('')}</div>`}
    ${d === null && partida.estudio && !mini ? '<button type="button" class="salir ensena" id="ensena">No lo sé, enséñamelo</button>' : ''}</div>${d === null ? '' : explicacion(q)}</div>`); ajustar(); medirHoja();
  if (d === null && partida.i && $('.ficha') && !partida.estudio && !joven() && !EFECTOS.calma.matches) { // la ficha salta desde la casilla anterior
    const g = $('.ficha'), hasta = g.style.transform, [c, f] = CASILLAS[partida.i - 1];
    g.style.transition = 'none'; g.style.transform = `translate(${c * 50 + 10}px,${f * 50 + 6}px)`; g.getBoundingClientRect(); g.style.transition = ''; g.style.transform = hasta; $('.salto').classList.add('ya');
  }
  if (q.t && d === null) PIEZAS.montar($('.tablero'), q, ok => responder(ok ? 0 : 1));
  if (mini && hablaSola() && d === null) { leerPregunta(); prepararVoz(); }
};
const medirHoja = () => { const h = $('.expl'); document.body.style.setProperty('--hoja', h ? h.getBoundingClientRect().height + 'px' : '0px'); };
const abrirPizarra = () => {
  const j = $('.juego'), it = partida?.items[partida.i]; if (!j || !it || $('.pizarra')) return; const q = leer(...it.id);
  document.querySelectorAll('.carta svg').forEach(s => { s.style.height = s.style.width = ''; });
  j.classList.remove('nueva'); j.classList.add('con-pizarra'); j.append(PIZARRA.crear(it.id.join('/'), laCuenta(q), cerrarPizarra)); encajar(); scrollTo(0, 0); $('.pz-cierra').focus({ preventScroll: true });
};
const cerrarPizarra = () => { const j = $('.juego'), c = $('.carta'); $('.pizarra').remove(); j.classList.remove('con-pizarra'); j.style.height = ''; c.style.cssText = ''; ajustar(); $('#pizarra')?.focus({ preventScroll: true }); };
const encajar = () => {
  const j = $('.con-pizarra'); if (!j) return; const c = $('.carta'), z = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z')) || 1, lado = innerWidth > innerHeight && innerWidth >= 640, h = $('header');
  const alto = innerHeight - h.getBoundingClientRect().height - 30; j.style.height = alto / z + 'px';
  const tope = () => lado ? alto - (c.getBoundingClientRect().top - j.getBoundingClientRect().top) : alto * (innerWidth > 600 ? .56 : partida.dada === null ? .5 : .66);
  let k = 1; do { c.style.cssText = `zoom:${k};--z:${z * k}`; k -= .05; } while (k > .55 && c.getBoundingClientRect().height > tope() + 1);
  c.style.maxHeight = tope() / (z * (k + .05)) + 'px'; c.scrollTop = 0;
};
const medirCab = () => document.documentElement.style.setProperty('--cab', $('#cabecera').offsetHeight + 'px');
addEventListener('resize', () => { medirCab(); encajar(); });
new ResizeObserver(medirCab).observe($('#cabecera'));
const ajustar = () => {
  if ($('.con-pizarra')) return encajar();
  const d = document.documentElement, l = innerWidth < 600 ? [] : [...document.querySelectorAll('.ops.imgs svg,.lamina svg')]; if (!l.length || d.scrollHeight <= innerHeight + 1) return;
  const h = l.map(s => s.clientHeight || s.getBoundingClientRect().height);
  for (let k = .92; k > .55 && d.scrollHeight > innerHeight + 1; k -= .08) l.forEach((s, i) => { s.style.cssText += `;height:${h[i] * k}px;width:auto;max-width:100%;margin-inline:auto`; });
};
const verRespuesta = () => { const b = $('.op.ok') || $('.tablero'), h = $('.expl'); if (!b || !h) return; const s = b.getBoundingClientRect().bottom + 14 - h.getBoundingClientRect().top; if (s > 0) scrollBy({ top: s, behavior: EFECTOS.calma.matches ? 'auto' : 'smooth' }); };
const responder = k => {
  if (!partida || partida.dada !== null) return;
  const { id } = partida.items[partida.i], q = leer(...id), ok = k === q.bien, f = id.join('/');
  partida.dada = (partida.dadas ||= [])[partida.i] = k; partida.res[partida.i] = ok; $('#ensena')?.remove();
  if (partida.modo === 'duelo') guardar();
  else if (partida.estudio) { if (ok) partida.bien++; else partida.items.push(item(id)); }
  else {
  const c = yo.asig[partida.k || clave(yo.etapa, materiaDe(id))] ||= [0, 0]; DIARIO.apuntar(yo, yo.etapa, partida.k ? materia(partida.k) : materiaDe(id), ok); c[1]++; yo.respuestas++;
  const v = vistasDe(id[0], id[1]); v[id[2]] = (v[id[2]] || 0) + 1;
  if (ok) { c[0]++; yo.aciertos++; yo.racha++; yo.mejorRacha = Math.max(yo.mejorRacha, yo.racha); if (partida.repaso) { yo.repasadas++; (yo.reparos ||= {})[yo.etapa] = (yo.reparos[yo.etapa] || 0) + 1; } DIARIO.acertar(yo, f); yo.fallos = yo.fallos.filter(x => x !== f); }
  else { yo.racha = 0; DIARIO.fallar(yo, f); if (!yo.fallos.includes(f)) yo.fallos.push(f); }
  guardar(); }
  callar(); sonar(ok ? SI : esMini(id[0]) ? [[294, 0, .16], [220, .13, .26]] : NO); corregir(q);
  if (!(esMini(id[0]) && hablaSola())) $('#aviso').textContent = (ok ? 'Correcto. ' : 'Incorrecto. ') + q.x + (q.m ? ' ' + q.m : '');
  const s = $('#seguir'); s.focus({ preventScroll: true }); if (partida.estudio && !esMini(id[0])) $('.sin-prisa').textContent = `${partida.bien} de ${partida.total} aprendidas`; verRespuesta();
  if (ok) EFECTOS.estallar($('.op.ok') || $('.tablero'), !partida.estudio && yo.racha > 4 ? 44 : 24);
};
const aprender = l => l.length ? `<section class="aprender"><h2>Para recordar</h2><ul>${l.map(q => `<li><span>${esc(q.p).replace('___', '…')}</span><b>${esc(buena(q))}</b>${esc(q.x)}${recuerda(q)}</li>`).join('')}</ul></section>` : '';
const lograda = (si, m) => si ? `<div class="nuevo dorado">${medalla(true)}<div><b>¡Dominas ${nombreDe(yo.etapa, m)}!</b><br>${CURSOS[yo.etapa][2]}</div></div>` : '';
const premios = l => l.map(l => `<div class="nuevo">${medalla(true)}<div><b>Logro: ${l[1]}</b><br>${l[2]}</div></div>`).join('');
const moverse = n => { const i = partida.i + n; if (i < 0 || (n > 0 && partida.dada === null) || i >= partida.items.length) return; callar(); partida.i = i; partida.dada = partida.dadas?.[i] ?? null; partida.repaso_i = partida.dada !== null; $('#aviso').textContent = ''; pregunta(); };
const seguir = () => {
  callar();
  if (partida.i < partida.items.length - 1) return partida.modo === 'duelo' ? conExtras(E => E.pase(partida, () => moverse(1))) : moverse(1);
  if (partida.modo) { const p = partida; partida = null; ruta = 'fin'; yo.partidas++; return conExtras(E => E.fin(p)); }
  if (partida.estudio) { const n = partida.total, m = esMini(partida.items[0].id[0]); partida = null; ruta = 'fin'; pintar(`<div class="fin calma">${miCara()}<h1>Tema repasado</h1><p>Has contestado bien las ${n} preguntas. Vuelve cuando quieras.</p><div class="fila centro"><button class="boton" data-ir="${m ? 'estudio' : 'tema'}">Seguir estudiando</button></div></div>`); return; }
  const malas = partida.items.filter((_, i) => !partida.res[i]).map(i => leer(...i.id));
  const c = partida.res.filter(Boolean).length, total = partida.items.length, { k, nivel: n, repaso } = partida, mini = esMini(partida.items[0].id[0]);
  const nota = Math.round(c * 10 / total); // las partidas cortas de Infantil se guardan también sobre 10
  let e = 0; const m = !repaso && materia(k), yaDominada = m && dominada(yo.etapa, m);
  if (!repaso) { const a = nivelDe(k, n); yo.niveles[k + '-' + n] = { mejor: Math.max(a.mejor, nota), veces: a.veces + 1, mejoro: a.mejoro || (a.veces > 0 && nota > a.mejor) }; e = estrellasDe(nota); }
  yo.partidas++;
  const nuevos = revisarLogros(); guardar(); partida = null; ruta = 'fin'; const gana = lograda(m && !yaDominada && dominada(yo.etapa, m), m);
  const hitos = repaso ? [] : [6, 8, 10].map(x => Array.from({ length: total }, (_, i) => i + 1).find(h => Math.round(h * 10 / total) >= x)), llega = repaso ? c === total : e > 0;
  const lista = mini ? '' : aprender(malas);
  const cab = `<div class="fin">${joven() ? CARRERA.marcador(c, total, figura(yo.avatar)) : CARRERA.pintar({ total, hitos, avatar: vestido(yo.avatar, yo.ropa) })}<div class="tras"><h1>${c} de ${total}</h1>`;
  const queda = fallosDe(yo.etapa).length, falta = Math.max(0, MINIMO - c);
  let texto, botones;
  if (repaso) {
    texto = `<p>${queda ? `Te ${queda === 1 ? 'queda 1 pregunta' : `quedan ${queda} preguntas`} por repasar.` : 'Ya no te queda nada por repasar hoy.'} Lo que has fallado volverá dentro de unos días para que no se olvide.</p>`;
    botones = `${queda ? '<button class="boton" data-repaso="1">Seguir repasando</button>' : ''}<button class="boton blanco" data-ir="patio">Volver al patio</button>`;
  } else if (mini) { texto = tres(e); botones = '<button class="boton" data-nivel="0">Jugar otra vez</button><button class="boton blanco" data-ir="patio">Otro juego</button>'; }
  else {
    texto = `${tres(e)}<p>${e === 3 ? 'Tienes las 3 estrellas de este nivel.' : e ? 'Nivel superado. Con ' + (e === 1 ? '8 aciertos tienes 2 estrellas.' : '10 aciertos tienes las 3 estrellas.') : `Te ${falta === 1 ? 'ha faltado 1 acierto' : `han faltado ${falta} aciertos`} para llegar a la meta.`}</p>`;
    const hay = n < 2 && abierto(k, n + 1);
    botones = `${hay ? `<button class="boton" data-nivel="${n + 1}">Nivel ${n + 2}</button>` : ''}${malas.length ? `<button class="boton${hay ? ' blanco' : ''}" data-repaso="1">Repasar mis fallos</button>` : ''}<button class="boton blanco" data-nivel="${n}">Jugar otra vez</button><button class="boton blanco" data-ir="patio">Otra asignatura</button>`;
  }
  pintar(`${cab}${texto}<div class="fila">${conCuadro(yo.etapa) && pinceladas(yo.etapa) ? `<button class="boton pinta" data-ir="cuadro">${I_BROCHA}Pintar mi cuadro (${pinceladas(yo.etapa)})</button>` : ''}${botones}</div>${gana}${premios(nuevos)}${lista}</div></div>`);
  (joven() ? CARRERA.contar : CARRERA.correr)({ aciertos: c, total, hitos, estrellas: repaso ? (llega ? 3 : 0) : e, llega, sonar, decir: t => { if (hablaSola() && ruta === 'fin') decir(t, 'es-ES'); }, fin: () => {
    if (llega) EFECTOS.fiesta();
    if (llega || nuevos.length) sonar([[523, 0, .16], [659, .12, .16], [784, .24, .16], [1047, .36, .4]]);
  } });
};
const JUGAR = JUEGOS({ SI, NO, pintar, esc, yo, sonar, guardar, decir: (t, l) => { if (hablaSola()) decir(t, l); }, ayuda: {
  conCuadro: () => conCuadro(yo.etapa), cara: () => CARAS[yo.avatar] || CARAS.zorro, caras: CARAS, lamina: (...a) => conEstudio(E => E.jugarLamina(...a)), volver: () => volver('menu', 'Menú'),
  niveles: e => Object.entries(BANCO[bancoDe(e)] || {}).filter(([k]) => k !== 'ingles').flatMap(x => x[1]).filter(Boolean) } });
document.addEventListener('click', e => {
  if (e.target.closest('[data-despierta]')) { $('#dormir').remove(); return EFECTOS.musica(hayMusica()); }
  if (hayMusica() && !e.target.closest('.mesa')) EFECTOS.musica(true);
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.ir) { if (d.ir === 'perfil') { visto = yo.etapa; vista = 'materias'; } ir(d.ir); }
  else if (d.asig) { if (d.de) { yo.etapa = d.de; vestir(); guardar(); } conPreguntas(() => { actual = d.asig; if (sinLeer(yo.etapa)) empezar(0); else ir('asignatura'); }); }
  else if (d.nivel) conPreguntas(() => empezar(+d.nivel));
  else if (d.repaso) conPreguntas(repasar);
  else if (extras?.clic(d, b)) return;
  else if (d.cancion) { const k = joven() ? 'joven' : 'nino'; (yo.cancion ||= {})[k] = ((yo.cancion[k] || 0) + 1) % 3; yo.sonido = true; if (!yo.vol.musica) yo.vol.musica = yo.antes?.musica || 60; guardar(); volumenes(); EFECTOS.cancion(yo.cancion[k]); EFECTOS.musica(hayMusica()); verMesa(); b.outerHTML = botonCancion(); }
  else if (estudio?.clic(d, b)) return;
  else if (b.id === 'ensena') { if (leer(...partida.items[partida.i].id).t) PIEZAS.rendirse($('.tablero')); responder(-1); }
  else if (d.op) responder(+d.op);
  else if (d.juego) conPreguntas(() => { ruta = 'juegos'; callar(); JUGAR.abrir(d.juego); });
  else if (b.id === 'ver-texto') { $('.oye').classList.add('abierto'); b.remove(); }
  else if (d.previa) moverse(-1);
  else if (b.id === 'seguir') seguir();
  else if (b.id === 'voz') leerPregunta();
  else if (b.id === 'oir') { callar(); oirTexto(leer(...partida.items[partida.i].id).oye); }
  else if (b.id === 'pizarra') abrirPizarra();
  else if (d.brocha !== undefined) { brocha = d.brocha; document.querySelectorAll('[data-brocha]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
  else if (d.cuadro) { const l = cuadrosDe(yo.etapa); l.push({ a: d.cuadro, c: {} }); guardar(); PANTALLAS.cuadro(); }
  else if (d.calla) { // un toque calla solo esa cosa y otro la devuelve a como estaba
    const k = d.calla; if (!yo.sonido) { yo.sonido = true; yo.vol[k] ||= (yo.antes ||= {})[k] || 60; } else if (yo.vol[k]) { (yo.antes ||= {})[k] = yo.vol[k]; yo.vol[k] = 0; } else yo.vol[k] = yo.antes?.[k] || 60;
    guardar(); volumenes(); verMesa(); EFECTOS.musica(hayMusica()); if (k === 'voz') yo.vol.voz ? probarVoz() : callar(); else sonar([[523, 0, .14]]); }
  else if (b.id === 'sonido') { const callada = yo.sonido && hayMusica() && !EFECTOS.sonando; if (!callada) yo.sonido = !yo.sonido; guardar(); if (!yo.sonido) callar(); EFECTOS.musica(hayMusica()); verMesa(); sonar([[523, 0, .14]]); }
  else if (d.voz) { yo.voz = d.voz; if (!yo.vol.voz) yo.vol.voz = 100; yo.sonido = true; guardar(); verMesa(); EFECTOS.musica(hayMusica()); probarVoz(); }
  else if (d.idioma) hablarEn(d.idioma);
  else if (b.id === 'instalar') instalar();
  else if (d.etapa) { yo.etapa = d.etapa; vestir(); guardar(); ir(trasCurso); }
  else if (d.vista) { vista = d.vista; const y = scrollY; PANTALLAS.perfil(); scrollTo(0, y); $(`[data-vista=${vista}]`).focus({ preventScroll: true }); }
  else if (d.ver) { visto = d.ver; vista = 'materias'; PANTALLAS.perfil(); $('.vista').scrollIntoView({ block: 'nearest' }); }
  else if (d.estilo) { yo.estilo = d.estilo; guardar(); vestir(); if (ruta === 'entrada') { const n = $('#apodo').value, a = $('#edad').value, c = $('[data-avatar][aria-pressed=true]').dataset.avatar; verPortada(c, n); document.querySelectorAll('[data-estilo]').forEach(x => x.setAttribute('aria-pressed', x === b)); } else { const y = scrollY; PANTALLAS[ruta](); scrollTo(0, y); } }
  else if (d.jugador !== undefined) { if (!d.jugador) ir('menu'); else if (d.jugador === 'nuevo' && !yo.nombre) ir('entrada'); else cambiarJugador(d.jugador); }
  else if (d.quita) { if (b.classList.contains('seguro')) { try { localStorage.setItem(OTROS, JSON.stringify(perfiles().filter(p => p.id !== d.quita))); } catch {} PANTALLAS.jugadores(); } else { b.classList.add('seguro'); b.textContent = '¿Borrar su progreso?'; } }
  else if (d.avatar) { document.querySelectorAll('[data-avatar]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#ficha').innerHTML = figura(d.avatar); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'apodo') { const t = e.target, n = conMayuscula(t.value); if (n !== t.value) { const p = t.selectionStart; t.value = n; t.setSelectionRange(p, p); } return $('#tiza').outerHTML = TIZA(esc(n.trim()), [...n.trim()].length); }
  if (e.target.id === 'edad') { const v = +e.target.value; if (v < 3 || v > 99) return; const era = joven(); delete yo.estilo; yo.edad = v; if (joven() !== era) { vestir(); verPortada($('[data-avatar][aria-pressed=true]').dataset.avatar, $('#apodo').value); document.querySelectorAll('[data-estilo]').forEach(x => x.setAttribute('aria-pressed', (x.dataset.estilo === 'joven') === joven())); } return; }
  const k = e.target.dataset?.vol; if (!k) return;
  yo.vol[k] = +e.target.value; yo.sonido = true; verMesa();
  volumenes(); EFECTOS.musica(hayMusica());
});
const verPortada = (a, n) => { $('.portada').outerHTML = portada(a, conMayuscula(n.trim())); };
const ponerIdioma = async k => { if (k !== 'es') await bajar('datos/' + k); IDIOMA.poner(k); };
const hablarEn = async k => {
  const n = $('#apodo')?.value; try { await ponerIdioma(k); } catch { return esperar(ponerIdioma(k), () => hablarEn(k)); }
  yo.idioma = k; guardar(); $('#cabecera').innerHTML = ''; ir(ruta === 'entrada' ? 'entrada' : 'menu'); if (n) $('#apodo').value = n;
};
const probarVoz = () => { callar(); if (hayVoz && yo.vol.voz) decir(LECTURA.SALUDO, 'es-ES'); };
document.addEventListener('change', e => { const k = e.target.dataset?.vol; if (!k) return; guardar(); if (k === 'efectos') sonar([[523, 0, .14], [784, .1, .24]]); if (k === 'voz') probarVoz(); });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id !== 'alta') return; yo.avatar = $('.avatares [aria-pressed=true]').dataset.avatar; yo.nombre = conMayuscula($('#apodo').value.trim()) || NOMBRES_CARA[yo.avatar]; { const v = Math.round(+$('#edad').value); if (v >= 3 && v <= 99) yo.edad = v; else delete yo.edad; } vestir(); guardar(); ir(yo.etapa ? 'menu' : 'cursos'); });
addEventListener('keydown', e => { if (ruta === 'jugar' && /^[1-4]$/.test(e.key) && !e.repeat) document.querySelectorAll('.op')[e.key - 1]?.click(); });
const arrancar = async d => {
  if (d?.partida) $('#intro')?.remove(); else presentar();
  if (yo.idioma !== 'es') try { await ponerIdioma(yo.idioma); } catch {}
  if (d?.partida) try { await conLaminas(); } catch { d = null; }
  if (yo.nombre && d?.partida && yo.etapa) try { await cargar(yo.etapa); if (d.partida.items.some(i => conMapa(i.id))) await bajar('mapas'); } catch { d = null; }
  if (yo.nombre && d?.partida?.items?.every(i => leer(...i.id))) { partida = d.partida; actual = d.actual || actual; ruta = 'jugar'; pregunta(); } else { ruta = yo.nombre ? 'menu' : 'entrada'; ir(ruta); }
  requestAnimationFrame(() => setTimeout(() => conLaminas().then(() => yo.etapa && cargar(yo.etapa)).catch(() => {}), 60));
};
let hayVersion = false;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); aviso = e; if (ruta === 'app' || ruta === 'menu') PANTALLAS[ruta](); });
addEventListener('appinstalled', () => { aviso = null; bajarTodo(); if (ruta === 'app') ir('menu'); });
const ATLAS_TODOS = 'fondo-espana fondo-europa fondo-mundo fronteras-mundo mundo comunidades provincias capitales rios-espana relieve-espana lagos-espana costas-espana europa capitales-europa rios-europa relieve-europa continentes rios-mundo lagos-mundo relieve-mundo mares norteamerica centroamerica sudamerica africa asia oceania cuerpo-partes cuerpo-huesos cuerpo-organos'.split(' ');
const bajarTodo = async () => { try { await navigator.serviceWorker.ready; for (const f of ['datos/ca', 'datos/eu', 'datos/gl', ...new Set(Object.keys(CURSOS).map(c => 'datos/' + bancoDe(c).slice(1))), 'mapas', 'estudio', 'extras', 'problemas', 'datos/mentales', ...ATLAS_TODOS.map(m => 'atlas/' + m)]) await fetch(f + '.js'); } catch {} };
if (!esTienda && esApp() && 'serviceWorker' in navigator) addEventListener('load', () => setTimeout(bajarTodo, 3000));
if (!esTienda && 'serviceWorker' in navigator && self === top && /^https?:$/.test(location.protocol)) {
  const habia = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!habia) return; if (ruta === 'menu') location.reload(); else hayVersion = true; });
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
const presentar = () => {
  const cortina = $('#intro'); if (!cortina) return;
  const quitar = () => { try { sessionStorage.recreoIntro = 1; } catch {} cortina.classList.add('fuera'); pantalla.inert = $('#cabecera').inert = false; setTimeout(() => cortina.remove(), 450); };
  pantalla.inert = $('#cabecera').inert = true;
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, LOGO = quieto ? 1600 : 4300, CARGA = quieto ? 900 : 2600, FRASES = joven() ? ['Encendiendo las luces…', 'Preparando las preguntas…', 'Casi está…', '¡Todo listo!'] : ['Pintando la rayuela…', 'Sacando punta a los lápices…', 'Abriendo la puerta del cole…', '¡Todo listo!'];
  const pasos = [conLaminas(), document.fonts?.ready, document.fonts?.load?.('700 20px Nunito'), yo.etapa && conLaminas().then(() => cargar(yo.etapa)), new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r))];
  let listos = 0, inicio = performance.now(), logo = true, prisa = false; pasos.forEach(p => Promise.resolve(p).catch(() => {}).then(() => listos++));
  cortina.querySelector('.via svg').innerHTML = figura(yo.avatar); if (hayMusica()) EFECTOS.musica(true);
  cortina.addEventListener('pointerdown', () => { if (logo) inicio = -1e9; else prisa = true; });
  const entrar = () => { if (!hayMusica() || !EFECTOS.audio || EFECTOS.audio.state === 'running') return quitar(); cortina.classList.add('lista'); const b = cortina.querySelector('.empezar'); b.hidden = false; b.focus(); cortina.addEventListener('click', () => { EFECTOS.musica(true); quitar(); }, { once: true }); };
  const paso = () => {
    const t = performance.now() - inicio;
    if (logo) { if (t >= LOGO) { logo = false; inicio = performance.now(); cortina.classList.add('carga'); } return requestAnimationFrame(paso); }
    const tarde = t > 9000, v = Math.min(prisa ? 1 : t / CARGA, tarde ? 1 : .15 + .85 * listos / pasos.length, 1), n = Math.round(v * 100);
    cortina.style.setProperty('--c', v); cortina.setAttribute('aria-valuenow', n);
    const f = FRASES[Math.min(3, Math.floor(v * 3.01))], e = cortina.querySelector('.frase'); if (e.dataset.f !== f) e.textContent = e.dataset.f = f;
    if (v >= 1) return setTimeout(entrar, 350);
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
};
if (!$('#intro') && hayMusica()) EFECTOS.musica(true);
for (const t of ['pointerup', 'keydown']) addEventListener(t, function f(e) { if (e.target.closest?.('.mesa')) return; if (hayMusica()) EFECTOS.musica(true); removeEventListener(t, f, true); }, true);
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ partida, actual }));
hot?.ready ? hot.ready(arrancar) : arrancar(hot?.data);
}
