{
const CLAVE = 'recreo-v1', MINIMO = 6;
const $ = s => document.querySelector(s), pantalla = $('#pantalla');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const barajar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const estrellasDe = n => n === 10 ? 3 : n >= 8 ? 2 : n >= MINIMO ? 1 : 0;

// Cada curso: etapa, número grande del botón, nombre completo y edad. En Infantil el número es la edad.
const ORD = ['1º', '2º', '3º', '4º', '5º', '6º'];
const CURSOS = { infantil: ['Infantil', '4', 'Infantil, 4 años', '2º de Infantil'], infantil5: ['Infantil', '5', 'Infantil, 5 años', '3º de Infantil'],
  ...Object.fromEntries(ORD.map((o, i) => ['p' + (i + 1), ['Primaria', o, o + ' de Primaria', `${i + 6} y ${i + 7} años`]])),
  eso: ['ESO', '1º', '1º de ESO', '12 y 13 años'], eso2: ['ESO', '2º', '2º de ESO', '13 y 14 años'] };
const ETAPAS = { Infantil: 'Se juega sin leer, tocando dibujos', Primaria: 'De 6 a 12 años', ESO: 'Secundaria, de 12 a 14 años' };
const NOMBRES = { naturales: 'Naturales', lengua: 'Lengua', mates: 'Matemáticas', ingles: 'Inglés', geografia: 'Geografía', historia: 'Historia' };
const ASIG = Object.keys(NOMBRES);
// Infantil tiene sus propias zonas, con un solo nivel, y partidas de 5 preguntas que se juegan sin leer.
const ZONAS = { animales: ['Animales', 'vaca'], contar: ['Contar', 'varios:3:estrella'], formas: ['Colores y formas', 'globo:#d6263b'], palabras: ['Palabras', 'tambor'], cuerpo: ['Yo y mi día', 'nina'], ingles: ['Inglés', 'pato'] };
const sinLeer = e => e.startsWith('infantil');
const nombreDe = (e, a) => sinLeer(e) ? (e === 'infantil5' && a === 'palabras' ? 'Letras y palabras' : ZONAS[a][0]) : e === 'eso2' && a === 'naturales' ? 'Física y Química' : NOMBRES[a];
const esMini = k => /^[ij]-/.test(k);
// Clave de una asignatura al guardar: 'naturales' en 1º de ESO, 's-naturales' en 2º de ESO, 'p3-naturales' en 3º de Primaria, 'i-contar' en 4 años y 'j-contar' en 5 años.
const clave = (e, a) => (/^p\d$/.test(e) ? e + '-' : { infantil: 'i-', infantil5: 'j-', eso2: 's-' }[e] || '') + a;
// Los id de pregunta de Primaria usan 'p-' y la posición en el banco, que reúne los dos cursos de cada ciclo.
const deClave = k => k.startsWith('p-') ? ['primaria', k.slice(2)] : esMini(k) ? [k[0] === 'i' ? 'infantil' : 'infantil5', k.slice(2)] : k.startsWith('s-') ? ['eso2', k.slice(2)] : ['eso', k];
const leer = (k, n, i) => { const [e, a] = deClave(k), q = BANCO[e]?.[a]?.[n]?.q[i]; return q && { p: q[0], o: q[1], x: q[2], bien: 0, ...q[3] }; };
const zonasDe = e => sinLeer(e) ? Object.keys(ZONAS) : ASIG;
const cuantos = e => sinLeer(e) ? 1 : 3; // niveles de cada materia
// Niveles de una materia, con los id de sus preguntas. En Primaria las del curso se reparten entre los tres niveles.
const nivelesDe = (e, a) => {
  if (!/^p/.test(e)) return BANCO[e][a].map((n, i) => ({ nombre: n.nombre, ids: n.q.map((_, j) => [clave(e, a), i, j]) }));
  const n = Math.floor((e[1] - 1) / 2), ids = Object.keys(BANCO.primaria[a][n].q).map(j => ['p-' + a, n, +j]).filter(id => cursoDe(id) === e);
  return [0, 1, 2].map(l => ({ nombre: 'Nivel ' + (l + 1), ids: ids.filter((_, j) => j % 3 === l) }));
};

// ---------- Datos guardados en el navegador ----------
let yo = { nombre: '', avatar: 'zorro', etapa: '', sonido: true, musica: null, segundos: 0, aciertos: 0, respuestas: 0, racha: 0, mejorRacha: 0, partidas: 0, repasadas: 0, niveles: {}, logros: [], fallos: [], vistas: {}, asig: null };
try { yo = { ...yo, ...JSON.parse(localStorage.getItem(CLAVE) || '{}') }; } catch {}
if (yo.nombre && !yo.etapa) yo.etapa = 'eso'; // partidas de la primera versión, que solo tenía Naturales de ESO
yo.musica ??= yo.sonido; // quien ya tenía el juego en silencio sigue en silencio
yo.asig ||= yo.respuestas ? { naturales: [yo.aciertos, yo.respuestas] } : {};
// Antes Primaria tenía un nivel por cada dos cursos. Sus estrellas pasan al primer curso de los dos y hay que elegir curso.
for (const a of ASIG) for (const n of [0, 1, 2]) { const k = `p-${a}-${n}`, v = yo.niveles[k]; if (v) { yo.vistas[`p-${a}/${n}`] ||= v.veces ? Array(10).fill(1) : []; yo.niveles[`p${n * 2 + 1}-${a}-0`] ||= v; delete yo.niveles[k]; } }
if (!CURSOS[yo.etapa]) yo.etapa = '';
const fallosDe = e => yo.fallos.filter(f => cursoDe(f.split('/')) === e);
// Volumen de 0 a 100 de cada cosa. yo.sonido es el interruptor general: si está apagado no suena nada.
yo.vol = { musica: yo.musica ? 60 : 0, efectos: 80, voz: 100, ...yo.vol };
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(yo)); } catch {} };
const nivelDe = (k, n) => yo.niveles[k + '-' + n] || { mejor: 0, veces: 0 };
const superados = (e, a) => Array.from({ length: cuantos(e) }, (_, n) => nivelDe(clave(e, a), n).mejor >= MINIMO).filter(Boolean).length;
const hechos = () => Object.values(yo.niveles).filter(v => v.mejor >= MINIMO).length;
const estrellas = () => Object.values(yo.niveles).reduce((s, v) => s + estrellasDe(v.mejor), 0);
const abierto = (k, n) => n === 0 || nivelDe(k, n - 1).mejor >= MINIMO;
// Una materia está dominada con 2 estrellas o más en todos sus niveles.
const estrellasEn = (e, a) => Array.from({ length: cuantos(e) }, (_, n) => estrellasDe(nivelDe(clave(e, a), n).mejor));
const dominada = (e, a) => estrellasEn(e, a).every(x => x >= 2);
const suma = l => l.reduce((s, x) => s + x, 0);
const resumen = e => { const z = zonasDe(e); return { est: suma(z.map(a => suma(estrellasEn(e, a)))), max: z.length * cuantos(e) * 3, dom: z.filter(a => dominada(e, a)).length, materias: z.length }; };
const dominadas = () => suma(Object.keys(CURSOS).map(e => resumen(e).dom));
const cadaMateria = f => Object.keys(CURSOS).some(e => !sinLeer(e) && ASIG.some(a => f(e, a)));

