// Escribe voces/lista.json con las frases que hay grabadas. Uso: node herramientas/voces/lista.js
const fs = require('fs'), dir = require('path').join(__dirname, '../../voces/'), VOCES = { mujer: 'dora', hombre: 'alex' }, j = {};
for (const q in VOCES) if (fs.existsSync(dir + VOCES[q])) j[q] = { carpeta: VOCES[q], frases: fs.readdirSync(dir + VOCES[q]).filter(f => /^\w{7}\.mp3$/.test(f)).map(f => f.slice(0, 7)).sort().join('') };
fs.writeFileSync(dir + 'lista.json', JSON.stringify(j)); for (const q in j) console.log(q, j[q].frases.length / 7);
