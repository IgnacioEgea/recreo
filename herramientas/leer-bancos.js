// Carga los dibujos, el reparto por cursos y todos los bancos de preguntas. Lo usan validar.js y empaquetar.js.
const vm = require('vm'), fs = require('fs'), raiz = require('path').join(__dirname, '..') + '/', c = vm.createContext({});
const ejecutar = f => vm.runInContext(fs.readFileSync(raiz + f + '.js', 'utf8'), c, { filename: f });
['mapas', 'dibujos', 'dibujos2', 'dibujos3', 'dibujos4', 'dibujos5', 'dibujos6', 'dibujos7', 'reparto', 'bancos'].forEach(ejecutar);
vm.runInContext('const ampliar = (etapa, mas) => { for (const a in mas) mas[a].forEach((q, i) => BANCO[etapa][a][i].q.push(...q)); };', c);
// El orden importa: primero el archivo que crea la etapa y luego los que la amplían.
['primaria', 'eso', 'infantil', 'primaria2', 'eso2', 'primaria3', 'mas-infantil', '5anos', 'mas-primaria', 'mas-eso', '2eso'].forEach(f => ejecutar('bancos/banco-' + f));
ejecutar('nombres');
const { BANCO, REPARTO, verDibujo, cursoDe, nombrar } = vm.runInContext('({ BANCO, REPARTO, verDibujo, cursoDe, nombrar })', c);
// La segunda explicación (q[3].m): por qué fallan las otras respuestas o cómo recordarlo. Está en explica/<etapa>-<materia>-<nivel>.txt, una línea «número|texto» por pregunta.
const avisos = [], es = {}, en = {};
fs.readFileSync(raiz + 'explica/_dicc.txt', 'utf8').split(/[;\n]/).filter(Boolean).forEach(p => { const [i, e] = p.split('|'); es[i.toLowerCase()] = e; en[e] ??= i; });
const mayus = s => s[0].toUpperCase() + s.slice(1), lista = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + (/^[ií]/.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1);
// En las preguntas de vocabulario de inglés se escribe sola, con lo que significan las otras opciones.
const vocabulario = q => {
  const otras = q[1] ? q[1].slice(1).map(o => { const p = o.toLowerCase().replace(/^(an?|the|it's|la|el|los|las) /, ''); return es[p] ? [p, es[p]] : en[p] ? [en[p], p] : 0; }) : (q[3]?.imgs || []).slice(1).map(k => { const n = nombrar(k).replace(/^\S+ /, ''); return en[n] && [en[n], n]; });
  const bien = otras.filter(Boolean); if (bien.length < otras.length && bien.length < 2) return '';
  return bien.length ? mayus(lista(bien.map(([i, e], n) => `${e}${n ? '' : ' es'} «${i}»`))) + '.' : '';
};
for (const e in BANCO) if (!e.startsWith('infantil')) for (const a in BANCO[e]) BANCO[e][a].forEach((n, i) => {
  const f = `explica/${e}-${a}-${i}.txt`, t = {};
  if (fs.existsSync(raiz + f)) fs.readFileSync(raiz + f, 'utf8').split('\n').filter(Boolean).forEach(l => { const c = l.indexOf('|'), j = +l.slice(0, c); if (!(j < n.q.length) || t[j] || c < 1) avisos.push(`${f}: línea mala «${l}»`); t[j] = l.slice(c + 1).trim(); });
  n.q.forEach((q, j) => { const m = t[j] || (a === 'ingles' ? vocabulario(q) : ''); if (m) q[3] = { ...q[3], m }; else avisos.push(`${f}: falta la ${j} (${q[0]} ${q[1] || ''})`); });
});
module.exports = { raiz, BANCO, REPARTO, verDibujo, cursoDe, nombrar, avisos };