const materia = k => k.replace(/^(p\d?|[ijs])-/, '');
const LOGROS = [
  ['primero', 'Primer salto', 'Supera tu primer nivel', () => hechos() >= 1],
  ['racha5', 'En racha', 'Acierta 5 preguntas seguidas', () => yo.mejorRacha >= 5],
  ['racha10', 'Imparable', 'Acierta 10 preguntas seguidas', () => yo.mejorRacha >= 10],
  ['racha25', 'De carrerilla', 'Acierta 25 preguntas seguidas', () => yo.mejorRacha >= 25],
  ['perfecto', 'Nivel perfecto', 'Consigue 3 estrellas en un nivel', () => Object.values(yo.niveles).some(v => v.mejor === 10)],
  ['mejora', 'A la segunda', 'Repite un nivel y mejora tu resultado', () => Object.values(yo.niveles).some(v => v.mejoro)],
  ['repaso', 'Borrón y cuenta nueva', 'Corrige 10 fallos en el repaso', () => yo.repasadas >= 10],
  ['todas', 'Mochila llena', 'Prueba las 6 asignaturas', () => [false, true].some(m => new Set(Object.keys(yo.asig).filter(k => esMini(k) === m).map(materia)).size === 6)],
  ['asignatura', 'Asignatura completa', 'Supera los 3 niveles de una asignatura', () => cadaMateria((e, a) => superados(e, a) === 3)],
  ['naturales', 'Naturalista', 'Supera los 3 niveles de Naturales o de Física y Química', () => cadaMateria((e, a) => a === 'naturales' && superados(e, a) === 3)],
  ['dominada', 'Materia dominada', 'Consigue 2 estrellas o más en todos los niveles de una materia', () => dominadas() >= 1],
  ['dominadas6', 'Sabelotodo', 'Domina 6 materias', () => dominadas() >= 6],
  ['curso', 'Fin de curso', 'Supera todos los niveles de un curso', () => Object.keys(CURSOS).some(e => zonasDe(e).every(a => superados(e, a) === cuantos(e)))],
  ['estrellas25', 'Bolsillo de estrellas', 'Consigue 25 estrellas', () => estrellas() >= 25],
  ['estrellas100', 'Cielo estrellado', 'Consigue 100 estrellas', () => estrellas() >= 100],
  ['cincuenta', 'Cabeza llena', 'Llega a 50 aciertos', () => yo.aciertos >= 50],
  ['doscientos', 'Biblioteca andante', 'Llega a 200 aciertos', () => yo.aciertos >= 200],
  ['media', 'Media hora de recreo', 'Juega 30 minutos en total', () => yo.segundos >= 1800]
];
const revisarLogros = () => { const n = LOGROS.filter(l => !yo.logros.includes(l[0]) && l[3]()); yo.logros.push(...n.map(l => l[0])); return n; };

// El tiempo solo cuenta con un nivel en marcha, la pestaña a la vista y alguien jugando (2 min sin tocar = pausa).
let partida = null, ruta = 'menu', vista = 'materias', visto = '', actual = 'naturales', ultimoToque = Date.now();
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => ultimoToque = Date.now(), true);
setInterval(() => { if (partida && ruta === 'jugar' && !document.hidden && Date.now() - ultimoToque < 120000) { yo.segundos++; if (yo.segundos % 5 === 0) guardar(); } }, 1000);

// ---------- Sonido y voz ----------
const sonar = notas => { if (yo.sonido && yo.vol.efectos) try { EFECTOS.tocar(notas); } catch {} };
const volumenes = () => EFECTOS.volumenes(yo.vol.musica / 100, yo.vol.efectos / 100);
volumenes();
const hayVoz = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const hablaSola = () => yo.sonido && hayVoz && yo.vol.voz > 0;
const callar = () => { if (hayVoz) speechSynthesis.cancel(); };
const vozDe = l => { const v = speechSynthesis.getVoices(); return v.find(x => x.lang.replace('_', '-').toLowerCase() === l.toLowerCase()) || v.find(x => x.lang.startsWith(l.slice(0, 2))) || null; };
const otroAcento = () => { const v = hayVoz && vozDe('es-ES'); return !!v && !/^es[-_]es$/i.test(v.lang); };
const decir = (t, l) => { const u = new SpeechSynthesisUtterance(t); u.lang = l; u.rate = .9; u.volume = (yo.vol.voz || 100) / 100; u.voice = vozDe(l); speechSynthesis.speak(u); };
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

let aviso = null; // permiso del navegador para instalar la app, si lo ofrece
const esTienda = !!window.Capacitor?.isNativePlatform?.(); // versión de Google Play o App Store
const esApp = () => esTienda || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const instalar = async () => { const a = aviso; aviso = null; if (!a) return ir('app'); a.prompt(); await a.userChoice.catch(() => {}); if (ruta === 'menu' || ruta === 'app') PANTALLAS[ruta](); };

