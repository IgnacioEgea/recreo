// Las preguntas se descargan por etapas, solo cuando hacen falta. El orden de cada lista importa.
const BANCO = {}, ampliar = (etapa, mas) => { for (const a in mas) mas[a].forEach((q, i) => BANCO[etapa][a][i].q.push(...q)); };
const GRUPOS = {
  infantil: ['banco-infantil', 'banco-mas-infantil'],
  infantil5: ['banco-5anos'],
  primaria: ['mapas', 'banco-primaria', 'banco-primaria2', 'banco-primaria3', 'banco-mas-primaria'],
  eso: ['mapas', 'banco-eso', 'banco-eso2', 'banco-mas-eso'],
  eso2: ['mapas', 'banco-2eso']
};
const listas = {}, archivos = {};
const bajar = f => archivos[f] ||= new Promise((si, no) => { const s = document.createElement('script'); s.src = f + '.js'; s.async = false; s.onload = si; s.onerror = () => { delete archivos[f]; s.remove(); no(Error(f)); }; document.head.append(s); });
// Si algo falla, la siguiente vez se vuelve a pedir solo lo que faltó, en el mismo orden.
const cargar = e => listas[e] ? Promise.resolve() : cargar[e] ||= (async () => { for (const f of GRUPOS[e]) await bajar(f); listas[e] = true; })().finally(() => delete cargar[e]);
