{
const CLAVE = 'recreo-v1', MINIMO = 6;
const $ = s => document.querySelector(s), pantalla = $('#pantalla');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const barajar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const estrellasDe = n => n === 10 ? 3 : n >= 8 ? 2 : n >= MINIMO ? 1 : 0;

const ETAPAS = { infantil: '4 años', infantil5: '5 años', primaria: 'Primaria', eso: '1º ESO', eso2: '2º ESO' };
const NOMBRES = { naturales: 'Naturales', lengua: 'Lengua', mates: 'Matemáticas', ingles: 'Inglés', geografia: 'Geografía', historia: 'Historia' };
const ASIG = Object.keys(NOMBRES);
// Infantil tiene sus propias zonas, con un solo nivel, y partidas de 5 preguntas que se juegan sin leer.
const ZONAS = { animales: ['Animales', 'vaca'], contar: ['Contar', 'varios:3:estrella'], formas: ['Colores y formas', 'globo:#d6263b'], palabras: ['Palabras', 'tambor'], cuerpo: ['Yo y mi día', 'nina'], ingles: ['Inglés', 'pato'] };
const sinLeer = e => e.startsWith('infantil');
const nombreDe = (e, a) => sinLeer(e) ? (e === 'infantil5' && a === 'palabras' ? 'Letras y palabras' : ZONAS[a][0]) : e === 'eso2' && a === 'naturales' ? 'Física y Química' : NOMBRES[a];
const esMini = k => /^[ij]-/.test(k);
// Clave de una asignatura al guardar: 'naturales' en ESO, 's-naturales' en 2º de ESO, 'p-naturales' en Primaria, 'i-contar' en 4 años y 'j-contar' en 5 años.
const clave = (e, a) => ({ primaria: 'p-', infantil: 'i-', infantil5: 'j-', eso2: 's-' }[e] || '') + a;
const deClave = k => k.startsWith('p-') ? ['primaria', k.slice(2)] : esMini(k) ? [k[0] === 'i' ? 'infantil' : 'infantil5', k.slice(2)] : k.startsWith('s-') ? ['eso2', k.slice(2)] : ['eso', k];
const leer = (k, n, i) => { const [e, a] = deClave(k), q = BANCO[e]?.[a]?.[n]?.q[i]; return q && { p: q[0], o: q[1], x: q[2], bien: 0, ...q[3] }; };

// ---------- Datos guardados en el navegador ----------
let yo = { nombre: '', avatar: 'zorro', etapa: '', sonido: true, musica: null, segundos: 0, aciertos: 0, respuestas: 0, racha: 0, mejorRacha: 0, partidas: 0, repasadas: 0, niveles: {}, logros: [], fallos: [], vistas: {}, asig: null };
try { yo = { ...yo, ...JSON.parse(localStorage.getItem(CLAVE) || '{}') }; } catch {}
if (yo.nombre && !yo.etapa) yo.etapa = 'eso'; // partidas de la primera versión, que solo tenía Naturales de ESO
yo.musica ??= yo.sonido; // quien ya tenía el juego en silencio sigue en silencio
yo.asig ||= yo.respuestas ? { naturales: [yo.aciertos, yo.respuestas] } : {};
const fallosDe = e => yo.fallos.filter(f => deClave(f.split('/')[0])[0] === e);
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(yo)); } catch {} };
const nivelDe = (k, n) => yo.niveles[k + '-' + n] || { mejor: 0, veces: 0 };
const superados = k => [0, 1, 2].filter(n => nivelDe(k, n).mejor >= MINIMO).length;
const hechos = () => Object.values(yo.niveles).filter(v => v.mejor >= MINIMO).length;
const estrellas = () => Object.values(yo.niveles).reduce((s, v) => s + estrellasDe(v.mejor), 0);
// En Primaria cada nivel es para una edad, así que están todos abiertos.
const abierto = (k, n) => n === 0 || k.startsWith('p-') || nivelDe(k, n - 1).mejor >= MINIMO;