// ---------- Pantallas ----------
const I_VOZ = svg(24, 24, `<path d="M3 9v6h4l6 5V4L7 9z" fill="${T}"/><path d="M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13" fill="none" stroke="${T}" stroke-width="2" stroke-linecap="round"/>`);
// Encendido: icono blanco. Apagado: botón blanco con el icono tachado en rojo.
const TACHA = '<path d="M3.500 3.500l17 17" stroke="#fff" stroke-width="6"/><path d="M3.500 3.500l17 17" stroke="#c22f3b" stroke-width="2.800" stroke-linecap="round"/>';
const iSon = si => svg(24, 24, `<path d="M3 9v6h4l6 5V4L7 9z" fill="${si ? '#fff' : T}"/><path d="M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13" fill="none" stroke="${si ? '#fff' : T}" stroke-width="2" stroke-linecap="round"/>${si ? '' : TACHA}`);
// El altavoz manda sobre todo: si está apagado no suena nada, tampoco la música.
const hayMusica = () => yo.sonido && yo.vol.musica > 0;
const MANDOS = { musica: 'Música', efectos: 'Sonidos', voz: 'Voz que lee' };
const panel = $('#panel');
const verPanel = () => {
  panel.innerHTML = `<h2>Sonido</h2><button class="boton${yo.sonido ? ' blanco' : ''}" id="silencio" aria-pressed="${!yo.sonido}">${yo.sonido ? 'Silenciar todo' : 'Activar el sonido'}</button>
    ${Object.entries(MANDOS).map(([k, n]) => `<label class="mando"><span>${n}<output>${yo.vol[k]}</output></span><input type="range" min="0" max="100" step="5" value="${yo.vol[k]}" data-vol="${k}" style="--v:${yo.vol[k]}%"></label>`).join('')}
    ${/iPhone|iPad|Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 ? '<p>Si no se oye nada, revisa que el iPad o el iPhone no esté en modo silencio.</p>' : ''}${otroAcento() ? '<p>Este dispositivo no tiene instalada una voz de España y lee con otro acento. Puedes añadirla en los ajustes de voz del dispositivo como «Español (España)».</p>' : ''}`;
  panel.classList.toggle('mudo', !yo.sonido);
};
const abrirPanel = si => { panel.hidden = !si; $('#sonido')?.setAttribute('aria-expanded', si); if (si) { verPanel(); $('#silencio').focus({ preventScroll: true }); } };
const tres = n => `<span class="tres" role="img" aria-label="${n} de 3 estrellas">${[1, 2, 3].map(i => estrella(i <= n)).join('')}</span>`;
const tiempo = s => s < 60 ? s + ' s' : s < 3600 ? Math.floor(s / 60) + ' min' : Math.floor(s / 3600) + ' h ' + Math.floor(s % 3600 / 60) + ' min';
let cabAntes; const cabecera = () => { const h = !yo.nombre || ruta === 'entrada' ? '' : `<div class="in"><button class="marca" data-ir="menu" aria-label="Recreo, ir al menú principal">Recreo</button><button class="son${yo.sonido ? '' : ' apagado'}" id="sonido" aria-expanded="${!panel.hidden}" aria-controls="panel" aria-label="Sonido y volumen" title="Sonido y volumen">${iSon(yo.sonido)}</button><span class="est" role="img" aria-label="${estrellas()} estrellas">${estrella(true)}${estrellas()}</span><button class="yo" data-ir="perfil" aria-label="Mi progreso">${cara(yo.avatar)}<span>${esc(yo.nombre)}</span></button></div>`; if (h !== cabAntes) $('#cabecera').innerHTML = cabAntes = h; };
const pintar = html => { document.body.classList.toggle('jugando', ruta === 'jugar'); pantalla.innerHTML = html; scrollTo(0, 0); pantalla.focus({ preventScroll: true }); cabecera(); };
const volver = (r, t = 'Volver') => `<button class="salir" data-ir="${r}">${I_ATRAS}${t}</button>`;
const I_ATRAS = svg(24, 24, '<path d="M15 5l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>');
const icono = d => svg(24, 24, `<g fill="none" stroke="${T}" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round">${d}</g>`);
const ICONOS = {
  jugar: icono(`<path d="M8 5l11 7-11 7z" fill="${T}"/>`),
  cursos: icono('<path d="M12 4L2 9l10 5 10-5zM6 11v5q6 4 12 0v-5M22 9v6"/>'),
  progreso: icono('<path d="M5 20v-6M12 20V4M19 20v-9"/>'),
  repaso: icono('<path d="M4 12a8 8 0 118 8M4 12l-2-3M4 12l3-2.500"/>'),
  app: icono('<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>'),
  personaje: icono('<circle cx="12" cy="8" r="4"/><path d="M4 20q1-6 8-6t8 6"/>')
};
const barra = (n, max, que) => `<span class="medida" role="img" aria-label="${n} de ${max} ${que}"><i style="width:${max ? 100 * n / max : 0}%"></i></span>`;
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

