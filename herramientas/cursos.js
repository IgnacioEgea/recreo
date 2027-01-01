// Lee preguntas/cursos/*.txt: los bancos nuevos, uno por curso (eso3.txt, bach1.txt, enb1.txt…). Cada archivo usa estas líneas:
//   ## materia nivel Nombre del nivel
//   pregunta | correcta | otra | otra | otra | explicación | segunda explicación      (opcional al final: | img=dibujo)
//   = término | definición                                     → pregunta de definición y palabra para los juegos
//   - término | definición                                     → solo para los juegos, si ya hay una pregunta igual
//   % nombre de lo que calcula | fórmula con espacios | qué es cada letra   → reconocer la fórmula y montarla con piezas
//   > instrucción | pieza | pieza | pieza… | x: explicación     → ordenar
//   & instrucción | Grupo: a, b, c | Grupo: d, e | x: explicación   → clasificar
//   ~ instrucción | a = b | c = d | … | x: explicación           → unir parejas
//   * ¿Quién escribió «{}»? | La colmena = Cela | Nada = Laforet | … | x: «{}» es de [].   → una tabla: sale una pregunta por pareja, con las otras parejas como opciones ({} es la izquierda y [] la derecha)
//   @ 936 : 4                                                  → cuenta a mano, con + − × o :
//   $ texto                  → las preguntas siguientes van con esta lectura (inglés)
//   ! texto                  → las preguntas siguientes van con esta grabación: la voz lo lee y el texto no se ve hasta responder
//   ? pregunta | respuesta / otra válida | explicación           → escribir
// Como el progreso guarda la posición, lo nuevo va siempre al final de su nivel y no se borra ni se cambia de orden nada.
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../preguntas/cursos/');
const mate = s => /^[b-df-nq-xzωφλ](?![a-záéíóúüñ’'-])|^[aeoy]([⁰-₉²³¹/(]| [=+·:])/.test(s), mayus = s => mate(s) ? s : s[0].toUpperCase() + s.slice(1), punto = s => { s = /^[a-záéíóúñ]{2}|^[aeoyí] |^(a|y|e|o) /.test(s) ? s[0].toUpperCase() + s.slice(1) : s; return /[.!?…]$/.test(s) ? s : s + '.'; }, min = s => /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ ]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s;
module.exports = () => {
  const B = {}, mal = [];
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.txt')).sort() : []) {
    const b = 'x' + f.slice(0, -4).split('_')[0], en = b.startsWith('xen'); let n = null, mat = '', pas = null;
    fs.readFileSync(dir + f, 'utf8').split('\n').forEach((l, i) => {
      const err = t => mal.push(`${f}:${i + 1} ${t}: ${l.slice(0, 90)}`);
      if (l.startsWith('## ')) { const [, a, k, nom] = l.match(/^## (\S+) (\d)(?: (.+))?$/) || []; if (!a) return err('cabecera'); mat = a; pas = null; n = ((B[b] ||= {})[a] ||= [])[k] ||= { nombre: nom || 'Nivel ' + (+k + 1), q: [], g: [] }; return; }
      if (!l.trim() || l.startsWith('#')) return; if (!n) return err('sin cabecera');
      if (/^[$!] /.test(l)) { pas = [l[0] === '$' ? 'lee' : 'oye', l.slice(2).trim()]; return; }
      const ing = en || mat === 'ingles', tipo = /^[-=%>&~?@*] /.test(l) ? l[0] : '', c = (tipo ? l.slice(2) : l).split(' | ').map(s => s.trim());
      if (c.some(s => !s)) return err('columna vacía');
      const ex = () => { const u = c.at(-1); if (!/^x: /.test(u)) { err('falta x:'); return ''; } c.pop(); return punto(u.slice(3)); };
      if (!tipo) {
        let img; if (/^img=/.test(c.at(-1))) img = c.pop().slice(4);
        if (c.length !== 7) return err(c.length + ' columnas');
        if (new Set(c.slice(1, 5)).size < 4) return err('opciones iguales');
        n.q.push([c[0], c.slice(1, 5), punto(c[5]), { m: punto(c[6]), ...(img && { img }), ...(pas && { [pas[0]]: pas[1] }) }]);
      } else if (tipo === '-') { if (c.length !== 2) return err('término'); n.g.push(c); }
      else if (tipo === '=') { if (c.length !== 2) return err('término'); n.g.push(c); n.q.push({ def: c, ing }); }
      else if (tipo === '%') { if (c.length !== 3) return err('fórmula'); (n.f ||= []).push(c); n.q.push({ form: c }, [`Monta la fórmula: ${min(c[0])}`, 0, punto(c[2]), { t: 'orden', junto: 1, pz: c[1].split(' ') }]); }
      else if (tipo === '>') { const x = ex(), flecha = !ing && !/frase|oración|verso/i.test(c[0]); if (c.length < 4) return err('pocas piezas'); n.q.push([c[0], 0, x, { t: 'orden', pz: c.slice(1), ...(flecha && { flecha: 1 }) }]); }
      else if (tipo === '&') { const x = ex(), cl = c.slice(1).map(g => { const [, k, v] = g.match(/^([^:]+): (.+)$/) || []; return k ? [k, v.split(/, /)] : (err('grupo'), ['', []]); }); if (cl.length < 2) return err('grupos'); n.q.push([c[0], 0, x, { t: 'clases', cl }]); }
      else if (tipo === '*') {
        const u = c.at(-1); if (!/^x: /.test(u) || !/\{\}/.test(c[0])) return err('tabla'); c.pop(); const fr = u.slice(3), sp = c[1].includes(' == ') ? ' == ' : ' = ', pr = c.slice(1).map(g => g.split(sp)), junta = t => ing ? t : t.replace(/ de el (?=[a-záéíóúñ])/g, ' del ').replace(/ a el (?=[a-záéíóúñ])/g, ' al '), di = p => mayus(junta(punto(fr.replaceAll('{}', p[0]).replaceAll('[]', p[1]))));
        if (pr.some(p => p.length !== 2) || new Set(pr.map(p => p[1])).size < 4) return err('filas'); if (new Set(pr.map(p => p[0])).size < pr.length) return err('fila repetida');
        pr.forEach((p, k) => { const o = []; for (let d = 1; o.length < 3; d++) { const z = pr[(k + d) % pr.length]; if (z[1] !== p[1] && !o.some(y => y[1] === z[1])) o.push(z); } n.q.push([junta(c[0].replaceAll('{}', p[0])), [p, ...o].map(z => mayus(z[1])), di(p), { m: di(o[0]) }]); });
      }
      else if (tipo === '@') {
        const [, A, op, D] = c[0].match(/^(\d+) ([+−×:]) (\d+)$/) || []; if (!op) return err('cuenta'); const x = +A, y = +D, r = { '+': x + y, '−': x - y, '×': x * y, ':': Math.floor(x / y) }[op], s = x % y;
        n.q.push([`Haz la cuenta a mano: ${c[0]}`, 0, op === ':' ? `${x} : ${y} = ${r}${s ? ` y sobran ${s}` : ', exacta'}.` : `${c[0]} = ${r}.`, { t: 'cuenta', op, a: x, b: y, m: op === ':' ? `Para comprobar una división: divisor × cociente + resto = dividendo. ${y} × ${r} + ${s} = ${x}.` : op === '−' ? `Para comprobar una resta, suma: ${y} + ${r} = ${x}.` : op === '+' ? 'Coloca las unidades debajo de las unidades y las decenas debajo de las decenas.' : 'Cada fila nueva empieza un lugar más a la izquierda que la anterior.' }]);
      }
      else if (tipo === '~') { const x = ex(), pr = c.slice(1).map(g => g.split(' = ')); if (pr.length < 3 || pr.some(p => p.length !== 2) || new Set(pr.map(p => p[1])).size < pr.length) return err('parejas'); n.q.push([c[0], 0, x, { t: 'pares', pr }]); }
      else { if (c.length !== 3) return err('escribir'); n.q.push([c[0], 0, punto(c[2]), { t: 'escribe', r: c[1].split(' / '), ...(ing ? { ingles: 1 } : /tilde|ortograf/i.test(c[0]) ? { tildes: 1 } : {}) }]); }
    });
  }
  // Las definiciones y fórmulas toman las otras opciones de su misma materia.
  for (const b in B) for (const a in B[b]) {
    const ns = B[b][a] = Array.from(B[b][a], n => n || { nombre: '', q: [], g: [] }), T = ns.flatMap(n => n.g), F = ns.flatMap(n => n.f || []);
    for (const n of ns) { let v = 0; n.q = n.q.map(q => {
      if (Array.isArray(q)) return q;
      if (q.form) { const k = F.indexOf(q.form), o = []; for (let d = 1; o.length < 3 && d < F.length; d++) { const z = F[(k + d) % F.length]; if (z[0] !== q.form[0] && !o.some(y => y[0] === z[0])) o.push(z); } if (o.length < 3) { mal.push(`${b}/${a}: pocas fórmulas`); return null; }
        return [`¿Para qué sirve la fórmula «${q.form[1]}»?`, [q.form, ...o].map(z => mayus(z[0])), punto(q.form[2]), { m: `«${o[0][1]}» es otra cosa: ${min(o[0][0])}.` }]; }
      const [t, d] = q.def, k = T.indexOf(q.def), mios = n.g.filter(z => z !== q.def), i = n.g.indexOf(q.def), o = [...mios.slice(i), ...mios.slice(0, i), ...T.filter(z => !n.g.includes(z))].filter(z => z[0] !== t).slice(0, 3);
      if (o.length < 3) { mal.push(`${b}/${a}: pocas definiciones`); return null; }
      const alReves = v++ % 2 && [q.def, ...o].every(z => z[1].length < 95);
      if (q.ing) return alReves ? [`What does «${t}» mean?`, [d, ...o.map(z => z[1])].map(mayus), `«${mayus(t)}»: ${punto(d)}`, { m: `«${mayus(o[0][0])}»: ${punto(o[0][1])}` }] : [`Which word or phrase means this? «${mayus(d)}»`, [t, ...o.map(z => z[0])], `«${mayus(t)}»: ${punto(d)}`, { m: `«${mayus(o[0][0])}»: ${punto(o[0][1])}` }];
      return alReves ? [`¿Cuál es la definición de «${t}»?`, [d, ...o.map(z => z[1])].map(mayus), `${mayus(t)}: ${punto(min(d))}`, { m: `No lo confundas con «${o[0][0]}»: ${punto(min(o[0][1]))}` }] : [`¿Qué término corresponde a esta definición? «${mayus(d)}»`, [t, ...o.map(z => z[0])].map(mayus), `${mayus(t)}: ${punto(min(d))}`, { m: `No lo confundas con «${o[0][0]}»: ${punto(min(o[0][1]))}` }];
    }).filter(Boolean); }
    for (const n of ns) { if (!n.g.length) delete n.g; delete n.f; }
  }
  return { B, mal };
};
