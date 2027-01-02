// Prepara lo que descarga el navegador: un archivo de preguntas por curso (datos/*.js) y la lista de archivos del modo sin conexión (sw.js).
// Uso: node herramientas/empaquetar.js   (siempre antes de publicar, también si solo cambia el código o el estilo)
const fs = require('fs'), { raiz, BANCO, cursoDe } = require('./leer-bancos.js');
const cursos = {}, nuevos = Object.keys(BANCO).filter(e => e[0] === 'x');
for (const e in BANCO) if (!nuevos.includes(e)) for (const a in BANCO[e]) BANCO[e][a].forEach((n, i) => n.q.forEach((q, j) => {
  const c = e === 'primaria' ? cursoDe(['p-' + a, i, j]) : e, nivel = (((cursos[c] ||= { e, m: {} }).m[a] ||= {})[i] ||= { nombre: n.nombre, q: {} });
  nivel.q[j] = q;
}));
fs.mkdirSync(raiz + 'datos', { recursive: true });
const textos = {};
for (const c in cursos) {
  const { e, m } = cursos[c], completo = e !== 'primaria';
  for (const a in m) for (const i in m[a]) if (completo) m[a][i].q = Object.values(m[a][i].q); else delete m[a][i].nombre;
  textos[c] = `llenar('${e}', ${JSON.stringify(m)});\n`;
}
for (const b of nuevos) textos[b.slice(1)] = (textos[b.slice(1)] || '') + `llenar('${b}', ${JSON.stringify(BANCO[b])});\n`;
for (const c in textos) fs.writeFileSync(`${raiz}datos/${c}.js`, '// Generado con herramientas/empaquetar.js\n' + textos[c]);
// El código va en dos archivos: recreo.js (lo que hace falta para ver el menú) y laminas.js (los dibujos de las preguntas, que se descargan justo después).
const unir = (f, l) => fs.writeFileSync(raiz + f, '// Generado con herramientas/empaquetar.js. No lo edites: cambia los archivos originales.\n' + l.map(x => fs.readFileSync(`${raiz}${x}.js`, 'utf8').replace(/^\s*\/\/.*\n/gm, '')).join('\n'));
unir('recreo.js', ['idioma', 'dibujos', 'iconos', 'patio', 'nombres', 'materias', 'reparto', 'bancos', 'diario', 'ropa', 'lectura', 'efectos', 'voz', 'carrera', 'cuadro', 'cuentas', 'piezas', 'juegos', 'juego']);
unir('laminas.js', ['dibujos2', 'dibujos3', 'dibujos4', 'dibujos5', 'dibujos6', 'dibujos7', 'escenas']);
const BASE = ['index.html', 'privacidad.html', 'style.css', ...fs.readFileSync(raiz + 'index.html', 'utf8').match(/[\w-]+\.js(?=")/g), 'laminas.js', 'fuentes/baloo-2.woff2', 'fuentes/nunito.woff2', 'fuentes/lexend.woff2', 'icono.svg', 'icono-192.png', 'recreo.webmanifest', 'voces/lista.json'];
// Mapas mentales: [curso, materia, título, [[rama, [ideas]]…]]
const M = []; fs.readFileSync(raiz + 'preguntas/mentales.txt', 'utf8').split('\n').forEach(l => { if (!l.trim() || l[0] === '#') return; if (l[0] === '@') { const [, c, a, t] = l.match(/^@ (\w+)\/(\w+) (.+)$/); M.push([c, a, t, []]); } else { const i = l.indexOf(': '); M.at(-1)[3].push([l.slice(0, i), l.slice(i + 2).split('; ')]); } });
// Cada rama lleva su dibujo (preguntas/iconos-mentales.txt, una línea por mapa).
const DR = fs.readFileSync(raiz + 'preguntas/iconos-mentales.txt', 'utf8').split('\n').filter(l => l.trim() && l[0] !== '#').map(l => l.trim().split(/ +/)); if (DR.length !== M.length) throw Error('iconos-mentales.txt: faltan o sobran líneas'); M.forEach((m, i) => { if (m[3].length !== DR[i].length) throw Error('iconos-mentales.txt: ' + m[2]); m[3].forEach((r, k) => r.push(DR[i][k])); });
fs.writeFileSync(raiz + 'datos/mentales.js', '// Generado con herramientas/empaquetar.js\nconst MENTALES = ' + JSON.stringify(M) + ';\n');
// Traducciones: castellano | català | euskara | galego
const LENGUAS = ['ca', 'eu', 'gl'], T = LENGUAS.map(() => ({}));
for (const f of fs.readdirSync(raiz + 'idiomas').filter(f => f.endsWith('.txt')).sort()) fs.readFileSync(raiz + 'idiomas/' + f, 'utf8').split('\n').forEach((l, n) => { if (!l.trim() || l.startsWith('//')) return; const [es, ...x] = l.split(' | '); if (x.length !== 3 || x.some(y => !y.trim())) throw Error(`idiomas/${f}:${n + 1}: ${l}`); x.forEach((y, i) => { T[i][es] = y.trim(); }); });
LENGUAS.forEach((k, i) => fs.writeFileSync(`${raiz}datos/${k}.js`, `// Generado con herramientas/empaquetar.js\nIDIOMA.llenar('${k}', ${JSON.stringify(T[i])});\n`));
const DATOS = [...LENGUAS.map(k => `datos/${k}.js`), ...Object.keys(textos).map(c => `datos/${c}.js`), 'datos/mentales.js', 'estudio.js', 'extras.js', 'problemas.js', 'mapas.js', ...fs.readdirSync(raiz + 'atlas').sort().map(f => 'atlas/' + f)];
const h = require('crypto').createHash('sha256'); for (const f of [...BASE, ...DATOS]) h.update(f).update(fs.readFileSync(raiz + f));
fs.writeFileSync(raiz + 'sw.js', fs.readFileSync(raiz + 'herramientas/sw-modelo.js', 'utf8').replace('VERSION', h.digest('hex').slice(0, 12)).replace('/*BASE*/', JSON.stringify(BASE.map(f => f === 'index.html' ? './' : f))));
const cuenta = {}; for (const e in BANCO) for (const a in BANCO[e]) BANCO[e][a].forEach((n, i) => n.q.forEach((_, j) => { const c = e[0] === 'x' ? e.slice(1) : e === 'primaria' ? cursoDe(['p-' + a, i, j]) : e; cuenta[c] = (cuenta[c] || 0) + 1; }));
console.log(Object.entries(cuenta).map(x => x.join(': ')).join('\n') + '\nTotal: ' + Object.values(cuenta).reduce((a, b) => a + b));