const PANTALLAS = {
  entrada() {
    pintar(`<form class="entrada" id="alta"><h1>${yo.nombre ? 'Cambia tu personaje' : 'Recreo'}</h1>${yo.nombre ? '' : '<p>Salta por la rayuela acertando preguntas de clase. Elige quién vas a ser.</p>'}
      <div class="avatares" role="group" aria-label="Personaje">${Object.keys(CARAS).map(k => `<button type="button" data-avatar="${k}" aria-pressed="${k === yo.avatar}" aria-label="${NOMBRES_CARA[k]}">${cara(k)}</button>`).join('')}</div>
      <div><label for="apodo">Tu apodo</label><input id="apodo" maxlength="14" autocomplete="off" value="${esc(yo.nombre)}" placeholder="No pongas tu nombre real"></div>
      <div><button class="boton" type="submit">${yo.nombre ? 'Guardar' : 'Elegir mi curso'}</button></div></form>`);
  },
  menu() {
    if (hayVersion) return location.reload(); // hay una versión nueva ya descargada
    const e = yo.etapa, f = e ? fallosDe(e).length : 0, d = dominadas();
    if (e) cargar(e).catch(() => {});
    const op = (clase, datos, ic, t, sub) => `<button class="menu-op ${clase}" ${datos}><span class="ic">${ICONOS[ic]}</span><span><b>${t}</b><small>${sub}</small></span></button>`;
    pintar(`<div class="menu"><div class="portada">${PATIO.replace('<!--ficha-->', CARAS[yo.avatar] || CARAS.zorro)}</div><div><h1>¡Hola, ${esc(yo.nombre)}!</h1><div class="menu-ops">
      ${op('principal', `data-ir="${e ? 'patio' : 'cursos'}"`, 'jugar', 'Jugar', e ? CURSOS[e][2] : 'Elige primero tu curso')}
      ${op('', 'data-ir="cursos"', 'cursos', 'Cursos', 'Infantil, Primaria y ESO')}
      ${op('', 'data-ir="perfil"', 'progreso', 'Mi progreso', `${plural(estrellas(), 'estrella', 'estrellas')} y ${plural(d, 'materia dominada', 'materias dominadas')}`)}
      ${f ? op('', 'data-repaso="1"', 'repaso', 'Repasar fallos', plural(f, 'pregunta pendiente', 'preguntas pendientes')) : ''}
      ${op('', 'data-ir="entrada"', 'personaje', 'Mi personaje', 'Cambia la cara o el apodo')}
      ${esApp() ? '' : op('', aviso ? 'id="instalar"' : 'data-ir="app"', 'app', 'Descargar la app', 'En el móvil, la tableta o el ordenador')}</div></div></div>`);
  },
  app() {
    const PASOS = {
      ios: ['iPhone y iPad', ['Abre recreo-tau.vercel.app en Safari.', 'Toca el botón Compartir (el cuadrado con una flecha hacia arriba).', 'Elige «Añadir a pantalla de inicio» y toca «Añadir».'], 'La app puede empezar de cero, sin el progreso que ya tengas en Safari.'],
      android: ['Android', ['Abre recreo-tau.vercel.app en Chrome.', 'Toca el menú de los tres puntos.', 'Elige «Instalar aplicación» o «Añadir a pantalla de inicio».']],
      pc: ['Ordenador', ['Abre recreo-tau.vercel.app en Chrome o Edge.', 'Pulsa el icono de instalar, a la derecha de la barra de direcciones.', 'Confirma con «Instalar».'], 'En un Mac también puedes usar Safari: menú Archivo, «Añadir al Dock».']
    };
    const ua = navigator.userAgent, mio = /iPhone|iPad|iPod/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(ua) ? 'android' : 'pc';
    const lista = ([, p, nota]) => `<ol>${p.map(x => `<li>${x}</li>`).join('')}</ol>${nota ? `<p class="nota">${nota}</p>` : ''}`;
    pintar(`<div class="app">${volver('menu', 'Menú')}<div class="ficha-app"><img src="icono-192.png" alt=""><div><h1>Descargar la app</h1><p>Se abre como cualquier otra, con su icono, y funciona sin conexión.</p></div></div>
      ${esApp() ? '<p>Ya estás usando la app.</p>' : aviso ? '<div><button class="boton" id="instalar">Instalar ahora</button></div>' : `<div class="pasos"><h2>${PASOS[mio][0]}</h2>${lista(PASOS[mio])}</div>`}
      ${Object.keys(PASOS).filter(k => k !== mio).map(k => `<details><summary>${PASOS[k][0]}</summary>${lista(PASOS[k])}</details>`).join('')}</div>`);
  },
  cursos() {
    pintar(`<div class="tope">${volver('menu')}<h1>Elige tu curso</h1></div>${Object.entries(ETAPAS).map(([et, sub]) => `<section class="etapa ${et.toLowerCase()}"><h2>${et}</h2><p>${sub}</p><div class="cursos">${Object.entries(CURSOS).filter(c => c[1][0] === et).map(([k, c]) => { const r = resumen(k); return `<button class="curso" data-etapa="${k}" aria-pressed="${k === yo.etapa}" aria-label="${c[2]}, ${c[3]}. ${r.est} de ${r.max} estrellas"><span class="num">${c[1]}${et === 'Infantil' ? '<i>años</i>' : ''}</span><small>${c[3]}</small><span class="est">${estrella(true)}${r.est}<em>/${r.max}</em></span></button>`; }).join('')}</div></section>`).join('')}`);
  },
  patio() {
    if (!yo.etapa) return ir('cursos');
    cargar(yo.etapa).catch(() => {});
    const f = fallosDe(yo.etapa).length, mini = sinLeer(yo.etapa);
    const sinVoz = !hayVoz || (speechSynthesis.getVoices().length && !speechSynthesis.getVoices().some(v => v.lang.startsWith('es')));
    const zona = (a, dibujo, nombre, est) => `<button class="zona" data-asig="${a}">${dibujo}<span class="pie">${nombre}${est}</span></button>`;
    pintar(`<div class="tope">${volver('menu', 'Menú')}<h1>${CURSOS[yo.etapa][2]}</h1><button class="salir" data-ir="cursos" aria-label="Cambiar de curso">Cambiar</button></div>${mini ? `<p class="adulto">Se juega sin leer: ${sinVoz ? 'este navegador no puede hablar en español, así que un mayor tiene que leer las preguntas' : hablaSola() ? 'el juego dice cada pregunta en voz alta y se responde tocando un dibujo' : 'activa el sonido y la voz arriba para que el juego diga las preguntas'}.</p>` : ''}<div class="patio">${mini
      ? Object.entries(ZONAS).map(([a, [n, d]]) => zona(a, verDibujo(d).replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"'), nombreDe(yo.etapa, a), tres(estrellasDe(nivelDe(clave(yo.etapa, a), 0).mejor)))).join('')
      : ASIG.map(a => { const h = superados(yo.etapa, a); return zona(a, ESCENAS[a], nombreDe(yo.etapa, a), `<span class="est" role="img" aria-label="${h} de 3 niveles superados">${h}/3</span>`); }).join('')}</div>
      ${f ? `<div class="repaso"><div><h2>Repasa tus fallos</h2><p>${f === 1 ? 'Tienes 1 pregunta' : `Tienes ${f} preguntas`} para volver a intentar.</p></div><button class="boton" data-repaso="1">Repasar</button></div>` : ''}`);
  },
  asignatura() {
    const k = clave(yo.etapa, actual), niveles = nivelesDe(yo.etapa, actual);
    if (niveles.some(n => n.ids.some(conMapa))) bajar('mapas').catch(() => {}); // se adelanta mientras se elige nivel
    pintar(`<div class="dentro">${ESCENAS[actual]}<div>${volver('patio', CURSOS[yo.etapa][2])}<h1>${nombreDe(yo.etapa, actual)}</h1><p>Acierta ${MINIMO} de 10 para abrir el siguiente nivel. Con 2 estrellas en los tres, dominas la materia.</p><div class="niveles">` + niveles.map((n, i) => {
      const d = nivelDe(k, i), ok = abierto(k, i), vistas = n.ids.filter(id => vistasDe(id[0], id[1])[id[2]]).length;
      return `<button class="nivel" data-nivel="${i}" ${ok ? '' : 'disabled'}><span class="num">${i + 1}</span><span><h3>${n.nombre}</h3><small>${!ok ? 'Supera antes el nivel ' + i : d.veces ? `Tu mejor resultado: ${d.mejor} de 10. Has visto ${vistas} de ${n.ids.length} preguntas` : `${n.ids.length} preguntas. Sin jugar todavía`}</small></span>${ok ? tres(estrellasDe(d.mejor)) : ''}</button>`;
    }).join('') + '</div></div></div>');
  },
  jugar() { pregunta(); },
  perfil() {
    if (!CURSOS[visto]) visto = yo.etapa || 'p1';
    const pc = yo.respuestas ? Math.round(100 * yo.aciertos / yo.respuestas) : 0, tab = (k, t) => `<button type="button" data-vista="${k}" aria-pressed="${k === vista}">${t}</button>`;
    const VISTAS = {
      materias() {
        const r = resumen(visto);
        return `<div class="tope"><h2>${CURSOS[visto][2]}</h2><p>${r.dom} de ${r.materias} materias dominadas</p></div><div class="materias">${zonasDe(visto).map(a => {
          const l = estrellasEn(visto, a), n = suma(l), max = l.length * 3, sup = superados(visto, a), jugada = l.some((_, i) => nivelDe(clave(visto, a), i).veces), dom = dominada(visto, a);
          return `<button class="materia${dom ? ' dom' : ''}" data-asig="${a}" data-de="${visto}">${sinLeer(visto) ? verDibujo(ZONAS[a][1]) : ESCENAS[a]}<span><b>${nombreDe(visto, a)}</b><em>${dom ? 'Dominada' : sup === l.length ? 'Superada' : jugada ? 'En marcha' : 'Sin empezar'}</em>${barra(n, max, 'estrellas')}<small>${n} de ${max} estrellas</small></span></button>`;
        }).join('')}</div><p class="nota">Dominas una materia con 2 estrellas o más en ${sinLeer(visto) ? 'su juego' : 'sus tres niveles'}.</p>`;
      },
      cursos: () => `<div class="filas">${Object.entries(CURSOS).map(([k, c]) => { const r = resumen(k); return `<button class="fila-curso" data-ver="${k}"><b>${c[2]}</b>${barra(r.est, r.max, 'estrellas')}<span class="est">${estrella(true)}${r.est}/${r.max}</span><small>${r.dom} de ${r.materias} materias dominadas</small></button>`; }).join('')}</div>`,
      logros: () => `<h2>${yo.logros.length} de ${LOGROS.length} logros</h2><ul class="logros">${LOGROS.map(l => { const si = yo.logros.includes(l[0]); return `<li class="${si ? 'si' : ''}">${medalla(si)}<div><b>${l[1]}</b><span>${l[2]}${si ? '. ¡Conseguido!' : ''}</span></div></li>`; }).join('')}</ul>`
    };
    pintar(`${volver('menu', 'Menú')}<div class="quien">${cara(yo.avatar)}<div><h1>${esc(yo.nombre)}</h1><button class="salir" data-ir="entrada">Cambiar personaje o apodo</button></div></div>
      <div class="cifras"><div><b>${estrellas()}</b>${estrellas() === 1 ? 'estrella' : 'estrellas'}</div><div><b>${dominadas()}</b>${dominadas() === 1 ? 'materia dominada' : 'materias dominadas'}</div><div><b>${hechos()}</b>${hechos() === 1 ? 'nivel superado' : 'niveles superados'}</div><div><b>${yo.respuestas ? pc + '\u00a0%' : '–'}</b>de aciertos</div><div><b>${yo.mejorRacha}</b>mejor racha</div><div><b>${tiempo(yo.segundos)}</b>jugando</div></div>
      <div class="etapas" role="group" aria-label="Qué ver">${tab('materias', 'Materias')}${tab('cursos', 'Cursos')}${tab('logros', 'Logros')}</div>
      <div class="vista">${VISTAS[vista]()}</div>
      <p class="nota">Tu progreso se guarda solo en este dispositivo. Los mapas usan datos del ${esTienda ? 'Instituto Geográfico Nacional' : '<a style="color:inherit" href="https://www.ign.es">Instituto Geográfico Nacional</a>'} (CC BY 4.0) y de Natural Earth. <a style="color:inherit" href="privacidad.html">Privacidad</a></p>`);
  }
};
// Los mapas pesan más que todo lo demás junto, así que solo se bajan con las preguntas que los usan.
const conMapa = id => { const q = leer(...id); return q && [q.img, ...(q.imgs || [])].some(d => /^(ccaa|rio|mundo|eu)(:|[A-Z]|$)/.test(d || '')); };
// Espera a que esté lo que hace falta. Casi siempre ya lo está, porque se pide al abrir el menú.
const esperar = (promesa, f) => {
  const e = yo.etapa; document.body.classList.add('cargando');
  promesa.then(() => { if (yo.etapa === e) f(); }, () => { $('#aviso').textContent = 'No se han podido cargar las preguntas.'; if (!$('.fallo')) pantalla.insertAdjacentHTML('afterbegin', '<p class="fallo">No se han podido cargar las preguntas. Comprueba la conexión y vuelve a tocar.</p>'); }).finally(() => document.body.classList.remove('cargando'));
};
const conPreguntas = f => listas[yo.etapa] ? f() : esperar(cargar(yo.etapa), f);
const conMapas = (ids, f) => typeof MAPAS === 'undefined' && ids.some(conMapa) ? esperar(bajar('mapas'), f) : f();
// Cada pantalla se apunta en el historial para que el botón «atrás» del móvil vuelva a la anterior y no cierre el juego.
const ir = (r, apuntar = true) => { callar(); if (apuntar) try { history[ruta === r && r !== 'jugar' ? 'replaceState' : 'pushState']({ r }, ''); } catch {} if (r !== 'jugar') partida = null; ruta = r; if (!panel.hidden) abrirPanel(false); PANTALLAS[r](); };
addEventListener('popstate', e => { let r = e.state?.r; if (r === 'jugar') r = 'asignatura'; if (!PANTALLAS[r]) r = 'menu'; if (r === 'asignatura' && (!listas[yo.etapa] || sinLeer(yo.etapa))) r = 'patio'; ir(yo.nombre ? r : 'entrada', false); });