const LOGROS = [
  ['primero', 'Primer salto', 'Supera tu primer nivel', () => hechos() >= 1],
  ['racha5', 'En racha', 'Acierta 5 preguntas seguidas', () => yo.mejorRacha >= 5],
  ['racha10', 'Imparable', 'Acierta 10 preguntas seguidas', () => yo.mejorRacha >= 10],
  ['racha25', 'De carrerilla', 'Acierta 25 preguntas seguidas', () => yo.mejorRacha >= 25],
  ['perfecto', 'Nivel perfecto', 'Consigue 3 estrellas en un nivel', () => Object.values(yo.niveles).some(v => v.mejor === 10)],
  ['mejora', 'A la segunda', 'Repite un nivel y mejora tu resultado', () => Object.values(yo.niveles).some(v => v.mejoro)],
  ['repaso', 'Borrón y cuenta nueva', 'Corrige 10 fallos en el repaso', () => yo.repasadas >= 10],
  ['todas', 'Mochila llena', 'Prueba las 6 asignaturas', () => [ASIG, Object.keys(ZONAS)].some((l, i) => l.every(a => (i ? ['i-', 'j-'] : ['', 'p-', 's-']).some(p => yo.asig[p + a])))],
  ['asignatura', 'Asignatura completa', 'Supera los 3 niveles de una asignatura', () => Object.keys(yo.asig).some(k => superados(k) === 3)],
  ['naturales', 'Naturalista', 'Supera los 3 niveles de Naturales o de Física y Química', () => ['', 'p-', 's-'].some(p => superados(p + 'naturales') === 3)],
  ['curso', 'Fin de curso', 'Supera los 18 niveles de una etapa', () => Object.keys(ETAPAS).some(e => ASIG.every(a => superados(clave(e, a)) === 3))],
  ['cincuenta', 'Cabeza llena', 'Llega a 50 aciertos', () => yo.aciertos >= 50],
  ['doscientos', 'Biblioteca andante', 'Llega a 200 aciertos', () => yo.aciertos >= 200],
  ['media', 'Media hora de recreo', 'Juega 30 minutos en total', () => yo.segundos >= 1800]
];
const revisarLogros = () => { const n = LOGROS.filter(l => !yo.logros.includes(l[0]) && l[3]()); yo.logros.push(...n.map(l => l[0])); return n; };

// El tiempo solo cuenta con un nivel en marcha, la pestaña a la vista y alguien jugando (2 min sin tocar = pausa).
let partida = null, ruta = 'inicio', actual = 'naturales', ultimoToque = Date.now();
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => ultimoToque = Date.now(), true);
setInterval(() => { if (partida && ruta === 'jugar' && !document.hidden && Date.now() - ultimoToque < 120000) { yo.segundos++; if (yo.segundos % 5 === 0) guardar(); } }, 1000);

// ---------- Sonido y voz ----------
const sonar = notas => { if (yo.sonido) try { EFECTOS.tocar(notas); } catch {} };
const hayVoz = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const callar = () => { if (hayVoz) speechSynthesis.cancel(); };
const decir = (t, l) => { const u = new SpeechSynthesisUtterance(t); u.lang = l; u.rate = .9; const v = speechSynthesis.getVoices(); u.voice = v.find(x => x.lang.replace('_', '-') === l) || v.find(x => x.lang.startsWith(l.slice(0, 2))) || null; speechSynthesis.speak(u); };
const leerPregunta = () => {
  const it = partida.items[partida.i], q = leer(...it.id); callar();
  if (esMini(it.id[0])) { // se lee sola: la pregunta y, al responder, la explicación
    if (partida.dada === null) { if (q.en) { decir('Toca', 'es-ES'); decir(q.en, 'en-GB'); } else decir(q.p, 'es-ES'); }
    else { decir(partida.dada === q.bien ? '¡Muy bien!' : 'Mira, es este.', 'es-ES'); q.en ? decir(q.en, 'en-GB') : decir(q.x, 'es-ES'); }
    return;
  }
  if (q.en) return decir(q.en, 'en-GB');
  if (/^(«[^»]*[a-z]|One)/.test(q.p) && deClave(it.id[0])[1] === 'ingles') return decir(q.p.replace('___', '...'), 'en-GB'); // frases en inglés con hueco
  decir(q.p.replace('___', ', hueco, '), 'es-ES');
  if (q.o && deClave(it.id[0])[1] !== 'ingles') it.orden.forEach(k => decir(q.o[k], 'es-ES'));
};

