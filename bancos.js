// Las preguntas se descargan por cursos (datos/*.js), solo cuando hacen falta.
const BANCO = {}, listas = {}, archivos = {};
// BANCO.primaria se va rellenando: cada curso trae solo sus preguntas, cada una en su posición original.
const llenar = (e, m) => { for (const a in m) for (const n in m[a]) { const d = ((BANCO[e] ||= {})[a] ||= [])[n] ||= { nombre: m[a][n].nombre, q: [], g: m[a][n].g || [] }; Object.assign(d.q, m[a][n].q); } };
const bajar = f => archivos[f] ||= new Promise((si, no) => { const s = document.createElement('script'); s.src = f + '.js'; s.onload = si; s.onerror = () => { delete archivos[f]; s.remove(); no(Error(f)); }; document.head.append(s); });
const cargar = c => listas[c] ? Promise.resolve() : bajar('datos/' + bancoDe(c).slice(1)).then(() => { listas[c] = true; });
// Curso de una pregunta. id = [clave, nivel, posición]; en Primaria los bancos van por parejas de cursos y REPARTO los separa.
const cursoDe = ([k, n, i]) => k.includes('.') ? k.split('.')[0].slice(1) : k.startsWith('p-') ? 'p' + (n * 2 + (REPARTO[k.slice(2)][n].has(+i) ? 2 : 1)) : k.startsWith('i-') ? 'infantil' : k.startsWith('j-') ? 'infantil5' : k.startsWith('s-') ? 'eso2' : 'eso';
// ¿Esta pregunta es de este curso? Ciencias y letras comparten banco, pero cada uno tiene sus materias.
const esDe = (id, e) => { const c = cursoDe(id); return c === e || (bancoDe(e) === 'x' + c && id[0].includes('.') && PLAN[e].includes(id[0].split('.')[1])); };