// ---------- Partida ----------
// partida.items = [{ id: [clave, nivel, pregunta], orden: [...] }]
const CASILLAS = [[0, .5], [1, .5], [2, .5], [3, 0], [3, 1], [4, .5], [5, 0], [5, 1], [6, .5], [7, .5]];
const rayuela = () => svg(esMini(partida.items[0].id[0]) ? 212 : 412, 104, CASILLAS.slice(0, partida.items.length).map(([c, f], i) => { const r = partida.res[i], x = 6 + c * 50, y = 2 + f * 50; return `<rect x="${x}" y="${y}" width="50" height="50" fill="${r === true ? '#ffd034' : r === false ? '#f2643d' : '#1847aa'}" stroke="#fff" stroke-width="4"/><text x="${x + 25}" y="${y + 34}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="25" fill="${r === undefined ? '#fff' : T}">${i + 1}</text>`; }).join('') + `<g class="ficha" style="transform:translate(${CASILLAS[partida.i][0] * 50 + 10}px,${CASILLAS[partida.i][1] * 50 + 6}px)"><g class="salto"><g transform="scale(.42)">${CARAS[yo.avatar]}</g></g></g>`, `Pregunta ${partida.i + 1} de ${partida.items.length}`).replace('<svg', '<svg class="rayuela"');
const item = id => { const q = leer(...id), n = [...(q.o || q.imgs).keys()]; return { id, orden: q.orden ? n : barajar(n) }; };
const nueva = (titulo, ids, extra) => { partida = { titulo, i: 0, res: [], dada: null, items: ids.map(item), ...extra }; ir('jugar'); };
// yo.vistas['clave/nivel'][i] = veces que ha salido la pregunta i. Quien jugó antes de esto ya vio las 10 primeras.
const vistasDe = (k, n) => yo.vistas[k + '/' + n] ||= nivelDe(k, n).veces ? Array(10).fill(1) : [];
const empezar = n => {
  const k = clave(yo.etapa, actual), { nombre, ids: todas } = nivelesDe(yo.etapa, actual)[n], v = id => vistasDe(id[0], id[1])[id[2]] || 0;
  const ids = barajar(barajar(todas).sort((a, b) => v(a) - v(b)).slice(0, esMini(k) ? 5 : 10));
  conMapas(ids, () => nueva(nombreDe(yo.etapa, actual) + (esMini(k) ? '' : ': ' + nombre), ids, { k, nivel: n }));
};
const repasar = () => { const ids = barajar(fallosDe(yo.etapa).map(f => { const p = f.split('/'); return [p[0], +p[1], +p[2]]; }).filter(id => leer(...id))).slice(0, sinLeer(yo.etapa) ? 5 : 10); if (ids.length) conMapas(ids, () => nueva('Repaso de fallos', ids, { repaso: true })); else { const e = fallosDe(yo.etapa); yo.fallos = yo.fallos.filter(f => !e.includes(f)); guardar(); ir('patio'); } };

