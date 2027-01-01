// Comprueba todas las preguntas: cantidades, repetidas, opciones, explicación y dibujos. Uso: node herramientas/validar.js
const { BANCO, REPARTO, verDibujo, nombrar, avisos } = require('./leer-bancos.js'), R = avisos.map(a => 'SEGUNDA EXPLICACIÓN ' + a), N = {}, P = [];
const pal = s => new Set(s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ ]/g, ' ').split(/\s+/).filter(w => w.length > 3 || /\d/.test(w)));
let larga = 0, tot = 0;
for (const e in BANCO) for (const a in BANCO[e]) { const vis = new Map(), prev = [];
  BANCO[e][a].forEach((n, i) => { N[`${e} ${i}`] = (N[`${e} ${i}`] || 0) + n.q.length; (N[e + ' por asignatura'] ||= {})[`${a} ${i}`] = n.q.length;
    n.q.forEach((q, j) => { const x = q[3] || {}, w = `${e}/${a}/${i}/${j} ${q[0]}`, ops = q[1] || x.imgs, buena = ops && ops[0], k = q[0] + (/bien escrita|debe llevar tilde|forma correcta|número es mayor|números es el m/.test(q[0]) ? buena : '') + (x.img || '') + (x.g ? JSON.stringify(x.g) : '') + (x.t ? JSON.stringify(x.pz || x.pr || x.cl || x.r || '') : '') + (x.lee || x.oye || '');
      if (vis.has(k)) R.push(`REPETIDA ${w}  =  ${vis.get(k)}`); vis.set(k, w);
      for (const d of x.imgs || []) if (!d.startsWith('cinta') && !/^\S+ \S/.test(nombrar(d))) R.push(`NOMBRE ${d} ${w}`);
      if (!q[2]) R.push('SIN EXPLICACIÓN ' + w);
      if (x.t) { const t = x.t === 'orden' ? x.pz?.length > 1 : x.t === 'clases' ? x.cl?.length > 1 : x.t === 'pares' ? x.pr?.length > 2 : x.t === 'cuenta' ? x.b > 0 && x.a >= x.b * (x.op === ':' || x.op === '−') : x.r?.length; if (!t) R.push('PIEZAS ' + w); }
      if (!x.t) if (!ops || new Set(ops).size !== (e.startsWith('infantil') ? 3 : 4) || ops.length !== new Set(ops).size) R.push('OPCIONES ' + w);
      if (q[1]) { tot++; if (ops[0].length > Math.max(...ops.slice(1).map(s => s.length))) larga++; }
      for (const d of [x.img, ...(x.imgs || [])]) if (d) { let s = ''; try { s = verDibujo(d); } catch { } if (!s || /undefined|NaN/.test(s)) R.push(`DIBUJO ${d} ${w}`); }
      const t = pal(q[0]); for (const [t2, b2, w2, im] of prev) { const c = [...t].filter(z => t2.has(z)).length, s = c / Math.max(1, Math.min(t.size, t2.size)); if (String(b2) === String(buena) && s >= .6 && t.size > 1 && im === x.img) P.push(`${w}  ~  ${w2}  [${buena}]`); }
      prev.push([t, buena, w, x.img]); }); }); }
for (const a in REPARTO) REPARTO[a].forEach((s, n) => { const t = BANCO.primaria[a][n].q.length; for (const i of s) if (!(i < t)) R.push(`REPARTO ${a} ${n}: no existe la ${i}`); if (s.size < 30 || t - s.size < 30) R.push(`REPARTO ${a} ${n}: un curso tiene menos de 30 preguntas`); });
console.log(R.join('\n') || 'Sin fallos'); console.log(JSON.stringify(N, null, 1)); console.log(`La correcta es la más larga en ${larga} de ${tot}`);
if (process.argv.includes('--parecidas')) console.log(P.length + ' parecidas\n' + P.join('\n'));
process.exitCode = R.length ? 1 : 0;
