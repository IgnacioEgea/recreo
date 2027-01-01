// Lista de frases que lee el juego, para grabarlas. Uso: node herramientas/frases.js infantil infantil5 p1 …  → una línea JSON [clave, idioma, texto, ¿con inglés dentro?] por frase
const fs = require('fs'), vm = require('vm'), { raiz, BANCO, cursoDe, nombrar } = require('./leer-bancos.js');
const c = vm.createContext({ TextEncoder }); const cargar = f => vm.runInContext(fs.readFileSync(raiz + f, 'utf8'), c);
cargar('lectura.js'); const LECTURA = vm.runInContext('LECTURA', c);
const carrera = fs.readFileSync(raiz + 'carrera.js', 'utf8');
const cursos = process.argv.slice(2), salen = new Map(), poner = ([t, l], mezcla) => t && salen.set(LECTURA.clave(t, l), mezcla === true && l === 'es-ES' ? [l, t, 1] : [l, t]);
const finales = [...carrera.slice(0, carrera.indexOf('const pintar')).matchAll(/'(¡[^']{16,})'/g)].map(m => m[1]);
[LECTURA.SALUDO, LECTURA.BIEN, LECTURA.casi(''), ...finales].forEach(t => poner([t, 'es-ES']));
for (const e in BANCO) for (const a in BANCO[e]) BANCO[e][a].forEach((n, i) => n.q.forEach((b, j) => {
  if (!cursos.includes(e === 'primaria' ? cursoDe(['p-' + a, i, j]) : e.replace(/^x/, ''))) return;
  const q = { p: b[0], o: b[1], x: b[2], bien: 0, ...b[3] }, mini = e.startsWith('infantil'), si = { mini, ingles: a === 'ingles', orden: q.o ? q.o.map((_, k) => k) : [] };
  [...LECTURA.antes(q, si), ...LECTURA.despues(q, { mini, acierto: true })].forEach(f => poner(f, si.ingles)); // en Inglés, lo que va entre «» se pronuncia en inglés
  if (mini && q.imgs) q.imgs.slice(1).forEach(k => poner([LECTURA.casi(nombrar(k)), 'es-ES']));
}));
console.log([...salen].map(([k, v]) => JSON.stringify([k, ...v])).join('\n'));