const explicacion = q => { const ok = partida.dada === q.bien, mini = esMini(partida.items[partida.i].id[0]); return `<div class="expl"><div><b>${ok ? (yo.racha > 2 && !mini ? `¡Bien! ${yo.racha} seguidas` : '¡Bien!') : mini ? 'Mira, es este' : 'Casi'}</b>${esc(q.x)}</div><button class="boton" id="seguir">${partida.i < partida.items.length - 1 ? 'Siguiente' : 'Ver resultado'}</button></div>`; };
// Al responder solo se cambia lo necesario: los dibujos y el resto de la pantalla no se vuelven a crear.
const corregir = q => {
  const d = partida.dada, i = partida.i, casilla = document.querySelectorAll('.rayuela rect')[i];
  document.querySelectorAll('.op').forEach(b => { const k = +b.dataset.op; b.disabled = true; if (k === q.bien || k === d) { b.classList.add(k === q.bien ? 'ok' : 'no'); b.insertAdjacentHTML('beforeend', `<span class="marca-r">${k === q.bien ? 'Correcta' : 'Tu respuesta'}</span>`); } });
  if (casilla) { casilla.setAttribute('fill', partida.res[i] ? '#ffd034' : '#f2643d'); casilla.nextElementSibling.setAttribute('fill', T); }
  const h = $('.hueco'); if (h) h.textContent = q.o?.[q.bien] ?? '';
  $('.juego').classList.remove('nueva'); $('.carta').insertAdjacentHTML('beforeend', explicacion(q));
  if (esMini(partida.items[i].id[0]) && hablaSola()) leerPregunta();
};
const pregunta = () => {
  const it = partida.items[partida.i], q = leer(...it.id), bien = q.bien, cortas = q.o && q.o.every(o => o.length < 9), d = partida.dada, mini = esMini(it.id[0]), peque = mini || (it.id[0].startsWith('p-') && it.id[1] === 0);
  const marca = k => d === null ? '' : k === bien ? '<span class="marca-r">Correcta</span>' : k === d ? '<span class="marca-r">Tu respuesta</span>' : '';
  const clase = k => d === null ? '' : k === bien ? ' ok' : k === d ? ' no' : '';
  const titulo = esc(q.p).replace(/ (€|%)/g, '\u00a0$1').replace('___', `<span class="hueco">${d === null ? '<span aria-label="hueco">&nbsp;</span>' : esc(q.o?.[bien] ?? '')}</span>`);
  pintar(`<div class="juego${peque ? ' peque' : ''}${mini ? ' mini' : ''}${d === null ? ' nueva' : ''}"><div class="arriba"><button class="salir" data-ir="${partida.repaso || mini ? 'patio' : 'asignatura'}">Salir</button><span>${partida.titulo}</span></div>${rayuela()}
    <div class="carta${q.img || q.g ? ' con-lamina' : ''}"><div class="titulo"><h2>${titulo}</h2>${hayVoz ? `<button class="voz" id="voz" aria-label="${q.en ? 'Escuchar en inglés' : 'Leer en voz alta'}">${I_VOZ}</button>` : ''}</div>${q.img ? `<div class="lamina">${verDibujo(q.img)}</div>` : q.g ? `<div class="lamina">${grafica(q.g)}</div>` : ''}
    <div class="ops${q.imgs ? ' imgs' : cortas ? ' cortas' : ''}">${it.orden.map((k, v) => `<button class="op${q.imgs ? ' img' : ''}${clase(k)}" data-op="${k}" ${d === null ? '' : 'disabled'}><kbd>${v + 1}</kbd>${q.imgs ? verDibujo(q.imgs[k]) : `<span>${esc(q.o[k])}</span>`}${marca(k)}</button>`).join('')}</div>
    ${d === null ? '' : explicacion(q)}</div></div>`);
  if (d === null && partida.i && !EFECTOS.calma.matches) { // la ficha salta desde la casilla anterior
    const g = $('.ficha'), hasta = g.style.transform, [c, f] = CASILLAS[partida.i - 1];
    g.style.transition = 'none'; g.style.transform = `translate(${c * 50 + 10}px,${f * 50 + 6}px)`; g.getBoundingClientRect(); g.style.transition = ''; g.style.transform = hasta; $('.salto').classList.add('ya');
  }
  if (mini && hablaSola()) leerPregunta();
};
const responder = k => {
  if (!partida || partida.dada !== null) return;
  const { id } = partida.items[partida.i], q = leer(...id), ok = k === q.bien, f = id.join('/');
  partida.dada = k; partida.res[partida.i] = ok;
  const e = cursoDe(id), c = yo.asig[clave(e, materia(id[0]))] ||= [0, 0]; c[1]++; yo.respuestas++;
  const v = vistasDe(id[0], id[1]); v[id[2]] = (v[id[2]] || 0) + 1;
  if (ok) { c[0]++; yo.aciertos++; yo.racha++; yo.mejorRacha = Math.max(yo.mejorRacha, yo.racha); if (partida.repaso) yo.repasadas++; yo.fallos = yo.fallos.filter(x => x !== f); }
  else { yo.racha = 0; if (!yo.fallos.includes(f)) yo.fallos.push(f); }
  callar(); guardar(); sonar(ok ? [[523, 0, .14], [784, .1, .24]] : esMini(id[0]) ? [] : [[233, 0, .22]]); corregir(q);
  if (!(esMini(id[0]) && hablaSola())) $('#aviso').textContent = (ok ? 'Correcto. ' : 'Incorrecto. ') + q.x;
  const s = $('#seguir'); s.focus({ preventScroll: true }); s.scrollIntoView({ block: 'nearest' });
  if (ok) EFECTOS.estallar($('.op.ok'), yo.racha > 4 ? 44 : 24);
};
const lograda = (si, m) => si ? `<div class="nuevo dorado">${medalla(true)}<div><b>¡Dominas ${nombreDe(yo.etapa, m)}!</b><br>${CURSOS[yo.etapa][2]}</div></div>` : '';
const premios = l => l.map(l => `<div class="nuevo">${medalla(true)}<div><b>Logro: ${l[1]}</b><br>${l[2]}</div></div>`).join('');
const seguir = () => {
  callar();
  if (partida.i < partida.items.length - 1) { partida.i++; partida.dada = null; $('#aviso').textContent = ''; pregunta(); return; }
  const c = partida.res.filter(Boolean).length, total = partida.items.length, { k, nivel: n, repaso } = partida, mini = esMini(partida.items[0].id[0]);
  const nota = Math.round(c * 10 / total); // las partidas cortas de Infantil se guardan también sobre 10
  let e = 0; const m = !repaso && materia(k), yaDominada = m && dominada(yo.etapa, m);
  if (!repaso) { const a = nivelDe(k, n); yo.niveles[k + '-' + n] = { mejor: Math.max(a.mejor, nota), veces: a.veces + 1, mejoro: a.mejoro || (a.veces > 0 && nota > a.mejor) }; e = estrellasDe(nota); }
  yo.partidas++;
  const nuevos = revisarLogros(); guardar(); partida = null; ruta = 'fin'; const gana = lograda(m && !yaDominada && dominada(yo.etapa, m), m);
  if (e > 0) EFECTOS.fiesta();
  if (e || nuevos.length) sonar([[523, 0, .16], [659, .12, .16], [784, .24, .16], [1047, .36, .4]]);
  const cab = `<div class="fin"><div style="width:120px">${cara(yo.avatar)}</div><h1>${c} de ${total}</h1>`;
  if (mini && hablaSola()) decir(c ? `¡Muy bien! Has acertado ${c} de ${total}.` : '¡Muy bien! Vamos a jugar otra vez.', 'es-ES');
  if (repaso) { const f = fallosDe(yo.etapa).length; pintar(cab + `<p>${f ? `Te ${f === 1 ? 'queda 1 pregunta' : `quedan ${f} preguntas`} por repasar.` : 'Ya no te queda ningún fallo por repasar.'}</p>${premios(nuevos)}<div class="fila">${f ? '<button class="boton" data-repaso="1">Seguir repasando</button>' : ''}<button class="boton blanco" data-ir="patio">Volver al patio</button></div></div>`); return; }
  if (mini) { pintar(cab + `${tres(e)}${gana}${premios(nuevos)}<div class="fila"><button class="boton" data-nivel="0">Jugar otra vez</button><button class="boton blanco" data-ir="patio">Otro juego</button></div></div>`); return; }
  const hay = n < 2 && abierto(k, n + 1);
  pintar(cab + `${tres(e)}<p>${e === 3 ? 'Pleno. No has fallado ninguna.' : e ? 'Nivel superado. Con ' + (e === 1 ? '8 aciertos tienes 2 estrellas.' : '10 aciertos tienes las 3 estrellas.') : 'Te han faltado ' + (MINIMO - c) + (MINIMO - c === 1 ? ' acierto' : ' aciertos') + ' para superarlo. Repasa tus fallos y vuelve a probar.'}</p>
    ${gana}${premios(nuevos)}<div class="fila">${hay ? `<button class="boton" data-nivel="${n + 1}">Nivel ${n + 2}</button>` : ''}<button class="boton blanco" data-nivel="${n}">Jugar otra vez</button><button class="boton blanco" data-ir="patio">Otra asignatura</button></div></div>`);
};