// ---------- Pantallas ----------
const I_VOZ = svg(24, 24, `<path d="M3 9v6h4l6 5V4L7 9z" fill="${T}"/><path d="M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13" fill="none" stroke="${T}" stroke-width="2" stroke-linecap="round"/>`);
const iSon = si => svg(24, 24, `<path d="M3 9v6h4l6 5V4L7 9z" fill="#fff"/><path d="${si ? 'M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13' : 'M16 9l6 6M22 9l-6 6'}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`);
const iMus = si => svg(24, 24, `<path d="M9 18V6l10-2v11" fill="none" stroke="#fff" stroke-width="2.200" stroke-linejoin="round"/><circle cx="6.500" cy="18" r="2.800" fill="#fff"/><circle cx="16.500" cy="15.500" r="2.800" fill="#fff"/>${si ? '' : '<path d="M3 3l18 18" stroke="#1847aa" stroke-width="5"/><path d="M3 3l18 18" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>'}`);
const tres = n => `<span class="tres" role="img" aria-label="${n} de 3 estrellas">${[1, 2, 3].map(i => estrella(i <= n)).join('')}</span>`;
const tiempo = s => s < 60 ? s + ' s' : s < 3600 ? Math.floor(s / 60) + ' min' : Math.floor(s / 3600) + ' h ' + Math.floor(s % 3600 / 60) + ' min';
const cabecera = () => { $('#cabecera').innerHTML = !yo.nombre || ruta === 'entrada' ? '' : `<div class="in"><button class="marca" data-ir="inicio" aria-label="Recreo, ir al menú">Recreo</button><button class="son" id="musica" aria-pressed="${yo.musica}" aria-label="Música">${iMus(yo.musica)}</button><button class="son" id="sonido" aria-pressed="${yo.sonido}" aria-label="Sonidos">${iSon(yo.sonido)}</button><span class="est" role="img" aria-label="${estrellas()} estrellas">${estrella(true)}${estrellas()}</span><button class="yo" data-ir="perfil" aria-label="Mi perfil">${cara(yo.avatar)}<span>${esc(yo.nombre)}</span></button></div>`; };
const pintar = html => { pantalla.innerHTML = html; scrollTo(0, 0); pantalla.focus({ preventScroll: true }); cabecera(); };
const etapas = () => `<div class="etapas" role="group" aria-label="Etapa">${Object.entries(ETAPAS).map(([k, n]) => `<button type="button" data-etapa="${k}" aria-pressed="${k === yo.etapa}">${n}</button>`).join('')}</div>`;

