// Convierte preguntas/*.txt y las plantillas de esta carpeta en los archivos banco-mas-*.js, banco-5anos.js y banco-2eso.js.
// Uso: node herramientas/montar.js && node herramientas/empaquetar.js   (desde la raíz del repositorio)
// Importante: las preguntas nuevas van siempre al final de cada lista, porque el progreso guardado usa la posición.
const fs = require('fs'), path = require('path'), raiz = path.join(__dirname, '..');
const NIVELES = {
  lengua: ['Gramática y sintaxis', 'Ortografía y léxico', 'Textos y literatura'], ingles: ['Present and past', 'Future, modals and conditionals', 'Vocabulary and reading'],
  mates: ['Enteros, fracciones y potencias', 'Álgebra y proporcionalidad', 'Geometría, funciones y estadística'], naturales: ['La materia', 'Fuerzas y movimiento', 'Energía y cambios'],
  geografia: ['La población', 'Ciudades y mundo rural', 'Territorio y retos del mundo'], historia: ['La Alta Edad Media y al-Ándalus', 'Reinos, ciudades y catedrales', 'De los Reyes Católicos al Barroco'] };
// Etapas que se crean enteras aquí; las demás solo se amplían.
const ENTERAS = { infantil5: 1, eso2: 1 };
const B = {}, meter = (e, a, n, q) => (((B[e] ||= {})[a] ||= [])[n] ||= []).push(q);
const mal = (f, i, t) => { throw Error(`${f}:${i + 1} ${t}`); };
for (const f of ['infantil', 'infantil5', 'primaria-0', 'primaria-1', 'primaria-2', 'primaria-3', 'primaria-ingles', 'eso1', 'eso2-letras', 'eso2-ciencias', 'eso2-ingles']) {
  let sitio = null;
  fs.readFileSync(`${raiz}/preguntas/${f}.txt`, 'utf8').split('\n').forEach((l, i) => {
    if (l.startsWith('## ')) { const [e, a, n] = l.slice(3).trim().split(/\s+/); return sitio = f.startsWith('infantil') ? [f, e, 0] : [e, a, +n]; }
    if (!l.trim() || l.startsWith('#')) return;
    const c = l.split('|').map(s => s.trim());
    if (f.startsWith('infantil')) {
      const [p, imgs, x, img] = c, ing = sitio[1] === 'ingles'; if (c.length < 3) mal(f, i, 'faltan columnas');
      return meter(...sitio, [ing ? `Toca «${p}»` : p, 0, x, { imgs: imgs.split(' '), ...(img && { img }), ...(ing && { en: p }) }]);
    }
    if (c.length < 6 || c.length > 7) mal(f, i, `${c.length} columnas: ${l}`);
    const [p, ...r] = c, ops = r.slice(0, 4), x = r[4], img = r[5], dib = ops.every(s => s[0] === '@'), mas = {};
    if (dib) mas.imgs = ops.map(s => s.slice(1)); if (img) mas.img = img; if (/^(What|Where|How) [^«»_]*\?$/.test(p)) mas.en = p;
    meter(...sitio, [p, dib ? 0 : ops, x, ...(Object.keys(mas).length ? [mas] : [])]);
  });
}
for (const [k, l] of Object.entries(require('./mates.js'))) { const [e, n] = k.split('/'); l.forEach(q => meter(e, 'mates', +n, q)); }
require('./ingles6.js').forEach(q => meter('primaria', 'ingles', 0, q));
require('./contar.js').forEach(q => meter('infantil', 'contar', 0, q));
require('./contar5.js').forEach(q => meter('infantil5', 'contar', 0, q));
const linea = q => '  ' + JSON.stringify(q).replace(/"((?:[^"\\]|\\.)*)"(:)?/g, (m, s, d) => d ? s + ':' : `'${JSON.parse(`"${s}"`).replace(/'/g, "\\'")}'`).replace(/,(?=['\[{])|(?<='),(?=0)/g, ', ');
const AVISO = '// Archivo generado con herramientas/montar.js a partir de preguntas/ y de las plantillas. No editar a mano.\n';
for (const [e, f] of [['infantil', 'banco-mas-infantil'], ['infantil5', 'banco-5anos'], ['primaria', 'banco-mas-primaria'], ['eso', 'banco-mas-eso'], ['eso2', 'banco-2eso']]) {
  const as = Object.entries(B[e]).map(([a, ns]) => `${a}: [${Array.from(ns, (q = [], n) => ENTERAS[e] ? `{ nombre: '${e === 'eso2' ? NIVELES[a][n] : '5 años'}', q: [\n${q.map(linea).join(',\n')}\n]}` : `[\n${q.map(linea).join(',\n')}\n]`).join(', ')}]`).join(',\n');
  fs.writeFileSync(`${raiz}/bancos/${f}.js`, AVISO + (ENTERAS[e] ? `BANCO.${e} = {\n${as}\n};\n` : `ampliar('${e}', {\n${as}\n});\n`));
}
