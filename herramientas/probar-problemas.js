// Crea cada problema 400 veces y avisa si alguno falla demasiado o sale mal escrito. Uso: node herramientas/probar-problemas.js [id]
const vm = require('vm'), fs = require('fs'), L = vm.runInNewContext(fs.readFileSync(require('path').join(__dirname, '../problemas.js'), 'utf8') + ';({PROBLEMA,PROBLEMAS})');
for (const p of L.PROBLEMAS) { let no = 0, g; const mal = new Set(); for (let i = 0; i < 400; i++) { const x = L.PROBLEMA.crear(p); if (!x) { no++; continue; } g = x; const t = JSON.stringify(x); if (/NaN|undefined|null|\+ −|− −|\d\.\d{1,2}\b(?!\d)/.test(t)) mal.add(t.match(/.{30}(NaN|undefined|null|\+ −|− −|\d\.\d{1,2}\b(?!\d)).{0,20}/)?.[0]); }
  if (no > 320 || mal.size) console.log('AVISO', p.id, no, [...mal].slice(0, 3)); if (process.argv[2] === p.id || process.argv[2] === 'todos') console.log(p.id, no, '\n ' + g.e + '\n' + g.pasos.map(s => `  ${s.p} → ${s.o.join(' | ')} // ${s.x}`).join('\n') + '\n  = ' + g.fin); }
console.log(L.PROBLEMAS.length, 'problemas');