const PANTALLAS = {
  entrada() {
    yo.etapa ||= 'primaria';
    pintar(`<form class="entrada" id="alta"><h1>${yo.nombre ? 'Cambia tu personaje' : 'Recreo'}</h1>${yo.nombre ? '' : '<p>Salta por la rayuela acertando preguntas de clase. Elige quién vas a ser.</p>'}
      <div class="avatares" role="group" aria-label="Personaje">${Object.keys(CARAS).map(k => `<button type="button" data-avatar="${k}" aria-pressed="${k === yo.avatar}" aria-label="${NOMBRES_CARA[k]}">${cara(k)}</button>`).join('')}</div>
      <div><label for="apodo">Tu apodo</label><input id="apodo" maxlength="14" autocomplete="off" value="${esc(yo.nombre)}" placeholder="No pongas tu nombre real"></div>
      ${yo.nombre ? '' : `<div><label>¿En qué etapa estás?</label>${etapas()}</div>`}
      <div><button class="boton" type="submit">${yo.nombre ? 'Guardar' : 'Salir al patio'}</button></div></form>`);
  },
  inicio() {
    cargar(yo.etapa).catch(() => {});
    const f = fallosDe(yo.etapa).length, mini = sinLeer(yo.etapa);
    const sinVoz = !hayVoz || (speechSynthesis.getVoices().length && !speechSynthesis.getVoices().some(v => v.lang.startsWith('es')));
    const zona = (a, dibujo, nombre, est) => `<button class="zona" data-asig="${a}">${dibujo}<span class="pie">${nombre}${est}</span></button>`;
    pintar(`<div class="tope"><h1>¿A qué jugamos, ${esc(yo.nombre)}?</h1>${etapas()}</div>${mini ? `<p class="adulto">Se juega sin leer: ${sinVoz ? 'este navegador no puede hablar en español, así que un mayor tiene que leer las preguntas' : yo.sonido ? 'el juego dice cada pregunta en voz alta y se responde tocando un dibujo' : 'activa el sonido arriba para que el juego diga las preguntas'}.</p>` : ''}<div class="patio">${mini
      ? Object.entries(ZONAS).map(([a, [n, d]]) => zona(a, verDibujo(d).replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"'), nombreDe(yo.etapa, a), tres(estrellasDe(nivelDe(clave(yo.etapa, a), 0).mejor)))).join('')
      : ASIG.map(a => { const h = superados(clave(yo.etapa, a)); return zona(a, ESCENAS[a], nombreDe(yo.etapa, a), `<span class="est" role="img" aria-label="${h} de 3 niveles superados">${h}/3</span>`); }).join('')}</div>
      ${f ? `<div class="repaso"><div><h2>Repasa tus fallos</h2><p>${f === 1 ? 'Tienes 1 pregunta' : `Tienes ${f} preguntas`} para volver a intentar.</p></div><button class="boton" data-repaso="1">Repasar</button></div>` : ''}`);
  },
  asignatura() {
    const k = clave(yo.etapa, actual), pr = yo.etapa === 'primaria';
    pintar(`<div class="dentro">${ESCENAS[actual]}<div><h1>${nombreDe(yo.etapa, actual)}</h1><p>${pr ? 'Elige el nivel de tu edad. Puedes jugar a todos.' : `Acierta ${MINIMO} de 10 para abrir el siguiente nivel.`}</p><div class="niveles">` + BANCO[yo.etapa][actual].map((n, i) => {
      const d = nivelDe(k, i), ok = abierto(k, i), vistas = vistasDe(k, i).filter(Boolean).length;
      return `<button class="nivel" data-nivel="${i}" ${ok ? '' : 'disabled'}><span class="num">${i + 1}</span><span><h3>${n.nombre}</h3><small>${!ok ? 'Supera antes el nivel ' + i : d.veces ? `Tu mejor resultado: ${d.mejor} de 10. Has visto ${vistas} de ${n.q.length} preguntas` : 'Sin jugar todavía'}</small></span>${ok ? tres(estrellasDe(d.mejor)) : ''}</button>`;
    }).join('') + '</div></div></div>');
  },
  jugar() { pregunta(); },
  perfil() {
    const mini = sinLeer(yo.etapa);
    const filas = (mini ? Object.keys(ZONAS) : ASIG).map(a => { const v = (mini ? ['infantil', 'infantil5'] : ['primaria', 'eso', 'eso2']).map(e => yo.asig[clave(e, a)] || [0, 0]); return [mini ? ZONAS[a][0] : NOMBRES[a], v.reduce((s, x) => s + x[0], 0), v.reduce((s, x) => s + x[1], 0)]; });
    pintar(`<div class="quien">${cara(yo.avatar)}<div><h1>${esc(yo.nombre)}</h1><button class="salir" data-ir="entrada">Cambiar personaje o apodo</button></div></div>
      <div class="cifras"><div><b>${tiempo(yo.segundos)}</b>jugando</div><div><b>${hechos()}</b>niveles superados</div><div><b>${estrellas()}</b>estrellas</div><div><b>${yo.mejorRacha}</b>mejor racha</div></div>
      <h2>Aciertos por asignatura</h2><div class="asigs">${filas.map(([a, b, t]) => { const pc = t ? Math.round(100 * b / t) : 0; return `<div><b>${a}</b><div class="barra" style="display:block"><i style="width:${pc}%"></i></div><span>${t ? pc + '\u00a0%' : '–'}<small> ${t ? `(${b} de ${t})` : 'sin jugar'}</small></span></div>`; }).join('')}</div>
      <h2>Logros: ${yo.logros.length} de ${LOGROS.length}</h2><ul class="logros">${LOGROS.map(l => { const si = yo.logros.includes(l[0]); return `<li class="${si ? 'si' : ''}">${medalla(si)}<div><b>${l[1]}</b><span>${l[2]}${si ? '. ¡Conseguido!' : ''}</span></div></li>`; }).join('')}</ul>
      <p>Tu progreso se guarda solo en este navegador. Los mapas usan datos del <a style="color:inherit" href="https://www.ign.es">Instituto Geográfico Nacional</a> (CC BY 4.0) y de Natural Earth.</p>`);
  }
};
// Espera a que estén las preguntas de la etapa. Casi siempre ya lo están, porque se piden al abrir el menú.
const conPreguntas = f => {
  if (listas[yo.etapa]) return f();
  const e = yo.etapa; document.body.classList.add('cargando');
  cargar(e).then(() => { if (yo.etapa === e) f(); }, () => { $('#aviso').textContent = 'No se han podido cargar las preguntas.'; if (!$('.fallo')) pantalla.insertAdjacentHTML('afterbegin', '<p class="fallo">No se han podido cargar las preguntas. Comprueba la conexión y vuelve a tocar.</p>'); }).finally(() => document.body.classList.remove('cargando'));
};
const ir = r => { callar(); if (r !== 'jugar') partida = null; ruta = r; PANTALLAS[r](); };

