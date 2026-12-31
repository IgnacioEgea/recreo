// Carga los dibujos, el reparto por cursos y todos los bancos de preguntas. Lo usan validar.js y empaquetar.js.
const vm = require('vm'), fs = require('fs'), raiz = require('path').join(__dirname, '..') + '/', c = vm.createContext({});
const ejecutar = f => vm.runInContext(fs.readFileSync(raiz + f + '.js', 'utf8'), c, { filename: f });
['mapas', 'dibujos', 'dibujos2', 'dibujos3', 'dibujos4', 'dibujos5', 'dibujos6', 'dibujos7', 'reparto', 'bancos'].forEach(ejecutar);
vm.runInContext('const ampliar = (etapa, mas) => { for (const a in mas) mas[a].forEach((q, i) => BANCO[etapa][a][i].q.push(...q)); };', c);
// El orden importa: primero el archivo que crea la etapa y luego los que la amplían.
['primaria', 'eso', 'infantil', 'primaria2', 'eso2', 'primaria3', 'mas-infantil', '5anos', 'mas-primaria', 'mas-eso', '2eso'].forEach(f => ejecutar('bancos/banco-' + f));
module.exports = { raiz, ...vm.runInContext('({ BANCO, REPARTO, verDibujo, cursoDe })', c) };