// ---------- Eventos ----------
document.addEventListener('click', e => {
  if (!panel.hidden && !e.target.closest('#panel,#sonido')) abrirPanel(false);
  if (hayMusica() && !e.target.closest('.son,#panel')) EFECTOS.musica(true); // los navegadores solo dejan sonar tras el primer toque
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.ir) { if (d.ir === 'perfil') { visto = yo.etapa; vista = 'materias'; } ir(d.ir); }
  else if (d.asig) { if (d.de) { yo.etapa = d.de; guardar(); } conPreguntas(() => { actual = d.asig; if (sinLeer(yo.etapa)) empezar(0); else ir('asignatura'); }); }
  else if (d.nivel) conPreguntas(() => empezar(+d.nivel));
  else if (d.repaso) conPreguntas(repasar);
  else if (d.op) responder(+d.op);
  else if (b.id === 'seguir') seguir();
  else if (b.id === 'voz') leerPregunta();
  else if (b.id === 'sonido') abrirPanel(panel.hidden);
  else if (b.id === 'silencio') { yo.sonido = !yo.sonido; guardar(); if (!yo.sonido) callar(); EFECTOS.musica(hayMusica()); cabecera(); abrirPanel(true); sonar([[523, 0, .14]]); }
  else if (b.id === 'instalar') instalar();
  else if (d.etapa) { yo.etapa = d.etapa; guardar(); ir('patio'); }
  else if (d.vista) { vista = d.vista; const y = scrollY; PANTALLAS.perfil(); scrollTo(0, y); $(`[data-vista=${vista}]`).focus({ preventScroll: true }); }
  else if (d.ver) { visto = d.ver; vista = 'materias'; PANTALLAS.perfil(); $('.vista').scrollIntoView({ block: 'nearest' }); }
  else if (d.avatar) document.querySelectorAll('[data-avatar]').forEach(x => x.setAttribute('aria-pressed', x === b));
});
// Reguladores: el cambio se oye mientras se mueve. Mover uno con todo silenciado vuelve a encender el sonido.
document.addEventListener('input', e => {
  const k = e.target.dataset?.vol; if (!k) return;
  yo.vol[k] = +e.target.value; e.target.style.setProperty('--v', yo.vol[k] + '%'); e.target.closest('.mando').querySelector('output').textContent = yo.vol[k];
  if (!yo.sonido) { yo.sonido = true; cabecera(); panel.classList.remove('mudo'); const b = $('#silencio'); b.textContent = 'Silenciar todo'; b.classList.add('blanco'); b.setAttribute('aria-pressed', false); }
  volumenes(); EFECTOS.musica(hayMusica());
});
document.addEventListener('change', e => { const k = e.target.dataset?.vol; if (!k) return; guardar(); if (k === 'efectos') sonar([[523, 0, .14], [784, .1, .24]]); if (k === 'voz' && hayVoz) { callar(); if (yo.vol.voz) decir('Así se oye mi voz.', 'es-ES'); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { abrirPanel(false); $('#sonido')?.focus(); } });
document.addEventListener('submit', e => { e.preventDefault(); yo.avatar = $('.avatares [aria-pressed=true]').dataset.avatar; yo.nombre = $('#apodo').value.trim() || NOMBRES_CARA[yo.avatar]; guardar(); ir(yo.etapa ? 'menu' : 'cursos'); });
addEventListener('keydown', e => { if (ruta === 'jugar' && /^[1-4]$/.test(e.key) && !e.repeat) document.querySelectorAll('.op')[e.key - 1]?.click(); });
if (hayVoz) speechSynthesis.getVoices(); // algunas máquinas cargan las voces tarde

// Si la página se actualiza a mitad de un nivel, se recupera la partida.
const arrancar = async d => {
  if (yo.nombre && d?.partida && yo.etapa) try { await cargar(yo.etapa); if (d.partida.items.some(i => conMapa(i.id))) await bajar('mapas'); } catch { d = null; }
  if (yo.nombre && d?.partida?.items?.every(i => leer(...i.id))) { partida = d.partida; actual = d.actual || actual; ruta = 'jugar'; pregunta(); } else { ruta = yo.nombre ? 'menu' : 'entrada'; ir(ruta); }
};
// Copia en el dispositivo: el juego abre al momento y funciona sin conexión. Si llega una versión nueva, se cambia al estar en el menú.
let hayVersion = false;
// ---------- App instalable ----------
addEventListener('beforeinstallprompt', e => { e.preventDefault(); aviso = e; if (ruta === 'app' || ruta === 'menu') PANTALLAS[ruta](); });
addEventListener('appinstalled', () => { aviso = null; bajarTodo(); if (ruta === 'app') ir('menu'); });
// La app guarda todos los cursos para poder jugar sin conexión.
const bajarTodo = async () => { try { await navigator.serviceWorker.ready; for (const f of [...Object.keys(CURSOS).map(c => 'datos/' + c), 'mapas']) await fetch(f + '.js'); } catch {} };
if (!esTienda && esApp() && 'serviceWorker' in navigator) addEventListener('load', () => setTimeout(bajarTodo, 3000));
if (!esTienda && 'serviceWorker' in navigator && self === top && /^https?:$/.test(location.protocol)) {
  const habia = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!habia) return; if (ruta === 'menu') location.reload(); else hayVersion = true; });
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ partida, actual }));
hot?.ready ? hot.ready(arrancar) : arrancar(hot?.data);
}