// ---------- Partida ----------
// partida.items = [{ id: [clave, nivel, pregunta], orden: [...] }]
const CASILLAS = [[0, .5], [1, .5], [2, .5], [3, 0], [3, 1], [4, .5], [5, 0], [5, 1], [6, .5], [7, .5]];
const rayuela = () => svg(esMini(partida.items[0].id[0]) ? 212 : 412, 104, CASILLAS.slice(0, partida.items.length).map(([c, f], i) => { const r = partida.res[i], x = 6 + c * 50, y = 2 + f * 50; return `<rect x="${x}" y="${y}" width="50" height="50" fill="${r === true ? '#ffd034' : r === false ? '#f2643d' : '#1847aa'}" stroke="#fff" stroke-width="4"/><text x="${x + 25}" y="${y + 34}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="25" fill="${r === undefined ? '#fff' : T}">${i + 1}</text>`; }).join('') + `<g class="ficha" style="transform:translate(${CASILLAS[partida.i][0] * 50 + 10}px,${CASILLAS[partida.i][1] * 50 + 6}px)"><g class="salto"><g transform="scale(.42)">${CARAS[yo.avatar]}</g></g></g>`, `Pregunta ${partida.i + 1} de ${partida.items.length}`).replace('<svg', '<svg class="rayuela"');
const item = id => { const q = leer(...id), n = [...(q.o || q.imgs).keys()]; return { id, orden: q.orden ? n : barajar(n) }; };
const nueva = (titulo, ids, extra) => { partida = { titulo, i: 0, res: [], dada: null, items: ids.map(item), ...extra }; ir('jugar'); };
// yo.vistas['clave/nivel'][i] = veces que ha salido la pregunta i. Quien jugó antes de esto ya vio las 10 primeras.
const vistasDe = (k, n) => yo.vistas[k + '/' + n] ||= nivelDe(k, n).veces ? Array(10).fill(1) : [];
const empezar = n => {
  const k = clave(yo.etapa, actual), { nombre, q } = BANCO[yo.etapa][actual][n], v = vistasDe(k, n);
  const ids = barajar([...q.keys()]).sort((a, b) => (v[a] || 0) - (v[b] || 0)).slice(0, esMini(k) ? 5 : 10);
  nueva(nombreDe(yo.etapa, actual) + (esMini(k) ? '' : ': ' + nombre), barajar(ids).map(i => [k, n, i]), { k, nivel: n });
};
const repasar = () => { const ids = barajar(fallosDe(yo.etapa).map(f => { const p = f.split('/'); return [p[0], +p[1], +p[2]]; }).filter(id => leer(...id))).slice(0, sinLeer(yo.etapa) ? 5 : 10); if (ids.length) nueva('Repaso de fallos', ids, { repaso: true }); else { const e = fallosDe(yo.etapa); yo.fallos = yo.fallos.filter(f => !e.includes(f)); guardar(); ir('inicio'); } };

