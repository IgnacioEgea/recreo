// Carga los dibujos, el reparto por cursos y todos los bancos de preguntas. Lo usan validar.js y empaquetar.js.
const vm = require('vm'), fs = require('fs'), raiz = require('path').join(__dirname, '..') + '/', c = vm.createContext({});
const ejecutar = f => vm.runInContext(fs.readFileSync(raiz + f + '.js', 'utf8'), c, { filename: f });
['mapas', 'dibujos', 'dibujos2', 'dibujos3', 'dibujos4', 'dibujos5', 'dibujos6', 'dibujos7', 'materias', 'reparto', 'bancos'].forEach(ejecutar);
vm.runInContext('const ampliar = (etapa, mas) => { for (const a in mas) mas[a].forEach((q, i) => BANCO[etapa][a][i].q.push(...q)); };', c);
// El orden importa: primero el archivo que crea la etapa y luego los que la amplían.
['primaria', 'eso', 'infantil', 'primaria2', 'eso2', 'primaria3', 'mas-infantil', '5anos', 'mas-primaria', 'mas-eso', '2eso', 'mas-infantil2'].forEach(f => ejecutar('bancos/banco-' + f));
ejecutar('nombres');
const { PLAN, CURSOS, SEPARADAS, bancoDe, BANCO, REPARTO, verDibujo, cursoDe, nombrar } = vm.runInContext('({ PLAN, CURSOS, SEPARADAS, bancoDe, BANCO, REPARTO, verDibujo, cursoDe, nombrar })', c);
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
// Bancos nuevos (preguntas/cursos/): uno por curso.
const nuevos = require('./cursos.js')(); for (const b in nuevos.B) BANCO[b] = nuevos.B[b]; avisos.push(...nuevos.mal);
// «tarde»: la imagen daría la respuesta, así que se enseña después de contestar. En los mapas, antes se ve el mapa sin pintar.
const llano = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const MIRA = /pintad|naranja|señala|flecha|dibujo|imagen|gráfic|\best[eao]s?\b|qué hora|qué tiempo hace|cómo se escribe|qué palabra está bien escrita|se completa la palabra|hay aquí|cuánt[oa]s (hay|ves)|en qué habitación/i;
for (const e in BANCO) for (const a in BANCO[e]) if (a !== 'mates' && !(a === 'ingles' && !e.startsWith('x'))) for (const n of BANCO[e][a]) for (const q of n.q) {
  const g = q[3]?.img; if (!g || !q[1]) continue;
  const nom = llano(nombrar(g)).replace(/^\S+ /, '');
  if (/^(ccaa|rio|mundo|eu):/.test(g) ? !/pintad|señala|río es este/i.test(q[0]) : !MIRA.test(q[0]) && nom.length > 2 && llano(q[1][0]).includes(nom.slice(0, Math.max(4, nom.length - 2)))) q[3].tarde = 1;
}
module.exports = { PLAN, CURSOS, SEPARADAS, bancoDe, raiz, BANCO, REPARTO, verDibujo, cursoDe, nombrar, avisos };