const pregunta = () => {
  const it = partida.items[partida.i], q = leer(...it.id), bien = q.bien, cortas = q.o && q.o.every(o => o.length < 9), d = partida.dada, mini = esMini(it.id[0]), peque = mini || (it.id[0].startsWith('p-') && it.id[1] === 0);
  const marca = k => d === null ? '' : k === bien ? '<span class="marca-r">Correcta</span>' : k === d ? '<span class="marca-r">Tu respuesta</span>' : '';
  const clase = k => d === null ? '' : k === bien ? ' ok' : k === d ? ' no' : '';
  const titulo = esc(q.p).replace(/ (€|%)/g, '\u00a0$1').replace('___', `<span class="hueco">${d === null ? '<span aria-label="hueco">&nbsp;</span>' : esc(q.o?.[bien] ?? '')}</span>`);
  pintar(`<div class="juego${peque ? ' peque' : ''}${mini ? ' mini' : ''}${d === null ? ' nueva' : ''}"><div class="arriba"><button class="salir" data-ir="${partida.repaso || mini ? 'inicio' : 'asignatura'}">Salir</button><span>${partida.titulo}</span></div>${rayuela()}
    <div class="carta"><div class="titulo"><h2>${titulo}</h2>${hayVoz ? `<button class="voz" id="voz" aria-label="${q.en ? 'Escuchar en inglés' : 'Leer en voz alta'}">${I_VOZ}</button>` : ''}</div>${q.img ? `<div class="lamina">${verDibujo(q.img)}</div>` : q.g ? `<div class="lamina">${grafica(q.g)}</div>` : ''}
    <div class="ops${q.imgs ? ' imgs' : cortas ? ' cortas' : ''}">${it.orden.map((k, v) => `<button class="op${q.imgs ? ' img' : ''}${clase(k)}" data-op="${k}" ${d === null ? '' : 'disabled'}><kbd>${v + 1}</kbd>${q.imgs ? verDibujo(q.imgs[k]) : `<span>${esc(q.o[k])}</span>`}${marca(k)}</button>`).join('')}</div>
    ${d === null ? '' : `<div class="expl"><div><b>${d === bien ? (yo.racha > 2 && !mini ? `¡Bien! ${yo.racha} seguidas` : '¡Bien!') : mini ? 'Mira, es este' : 'Casi'}</b>${esc(q.x)}</div><button class="boton" id="seguir">${partida.i < partida.items.length - 1 ? 'Siguiente' : 'Ver resultado'}</button></div>`}</div></div>`);
  if (d === null && partida.i && !EFECTOS.calma.matches) { // la ficha salta desde la casilla anterior
    const g = $('.ficha'), hasta = g.style.transform, [c, f] = CASILLAS[partida.i - 1];
    g.style.transition = 'none'; g.style.transform = `translate(${c * 50 + 10}px,${f * 50 + 6}px)`; g.getBoundingClientRect(); g.style.transition = ''; g.style.transform = hasta; $('.salto').classList.add('ya');
  }
  if (mini && yo.sonido && hayVoz) leerPregunta();
};
const responder = k => {
  if (!partida || partida.dada !== null) return;
  const { id } = partida.items[partida.i], q = leer(...id), ok = k === q.bien, f = id.join('/');
  partida.dada = k; partida.res[partida.i] = ok;
  const c = yo.asig[id[0]] ||= [0, 0]; c[1]++; yo.respuestas++;
  const v = vistasDe(id[0], id[1]); v[id[2]] = (v[id[2]] || 0) + 1;
  if (ok) { c[0]++; yo.aciertos++; yo.racha++; yo.mejorRacha = Math.max(yo.mejorRacha, yo.racha); if (partida.repaso) yo.repasadas++; yo.fallos = yo.fallos.filter(x => x !== f); }
  else { yo.racha = 0; if (!yo.fallos.includes(f)) yo.fallos.push(f); }
  callar(); guardar(); sonar(ok ? [[523, 0, .14], [784, .1, .24]] : esMini(id[0]) ? [] : [[233, 0, .22]]); pregunta();
  if (!(esMini(id[0]) && yo.sonido && hayVoz)) $('#aviso').textContent = (ok ? 'Correcto. ' : 'Incorrecto. ') + q.x;
  const s = $('#seguir'); s.focus({ preventScroll: true }); s.scrollIntoView({ block: 'nearest' });
  if (ok) EFECTOS.estallar($('.op.ok'), yo.racha > 4 ? 44 : 24);
};
const premios = l => l.map(l => `<div class="nuevo">${medalla(true)}<div><b>Logro: ${l[1]}</b><br>${l[2]}</div></div>`).join('');
const seguir = () => {
  callar();
  if (partida.i < partida.items.length - 1) { partida.i++; partida.dada = null; $('#aviso').textContent = ''; pregunta(); return; }
  const c = partida.res.filter(Boolean).length, total = partida.items.length, { k, nivel: n, repaso } = partida, mini = esMini(partida.items[0].id[0]);
  const nota = Math.round(c * 10 / total); // las partidas cortas de Infantil se guardan también sobre 10
  let e = 0;
  if (!repaso) { const a = nivelDe(k, n); yo.niveles[k + '-' + n] = { mejor: Math.max(a.mejor, nota), veces: a.veces + 1, mejoro: a.mejoro || (a.veces > 0 && nota > a.mejor) }; e = estrellasDe(nota); }
  yo.partidas++;
  const nuevos = revisarLogros(); guardar(); partida = null; ruta = 'fin';
  if (e > 0) EFECTOS.fiesta();
  if (e || nuevos.length) sonar([[523, 0, .16], [659, .12, .16], [784, .24, .16], [1047, .36, .4]]);
  const cab = `<div class="fin"><div style="width:120px">${cara(yo.avatar)}</div><h1>${c} de ${total}</h1>`;
  if (mini && yo.sonido && hayVoz) decir(c ? `¡Muy bien! Has acertado ${c} de ${total}.` : '¡Muy bien! Vamos a jugar otra vez.', 'es-ES');
  if (repaso) { const f = fallosDe(yo.etapa).length; pintar(cab + `<p>${f ? `Te ${f === 1 ? 'queda 1 pregunta' : `quedan ${f} preguntas`} por repasar.` : 'Ya no te queda ningún fallo por repasar.'}</p>${premios(nuevos)}<div class="fila">${f ? '<button class="boton" data-repaso="1">Seguir repasando</button>' : ''}<button class="boton blanco" data-ir="inicio">Volver al patio</button></div></div>`); return; }
  if (mini) { pintar(cab + `${tres(e)}${premios(nuevos)}<div class="fila"><button class="boton" data-nivel="0">Jugar otra vez</button><button class="boton blanco" data-ir="inicio">Otro juego</button></div></div>`); return; }
  const hay = n < 2 && abierto(k, n + 1) && !k.startsWith('p-');
  pintar(cab + `${tres(e)}<p>${e === 3 ? 'Pleno. No has fallado ninguna.' : e ? 'Nivel superado. Con ' + (e === 1 ? '8 aciertos tienes 2 estrellas.' : '10 aciertos tienes las 3 estrellas.') : 'Te han faltado ' + (MINIMO - c) + (MINIMO - c === 1 ? ' acierto' : ' aciertos') + ' para superarlo. Repasa tus fallos y vuelve a probar.'}</p>
    ${premios(nuevos)}<div class="fila">${hay ? `<button class="boton" data-nivel="${n + 1}">Nivel ${n + 2}</button>` : ''}<button class="boton blanco" data-nivel="${n}">Jugar otra vez</button><button class="boton blanco" data-ir="inicio">Otra asignatura</button></div></div>`);
};

// ---------- Eventos ----------
document.addEventListener('click', e => {
  if (yo.musica && !e.target.closest('#musica')) EFECTOS.musica(true); // los navegadores solo dejan sonar tras el primer toque
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.ir) ir(d.ir);
  else if (d.asig) conPreguntas(() => { actual = d.asig; if (sinLeer(yo.etapa)) empezar(0); else ir('asignatura'); });
  else if (d.nivel) conPreguntas(() => empezar(+d.nivel));
  else if (d.repaso) conPreguntas(repasar);
  else if (d.op) responder(+d.op);
  else if (b.id === 'seguir') seguir();
  else if (b.id === 'voz') leerPregunta();
  else if (b.id === 'musica') { yo.musica = !yo.musica; guardar(); EFECTOS.musica(yo.musica); cabecera(); $('#musica').focus(); }
  else if (b.id === 'sonido') { yo.sonido = !yo.sonido; guardar(); cabecera(); $('#sonido').focus(); sonar([[523, 0, .14]]); }
  else if (d.etapa) { yo.etapa = d.etapa; if (ruta === 'entrada') document.querySelectorAll('[data-etapa]').forEach(x => x.setAttribute('aria-pressed', x === b)); else { guardar(); ir('inicio'); $(`[data-etapa=${d.etapa}]`).focus(); } }
  else if (d.avatar) document.querySelectorAll('[data-avatar]').forEach(x => x.setAttribute('aria-pressed', x === b));
});
document.addEventListener('submit', e => { e.preventDefault(); yo.avatar = $('.avatares [aria-pressed=true]').dataset.avatar; yo.nombre = $('#apodo').value.trim() || NOMBRES_CARA[yo.avatar]; guardar(); ir('inicio'); });
addEventListener('keydown', e => { if (ruta === 'jugar' && /^[1-4]$/.test(e.key) && !e.repeat) document.querySelectorAll('.op')[e.key - 1]?.click(); });
if (hayVoz) speechSynthesis.getVoices(); // algunas máquinas cargan las voces tarde

// Si la página se actualiza a mitad de un nivel, se recupera la partida.
const arrancar = async d => {
  if (yo.nombre && d?.partida) await cargar(yo.etapa).catch(() => {});
  if (yo.nombre && d?.partida?.items?.every(i => leer(...i.id))) { partida = d.partida; actual = d.actual || actual; ruta = 'jugar'; pregunta(); } else ir(yo.nombre ? 'inicio' : 'entrada');
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ partida, actual }));
hot?.ready ? hot.ready(arrancar) : arrancar(hot?.data);
}
