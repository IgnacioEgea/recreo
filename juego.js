{
const CLAVE = 'recreo-v1', MINIMO = 6;
const $ = s => document.querySelector(s), pantalla = $('#pantalla');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const barajar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const estrellasDe = n => n === 10 ? 3 : n >= 8 ? 2 : n >= MINIMO ? 1 : 0;

// Infantil tiene sus propias zonas, con un solo nivel, y partidas de 5 preguntas que se juegan sin leer.
const ZONAS = { animales: ['Animales', 'vaca'], contar: ['Contar', 'varios:3:estrella'], formas: ['Colores y formas', 'globo:#d6263b'], palabras: ['Palabras', 'tambor'], cuerpo: ['Yo y mi día', 'nina'], ingles: ['Inglés', 'pato'] };
const sinLeer = e => e.startsWith('infantil');
const nombreDe = (e, a) => sinLeer(e) ? (e === 'infantil5' && a === 'palabras' ? 'Letras y palabras' : ZONAS[a][0]) : ALIAS[e + '/' + a] || NOMBRE_MATERIA[a];
const esIngles = e => e.startsWith('en'); // los cursos de inglés del B1 al profesional
const esMini = k => /^[ij]-/.test(k);
// Clave de una asignatura al guardar: 'lengua' en 1º de ESO, 's-lengua' en 2º de ESO, 'p3-lengua' en 3º de Primaria, 'i-contar' en 4 años, 'j-contar' en 5 años y 'xbach1.fisica' desde 3º de ESO.
const PREFIJO = { infantil: 'i-', infantil5: 'j-', eso: '', eso2: 's-' };
const clave = (e, a) => (/^p\d$/.test(e) ? e + '-' : PREFIJO[e] ?? bancoDe(e) + '.') + a;
// Los id de pregunta de Primaria usan 'p-' y la posición en el banco, que reúne los dos cursos de cada ciclo. Los de los bancos nuevos llevan un punto: 'xp3.lengua'.
const deClave = k => k.includes('.') ? k.split('.') : k.startsWith('p-') ? ['primaria', k.slice(2)] : esMini(k) ? [k[0] === 'i' ? 'infantil' : 'infantil5', k.slice(2)] : k.startsWith('s-') ? ['eso2', k.slice(2)] : ['eso', k];
const leer = (k, n, i) => { const [e, a] = deClave(k), q = BANCO[e]?.[a]?.[n]?.q[i]; return q && { p: q[0], o: q[1], x: q[2], bien: 0, ...q[3] }; };
const zonasDe = e => sinLeer(e) ? Object.keys(ZONAS) : PLAN[e];
const cuantos = e => sinLeer(e) ? 1 : 3; // niveles de cada materia
const TERCIOS = ids => [0, 1, 2].map(l => ids.filter((_, j) => j % 3 === l));
// Niveles de una materia, con los id de sus preguntas: las del banco antiguo, si lo hay, y las del nuevo.
const nivelesDe = (e, a) => {
  if (sinLeer(e)) return BANCO[e][a].map((n, i) => ({ nombre: n.nombre, ids: n.q.map((_, j) => [clave(e, a), i, j]) }));
  const nuevo = BANCO[bancoDe(e)]?.[a] || [], sep = SEPARADAS[e + '/' + a], viejo = BANCO[e]?.[a]; let base = [[], [], []], nombres = nuevo.map(n => n.nombre);
  if (/^p/.test(e)) { const n = Math.floor((e[1] - 1) / 2); base = TERCIOS(Object.keys(BANCO.primaria[a][n].q).map(j => ['p-' + a, n, +j]).filter(id => cursoDe(id) === e)); nombres = ['Nivel 1', 'Nivel 2', 'Nivel 3']; }
  else if (sep) { const ids = sep.slice(1).flatMap(([n, d, h]) => BANCO[e][sep[0]][n].q.map((_, j) => [PREFIJO[e] + sep[0], n, j]).filter(id => id[2] >= d && id[2] <= h)), t = Math.ceil(ids.length / 3); base = [0, 1, 2].map(l => ids.slice(l * t, l * t + t)); }
  else if (viejo) { base = viejo.map((n, i) => n.q.map((_, j) => [clave(e, a), i, j])); nombres = viejo.map(n => n.nombre); }
  return [0, 1, 2].map(l => ({ nombre: nombres[l] || 'Nivel ' + (l + 1), ids: [...base[l], ...(nuevo[l]?.q || []).map((_, j) => [bancoDe(e) + '.' + a, l, j])] }));
};

// ---------- Datos guardados en el navegador ----------
let yo = { nombre: '', avatar: 'zorro', etapa: '', sonido: true, musica: null, segundos: 0, aciertos: 0, respuestas: 0, racha: 0, mejorRacha: 0, partidas: 0, repasadas: 0, niveles: {}, logros: [], fallos: [], vistas: {}, asig: null };
try { yo = { ...yo, ...JSON.parse(localStorage.getItem(CLAVE) || '{}') }; } catch {}
if (yo.nombre && !yo.etapa) yo.etapa = 'eso'; // partidas de la primera versión, que solo tenía Naturales de ESO
yo.musica ??= yo.sonido; // quien ya tenía el juego en silencio sigue en silencio
yo.asig ||= yo.respuestas ? { naturales: [yo.aciertos, yo.respuestas] } : {};
// Antes Primaria tenía un nivel por cada dos cursos. Sus estrellas pasan al primer curso de los dos y hay que elegir curso.
for (const a of PLAN.p1) for (const n of [0, 1, 2]) { const k = `p-${a}-${n}`, v = yo.niveles[k]; if (v) { yo.vistas[`p-${a}/${n}`] ||= v.veces ? Array(10).fill(1) : []; yo.niveles[`p${n * 2 + 1}-${a}-0`] ||= v; delete yo.niveles[k]; } }
for (const k in HEREDA) if (yo.niveles[HEREDA[k]] && !yo.niveles[k]) yo.niveles[k] = { ...yo.niveles[HEREDA[k]] };
for (const k in yo.niveles) if (/^(s-)?naturales-/.test(k)) delete yo.niveles[k]; // ya se han repartido entre las materias nuevas
if (!CURSOS[yo.etapa]) yo.etapa = '';
// Lo que toca repasar: lo fallado que aún no se ha corregido y lo que vuelve hoy para no olvidarlo.
const fallosDe = e => [...new Set([...yo.fallos, ...DIARIO.tocan(yo)])].filter(f => esDe(f.split('/'), e));
// Materia de una pregunta tal como se ve en el curso (las antiguas Naturales de 1º y 2º de ESO se repartieron en dos).
const materiaDe = ([k, n, i]) => { const [e, a] = deClave(k), m = Object.entries(SEPARADAS).find(([c, v]) => c.startsWith(e + '/') && v[0] === a && v.slice(1).some(([x, d, h]) => x === +n && i >= d && i <= h)); return m ? m[0].split('/')[1] : a; };
// Volumen de 0 a 100 de cada cosa. yo.sonido es el interruptor general: si está apagado no suena nada.
yo.vol = { musica: yo.musica ? 60 : 0, efectos: 80, voz: 100, ...yo.vol };
if (yo.voz !== 'hombre') yo.voz = 'mujer';
yo.idioma ||= !yo.nombre && /^(ca|eu|gl)/.exec(navigator.language)?.[0] || 'es';
// Cada palabra del nombre empieza en mayúscula, se escriba como se escriba.
const conMayuscula = t => t.replace(/(^|[\s-])(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase());
yo.nombre = conMayuscula(yo.nombre);
// Dos diseños: el patio, para los pequeños, y uno más sobrio para mayores. Manda lo que se elija en el perfil; si no, la edad; y si no hay edad, el curso.
const MAYORES = /^(eso|bach|en)/, joven = () => yo.estilo ? yo.estilo === 'joven' : yo.edad ? yo.edad >= 12 : MAYORES.test(yo.etapa);
const vestir = (si = joven()) => { document.documentElement.classList.toggle('joven', si); $('meta[name=theme-color]').content = si ? '#14132a' : '#1847aa'; EFECTOS.tema(si ? 'joven' : 'nino', yo.cancion?.[si ? 'joven' : 'nino'] || 0); };
let guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(yo)); } catch {} };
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
const cadaMateria = f => Object.keys(CURSOS).some(e => !sinLeer(e) && PLAN[e].some(a => f(e, a)));

const materia = k => k.replace(/^((p\d?|[ijs])-|x\w+\.)/, '');
const LOGROS = [
  ['primero', 'Primer salto', 'Supera tu primer nivel', () => hechos() >= 1],
  ['racha5', 'En racha', 'Acierta 5 preguntas seguidas', () => yo.mejorRacha >= 5],
  ['racha10', 'Imparable', 'Acierta 10 preguntas seguidas', () => yo.mejorRacha >= 10],
  ['racha25', 'De carrerilla', 'Acierta 25 preguntas seguidas', () => yo.mejorRacha >= 25],
  ['perfecto', 'Nivel perfecto', 'Consigue 3 estrellas en un nivel', () => Object.values(yo.niveles).some(v => v.mejor === 10)],
  ['mejora', 'A la segunda', 'Repite un nivel y mejora tu resultado', () => Object.values(yo.niveles).some(v => v.mejoro)],
  ['repaso', 'Borrón y cuenta nueva', 'Corrige 10 fallos en el repaso', () => yo.repasadas >= 10],
  ['todas', 'Mochila llena', 'Prueba 6 asignaturas', () => [false, true].some(m => new Set(Object.keys(yo.asig).filter(k => esMini(k) === m).map(materia)).size >= 6)],
  ['asignatura', 'Asignatura completa', 'Supera los 3 niveles de una asignatura', () => cadaMateria((e, a) => superados(e, a) === 3)],
  ['naturales', 'Mente científica', 'Supera los 3 niveles de una materia de ciencias', () => cadaMateria((e, a) => /^(naturales|biologia|geologia|fisica|quimica)$/.test(a) && superados(e, a) === 3)],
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
let partida = null, ruta = 'menu', vista = 'materias', visto = '', actual = 'lengua', ultimoToque = Date.now();
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => ultimoToque = Date.now(), true);
setInterval(() => { if (partida && ruta === 'jugar' && !document.hidden && Date.now() - ultimoToque < 120000) { yo.segundos++; DIARIO.dia(yo).s++; if (yo.segundos % 5 === 0) guardar(); } }, 1000);

// ---------- Sonido y voz ----------
// Acertar sube y brilla; fallar baja y suena ronco. Se distinguen sin mirar la pantalla.
const SI = [[659, 0, .12], [880, .08, .12], [1319, .16, .34]], NO = [[196, 0, .2, 'sawtooth', .5], [139, .16, .38, 'sawtooth', .5]];
const sonar = notas => { if (yo.sonido && yo.vol.efectos) try { EFECTOS.tocar(notas); } catch {} };
// ---------- Ver y oír más cómodo: letra, tamaño, colores, filtro, ahorro y modo sueño ----------
const V = () => yo.vista ||= {};
const esNoche = () => { const h = new Date().getHours(); return h >= 21 || h < 7; };
const aplicarVista = () => {
  const v = V(), r = document.documentElement, sueno = v.sueno === 'si' || (v.sueno === 'noche' && esNoche());
  r.classList.toggle('facil', !!v.letra); r.classList.toggle('daltonico', !!v.dalt); r.classList.toggle('ahorro', !!v.ahorro); r.classList.toggle('sueno', sueno);
  r.style.removeProperty('--z'); if (v.tam) r.style.setProperty('--z', (parseFloat(getComputedStyle(r).getPropertyValue('--z')) || 1) * [1, 1.15, 1.3][v.tam]);
  let velo = $('#velo'); if (!velo) { velo = document.createElement('div'); velo.id = 'velo'; velo.setAttribute('aria-hidden', 'true'); document.body.append(velo); }
  velo.style.background = sueno ? '#d29a6c' : ['', '#fff1d8', '#ffe2b8', '#ffd294'][v.filtro || 0]; velo.hidden = !sueno && !v.filtro;
  EFECTOS.ahorrar(!!v.ahorro); EFECTOS.dormir(sueno);
};
addEventListener('resize', aplicarVista); setInterval(() => { if (V().sueno === 'noche') aplicarVista(); }, 60000);
// Aviso de descanso: pasado el tiempo elegido, la música se apaga y aparece una cortina tranquila.
let finDescanso = 0; const descanso = m => { if (m === undefined) return finDescanso ? Math.max(1, Math.ceil((finDescanso - Date.now()) / 6e4)) : 0; finDescanso = m ? Date.now() + m * 6e4 : 0; };
setInterval(() => { if (!finDescanso || Date.now() < finDescanso) return; finDescanso = 0; callar(); EFECTOS.musica(false); const d = document.createElement('div'); d.id = 'dormir'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Hora de descansar'); d.innerHTML = `<div><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M64 14a38 38 0 1022 54A32 32 0 0164 14z" fill="#ffe9a8"/><g fill="#fff"><circle cx="80" cy="24" r="3"/><circle cx="92" cy="44" r="2"/><circle cx="70" cy="40" r="2"/></g></svg><h2>Hora de descansar</h2><p>Tu progreso está guardado. Mañana seguimos.</p><button type="button" class="boton" data-despierta="1">Seguir un poco más</button></div>`; document.body.append(d); d.querySelector('button').focus(); }, 1000);
vestir();
EFECTOS.cancion(yo.cancion?.[joven() ? 'joven' : 'nino'] || 0); aplicarVista();
const botonCancion = () => `<button type="button" class="salir lengua" data-cancion="1" title="Cambiar de canción" aria-label="Cambiar de canción">${MANDOS.musica[1]}<span>${EFECTOS.titulo()}</span></button>`;
const volumenes = () => EFECTOS.volumenes(yo.vol.musica / 100, yo.vol.efectos / 100);
volumenes();
const hayVoz = HABLA.puede;
const hablaSola = () => yo.sonido && hayVoz && yo.vol.voz > 0;
const callar = () => HABLA.callar();
const decir = (t, l) => HABLA.decir(...(enCastellano() ? [t, l] : IDIOMA.voz(t, l)), yo.voz, (yo.vol.voz || 100) / 100);
// «Letras y palabras» de Infantil depende del castellano (sonidos, rimas, sílabas): no se traduce.
const enCastellano = () => /^[ij]-palabras$/.test(partida?.items[partida.i]?.id[0]);
// Las grabaciones de inglés se leen frase a frase, y en los diálogos cada persona tiene su voz.
const oirTexto = t => { let quien = yo.voz; (t.match(/[^.!?…:]+[.!?…:]+[»"]?/g) || [t]).forEach(f => { const h = f.trim().match(/^(Man|Woman|Interviewer|Guest):$/); if (h) { quien = /^(Man|Guest)$/.test(h[1]) ? 'hombre' : 'mujer'; return; } HABLA.decir(f.trim(), 'en-GB', quien, (yo.vol.voz || 100) / 100); }); };
const leerPregunta = () => {
  const it = partida.items[partida.i], q = leer(...it.id), mini = esMini(it.id[0]), d = partida.dada, si = { mini, ingles: deClave(it.id[0])[1] === 'ingles', nuevo: it.id[0].startsWith('x') && (esIngles(yo.etapa) || deClave(it.id[0])[1] === 'ingles') ? yo.etapa : '', orden: it.orden }; callar();
  (d === null ? LECTURA.antes(q, si) : LECTURA.despues(q, { ...si, acierto: d === q.bien, nombre: tocado(q) })).forEach(f => decir(...f));
};
// Mientras el niño piensa, se descarga lo que puede oír después.
const prepararVoz = () => {
  if (yo.idioma !== 'es' && !enCastellano()) return; // solo hay grabaciones en castellano
  const it = partida.items[partida.i], sig = partida.items[partida.i + 1], q = leer(...it.id), s = sig && leer(...sig.id);
  HABLA.preparar([...LECTURA.despues(q, { mini: true, acierto: true }), ...(q.imgs || []).map((k, i) => i === q.bien ? ['', ''] : [LECTURA.casi(nombrar(k)), 'es-ES']), ...(s ? LECTURA.antes(s, { mini: true }) : [])], yo.voz);
};

let aviso = null; // permiso del navegador para instalar la app, si lo ofrece
const esTienda = !!window.Capacitor?.isNativePlatform?.(); // versión de Google Play o App Store
const esApp = () => esTienda || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const instalar = async () => { const a = aviso; aviso = null; if (!a) return ir('app'); a.prompt(); await a.userChoice.catch(() => {}); if (ruta === 'menu' || ruta === 'app') PANTALLAS[ruta](); };

// ---------- Pantallas ----------
const I_IDEA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z" fill="#ffd034" stroke="#17224f" stroke-width="2"/><path d="M9 20h6M10.5 22.5h3" stroke="#17224f" stroke-width="2" stroke-linecap="round"/></svg>';
const I_VOZ = svg(24, 24, `<path d="M3 9v6h4l6 5V4L7 9z" fill="${T}"/><path d="M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13" fill="none" stroke="${T}" stroke-width="2" stroke-linecap="round"/>`);
// Encendido: icono blanco. Apagado: botón blanco con el icono tachado en rojo.
const TACHA = '<path d="M3.500 3.500l17 17" stroke="#fff" stroke-width="6"/><path d="M3.500 3.500l17 17" stroke="#c22f3b" stroke-width="2.800" stroke-linecap="round"/>';
const iSon = si => svg(24, 24, `<path d="M3 9v6h4l6 5V4L7 9z" fill="${si ? '#fff' : T}"/><path d="M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13" fill="none" stroke="${si ? '#fff' : T}" stroke-width="2" stroke-linecap="round"/>${si ? '' : TACHA}`);
// El altavoz manda sobre todo: si está apagado no suena nada, tampoco la música.
const hayMusica = () => yo.sonido && yo.vol.musica > 0;
const icono = d => svg(24, 24, `<g fill="none" stroke="${T}" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round">${d}</g>`);
const trazo = d => svg(24, 24, `<g fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${d}</g>`);
const MANDOS = {
  musica: ['Música', trazo('<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500" fill="#fff"/><circle cx="17.500" cy="16" r="2.500" fill="#fff"/>')],
  efectos: ['Sonidos', trazo('<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>')],
  voz: ['Voz', trazo('<path d="M4 5h16v11h-8l-5 4v-4H4zM8 9h8M8 12h5"/>')]
};
const VOCES = { mujer: ['Voz de mujer', '<path d="M5 12Q4 3 12 3t7 9l1 5h-4M5 12l-1 5h4"/><circle cx="12" cy="10" r="4.500"/><path d="M5 22q1-5 7-5t7 5"/>'], hombre: ['Voz de hombre', '<path d="M7 9Q6 4 12 4t5 5"/><circle cx="12" cy="9.500" r="4.700"/><path d="M4 22q1-6 8-6t8 6"/>'] };
// Los ajustes de sonido están siempre en la barra de arriba. Se crean una vez y luego solo se actualizan, para no cortar el gesto de quien mueve un regulador.
const MESA = `<div class="mesa" role="group" aria-label="Sonido"><button class="son" id="sonido"></button>${Object.entries(MANDOS).map(([k, [n, i]]) => `<div class="mando"><button type="button" class="calla" data-calla="${k}">${i}</button><b>${n}</b><input type="range" min="0" max="100" step="5" data-vol="${k}" aria-label="Volumen: ${n}"></div>`).join('')}${hayVoz ? `<div class="quien-lee" role="group" aria-label="Voz que lee">${Object.entries(VOCES).map(([k, [n, i]]) => `<button data-voz="${k}" aria-label="${n}" title="${n}">${icono(i)}</button>`).join('')}</div>` : ''}</div>`;
const verMesa = () => {
  const b = $('#sonido'); if (!b) return;
  b.classList.toggle('apagado', !yo.sonido); b.innerHTML = iSon(yo.sonido); b.title = yo.sonido ? 'Silenciar todo' : 'Activar el sonido'; b.setAttribute('aria-label', b.title);
  $('.mesa').classList.toggle('mudo', !yo.sonido);
  for (const k in MANDOS) { const i = $(`[data-vol=${k}]`); i.value = yo.vol[k]; i.style.setProperty('--v', yo.vol[k] + '%'); const c = $(`[data-calla=${k}]`), mudo = !yo.sonido || !yo.vol[k]; c.classList.toggle('mudo-uno', mudo); c.setAttribute('aria-pressed', mudo); c.title = `${mudo ? 'Activar' : 'Silenciar'}: ${MANDOS[k][0]}`; c.setAttribute('aria-label', c.title); }
  document.querySelectorAll('[data-voz]').forEach(x => x.setAttribute('aria-pressed', x.dataset.voz === yo.voz));
};
const tres = n => `<span class="tres" role="img" aria-label="${n} de 3 estrellas">${[1, 2, 3].map(i => estrella(i <= n)).join('')}</span>`;
const tiempo = s => s < 60 ? s + ' s' : s < 3600 ? Math.floor(s / 60) + ' min' : Math.floor(s / 3600) + ' h ' + Math.floor(s % 3600 / 60) + ' min';
// Cada letra tiene su color y salta sola; también al pasar por encima o al pulsar.
const letras = t => `<span class="letras" aria-hidden="true">${[...t].map((l, i) => `<b style="--i:${i}">${l}</b>`).join('')}</span>`;
const I_CASA = svg(24, 24, '<path d="M12 3L2.500 11.500H5V21h5v-6h4v6h5v-9.500h2.500z" fill="#fff" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/>');
const I_MUNDO = svg(24, 24, '<g fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="9.500"/><path d="M2.500 12h19M12 2.500q-8 9.500 0 19M12 2.500q8 9.500 0 19"/></g>');
const I_GENTE = trazo('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20q.5-6.500 6.500-6.500t6.500 6.500M16 4.700a3.500 3.500 0 010 6.600M17.500 14q3.700 1 4 6"/>');
const lenguas = () => `<div class="lenguas" role="group" aria-label="Idioma">${Object.entries(IDIOMA.TODOS).map(([k, n]) => `<button type="button" data-idioma="${k}" lang="${k}" aria-pressed="${k === yo.idioma}">${n}</button>`).join('')}</div>`;
const figura = a => vestido(a, yo.ropa, joven() ? CASCOS : '');
const miCara = () => caraDe(yo);
const escena = a => joven() ? CARTEL(a) : ESCENAS[a];
const portada = (avatar, nombre) => `<div class="portada">${(joven() ? PATIO_JOVEN : PATIO).replace('<!--ficha-->', figura(avatar)).replace('<!--tiza-->', TIZA(esc(nombre), [...nombre].length))}</div>`;
const cabecera = () => {
  const c = $('#cabecera'); c.hidden = !yo.nombre || ruta === 'entrada'; if (c.hidden) return;
  if (!$('.mesa')) c.innerHTML = `<div class="in"><button class="marca" data-ir="menu" title="Ir al menú principal" aria-label="Recreo, ir al menú principal">${I_CASA}${letras('Recreo')}</button>${MESA}<span class="est" role="img"></span><button class="yo" data-ir="perfil" aria-label="Mi progreso"></button></div>`;
  const e = c.querySelector('.in>.est'), y = c.querySelector('.yo'), n = estrellas();
  e.setAttribute('aria-label', n + ' estrellas'); e.innerHTML = estrella(true) + n; y.innerHTML = `${miCara()}<span>${esc(yo.nombre)}</span>`; verMesa();
};
const pintar = html => { document.body.classList.toggle('jugando', ruta === 'jugar'); cabecera(); pantalla.innerHTML = html; scrollTo(0, 0); pantalla.focus({ preventScroll: true }); };
const volver = (r, t = 'Volver') => `<button class="salir" data-ir="${r}">${I_ATRAS}${t}</button>`;
const I_PINTAR = svg(32, 32, '<path d="M4 25q5-7 9-3t8-1" fill="none" stroke="#f2643d" stroke-width="3.500" stroke-linecap="round"/><path d="M12 18L24 4l5 4.500-13 13-5 1.500z" fill="#ffd034" stroke="#10214a" stroke-width="2.200" stroke-linejoin="round"/><path d="M21 7.500l5 4.500" stroke="#10214a" stroke-width="2.200"/><path d="M12 18l4 3.500-5 1.500z" fill="#10214a"/>');
const I_ATRAS = svg(24, 24, '<path d="M15 5l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>');
const ICONOS = {
  estudiar: svg(40, 40, '<path d="M20 11Q12 5 3 8v23q9-3 17 3 8-6 17-3V8q-9-3-17 3z" fill="#fff" stroke="#10214a" stroke-width="2.500" stroke-linejoin="round"/><path d="M20 11v23M8 14q4-1 8 1M8 20q4-1 8 1M32 14q-4-1-8 1M32 20q-4-1-8 1" fill="none" stroke="#4aa8ff" stroke-width="2.500" stroke-linecap="round"/>'),
  jugar: icono(`<path d="M8 5l11 7-11 7z" fill="${T}"/>`),
  cursos: icono('<path d="M12 4L2 9l10 5 10-5zM6 11v5q6 4 12 0v-5M22 9v6"/>'),
  progreso: icono('<path d="M5 20v-6M12 20V4M19 20v-9"/>'),
  repaso: icono('<path d="M4 12a8 8 0 118 8M4 12l-2-3M4 12l3-2.500"/>'),
  app: icono('<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>'),
  reto: icono('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2.500V6M16 2.500V6M8.500 15.500l2.500 2.500 4.500-5"/>'),
  personaje: icono('<circle cx="12" cy="8" r="4"/><path d="M4 20q1-6 8-6t8 6"/>')
};
const ATAJOS = {
  ropa: trazo('<path d="M4 11h16v9H4zM2.500 7.500h19V11h-19zM12 7.500V20M12 7.500Q6 7 7 4t5 3.500Q16 1 17 4t-5 3.500"/>'), duelo: trazo('<circle cx="7" cy="8" r="3.500"/><circle cx="17" cy="8" r="3.500"/><path d="M1.500 20q.5-6 5.500-6 3 0 5 3 2-3 5-3 5 0 5.500 6"/>'),
  ajustes: trazo('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>'), familias: trazo('<path d="M12 21Q2 14 3 8q1-4 5-4 3 0 4 3 1-3 4-3 4 0 5 4 1 6-9 13z"/>'), app: trazo('<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>')
};
const barra = (n, max, que) => `<span class="medida" role="img" aria-label="${n} de ${max} ${que}"><i style="width:${max ? 100 * n / max : 0}%"></i></span>`;
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

const SALA = '<svg viewBox="0 0 128 80" aria-hidden="true"><rect width="128" height="80" fill="#36b37e"/><path d="M0 52q32-16 64 0t64 0v28H0z" fill="#2a9a69"/><g transform="rotate(-8 40 40)"><rect x="18" y="18" width="42" height="42" rx="9" fill="#fff"/><g fill="#1847aa"><circle cx="29" cy="29" r="4.500"/><circle cx="49" cy="29" r="4.500"/><circle cx="39" cy="39" r="4.500"/><circle cx="29" cy="49" r="4.500"/><circle cx="49" cy="49" r="4.500"/></g></g><path d="M72 24h14a7 7 0 1 1 13 0h13v14a7 7 0 1 0 0 13v13H72V51a7 7 0 1 1 0-13z" fill="#ffd034"/></svg>';
const EXAMEN = '<svg viewBox="0 0 128 80" aria-hidden="true"><rect width="128" height="80" fill="#f2703f"/><g transform="rotate(-5 60 40)"><rect x="34" y="10" width="52" height="66" rx="5" fill="#fff"/><path d="M42 24h26M42 36h30M42 48h22M42 60h28" stroke="#9db2e6" stroke-width="4" stroke-linecap="round"/><circle cx="82" cy="22" r="14" fill="#ffd034"/><path d="M75 22l5 5 9-10" fill="none" stroke="#10214a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M98 66l14-34 8 3-14 34-9 6z" fill="#1847aa"/></svg>';
const PIZARRIN = '<svg viewBox="0 0 128 80" aria-hidden="true"><rect width="128" height="80" fill="#8a6bea"/><path d="M14 68h24V52h24V36h24V20h28" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="54" r="7" fill="#ffd034"/><circle cx="50" cy="38" r="7" fill="#ffd034"/><circle cx="74" cy="22" r="7" fill="#ffd034"/><path d="M104 20V4l14 5-14 5" fill="#ff8f5c" stroke="#10214a" stroke-width="2.500" stroke-linejoin="round"/></svg>';
// ---------- Jugadores que comparten el dispositivo ----------
// El que juega está en CLAVE, como siempre. Los demás esperan en otra clave, cada uno con sus datos completos.
const OTROS = 'recreo-jugadores';
const perfiles = () => { try { return JSON.parse(localStorage.getItem(OTROS)) || []; } catch { return []; } };
const cambiarJugador = id => {
  const l = perfiles(), i = l.findIndex(p => p.id === id), entra = i < 0 ? null : l.splice(i, 1)[0].datos;
  if (yo.nombre) { guardar(); l.push({ id: 'j' + Date.now().toString(36), datos: yo }); }
  try { localStorage.setItem(OTROS, JSON.stringify(l)); localStorage.setItem(CLAVE, JSON.stringify(entra || { idioma: yo.idioma, sonido: yo.sonido, musica: yo.musica, vol: yo.vol, voz: yo.voz })); } catch { return; }
  guardar = () => {}; location.reload(); // se vuelve a abrir con los datos del otro jugador
};
const disenos = () => `<div class="disenos" role="group" aria-label="Diseño del juego">${[['nino', 'Patio', 'Para peques'], ['joven', 'Noche', 'Para mayores']].map(([k, t, s]) => `<button type="button" data-estilo="${k}" aria-pressed="${(k === 'joven') === joven()}"><i class="muestra ${k}"></i><span><b>${t}</b><small>${s}</small></span></button>`).join('')}</div>`;
const PANTALLAS = {
  entrada() {
    const otros = perfiles().length;
    pintar(`${otros && !yo.nombre ? volver('jugadores', 'Jugadores') : ''}<div class="menu alta">${portada(yo.avatar, yo.nombre)}<form class="entrada" id="alta"><h1>${yo.nombre ? 'Mi perfil' : letras('Recreo') + '<span class="solo-voz">Recreo</span>'}</h1>${yo.nombre ? '' : '<p>Salta por la rayuela acertando preguntas de clase. Elige quién vas a ser.</p>' + lenguas()}
      <div class="avatares" role="group" aria-label="Personaje">${Object.keys(CARAS).map(k => `<button type="button" data-avatar="${k}" aria-pressed="${k === yo.avatar}" aria-label="${NOMBRES_CARA[k]}">${cara(k)}</button>`).join('')}</div>
      <div class="dos-campos"><div><label for="apodo">Tu apodo o nombre</label><input id="apodo" maxlength="14" autocomplete="off" autocapitalize="words" value="${esc(yo.nombre)}" placeholder="Saldrá en el patio"></div><div><label for="edad">Tu edad</label><input id="edad" type="number" inputmode="numeric" min="3" max="99" value="${yo.edad || ''}" placeholder="Años"></div></div>
      <div><b class="rotulo-c">Diseño del juego</b>${disenos()}</div>
      <div><button class="boton" type="submit">${yo.nombre ? 'Guardar' : 'Elegir mi curso'}</button></div></form></div>`);
  },
  jugadores() {
    const l = [...(yo.nombre ? [[null, yo]] : []), ...perfiles().map(p => [p.id, p.datos])];
    pintar(`<div class="tope">${volver(yo.nombre ? 'menu' : 'entrada', yo.nombre ? 'Menú' : 'Volver')}<h1>¿Quién juega?</h1></div><p class="adulto">Cada jugador guarda sus estrellas, su curso y su diseño en este dispositivo.</p><div class="jugadores">${l.map(([id, d]) => `<div class="jugador${id ? '' : ' actual'}"><button type="button" class="elige-j" data-jugador="${id || ''}">${caraDe(d)}<span><b>${esc(d.nombre)}</b><small>${[d.edad ? d.edad + ' años' : '', d.etapa && CURSOS[d.etapa] ? CURSOS[d.etapa][2] : ''].filter(Boolean).join(', ') || 'Sin curso'}</small>${id ? '' : '<em>Jugando ahora</em>'}</span></button>${id ? `<button type="button" class="quita-j" data-quita="${id}">Quitar</button>` : ''}</div>`).join('')}<button type="button" class="elige-j nuevo-j" data-jugador="nuevo"><span class="mas-j" aria-hidden="true">+</span><span><b>Nuevo jugador</b></span></button></div>`);
  },
  menu() {
    if (hayVersion) return location.reload(); // hay una versión nueva ya descargada
    const e = yo.etapa, f = e ? fallosDe(e).length : 0;
    if (e) cargar(e).catch(() => {});
    const op = (clase, datos, ic, t, sub) => `<button class="menu-op ${clase}" ${datos}><span class="ic">${ICONOS[ic]}</span><span><b>${t}</b><small>${sub}</small></span></button>`;
    pintar(`<div class="menu">${portada(yo.avatar, yo.nombre)}<div><div class="saludo"><h1>¡Hola, ${esc(yo.nombre)}!</h1><div class="saludo-b">${botonCancion()}<button class="salir lengua" data-ir="jugadores">${I_GENTE}<span>Jugadores</span></button><button class="salir lengua" data-ir="idioma" title="Cambiar de idioma" aria-label="Cambiar de idioma">${I_MUNDO}<span lang="${yo.idioma}">${yo.idioma.toUpperCase()}</span></button></div></div><div class="menu-ops">
      <div class="duo">${op('principal', `data-ir="${e ? 'patio' : 'cursos'}"`, 'jugar', 'Jugar', e ? 'A por las estrellas' : 'Elige primero tu curso')}
      ${op('principal naranja', 'data-ir="cursos"', 'cursos', 'Curso', e ? `<strong>${CURSOS[e][2]}</strong><i>Cambiar curso</i>` : '<i>Elegir</i>')}</div>
      <div class="duo">${op('verde', `data-ir="${e ? 'estudio' : 'cursos-estudio'}"`, 'estudiar', 'Estudiar', 'Apuntes y mapas, sin puntos')}
      ${op('rosa', `data-ir="${e ? 'reto' : 'cursos'}"`, 'reto', 'Reto del día', yo.reto?.d === DIARIO.hoy() ? 'Hecho. Mañana hay otro' : 'Cinco preguntas')}</div>
      ${f ? op('', 'data-repaso="1"', 'repaso', 'Repaso de hoy', plural(f, 'pregunta para no olvidar', 'preguntas para no olvidar')) : ''}
      <div class="duo corto">${op('', 'data-ir="perfil"', 'progreso', 'Mi progreso', `${plural(estrellas(), 'estrella', 'estrellas')}`)}
      ${op('', 'data-ir="entrada"', 'personaje', 'Mi perfil', 'Nombre y edad')}</div>
      <div class="atajos"><button class="salir" data-ir="ropa">${ATAJOS.ropa}<span>Premios</span></button><button class="salir" data-ir="duelo">${ATAJOS.duelo}<span>Duelo</span></button><button class="salir" data-ir="ajustes">${ATAJOS.ajustes}<span>Ajustes</span></button><button class="salir" data-ir="familias">${ATAJOS.familias}<span>Familias</span></button>${esApp() ? '' : `<button class="salir" ${aviso ? 'id="instalar"' : 'data-ir="app"'}>${ATAJOS.app}<span>App</span></button>`}</div></div></div></div>`);
  },
  idioma() {
    pintar(`<div class="tope">${volver('menu', 'Menú')}<h1>Elige el idioma</h1></div>${lenguas()}<p class="nota-lengua">En catalán, euskera y gallego están los menús y las preguntas de Infantil. Las preguntas de los demás cursos siguen en castellano.</p>`);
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
  cursos(estudio) {
    if (!estudio) trasCurso = 'patio';
    pintar(`<div class="tope">${volver(estudio && yo.etapa ? 'estudio' : 'menu')}<h1>Elige tu curso</h1></div>${Object.entries(ETAPAS).filter(([et]) => Object.values(CURSOS).some(c => c[0] === et)).map(([et, sub]) => `<section class="etapa ${et.toLowerCase()}"><h2>${et}</h2><p>${sub}</p><div class="cursos">${Object.entries(CURSOS).filter(c => c[1][0] === et).map(([k, c]) => { const r = resumen(k); return `<button class="curso" data-etapa="${k}" aria-pressed="${k === yo.etapa}" aria-label="${c[2]}. ${c[3]}. ${r.est} de ${r.max} estrellas"><span class="num">${c[1]}${et === 'Infantil' ? '<i>años</i>' : ''}</span><small>${c[3]}</small><span class="est">${estrella(true)}${r.est}<em>/${r.max}</em></span></button>`; }).join('')}</div></section>`).join('')}`);
  },
  patio() {
    if (!yo.etapa) return ir('cursos');
    cargar(yo.etapa).catch(() => {});
    const f = fallosDe(yo.etapa).length, mini = sinLeer(yo.etapa);
    const sinVoz = !HABLA.hay();
    const zona = (a, dibujo, nombre, est) => `<button class="zona" data-asig="${a}">${dibujo}<span class="pie">${nombre}${est}</span></button>`;
    pintar(`<div class="tope">${volver('menu', 'Menú')}<h1>${CURSOS[yo.etapa][2]}</h1><button class="salir" data-ir="cursos" >Cambiar curso</button></div>${mini ? `<p class="adulto">Se juega sin leer: ${sinVoz ? 'este navegador no puede hablar en español, así que un mayor tiene que leer las preguntas' : hablaSola() ? 'el juego dice cada pregunta en voz alta y se responde tocando un dibujo' : 'activa el sonido y la voz arriba para que el juego diga las preguntas'}.</p>` : ''}<div class="patio">${mini
      ? Object.entries(ZONAS).map(([a, [n, d]]) => zona(a, verDibujo(d).replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"'), nombreDe(yo.etapa, a), tres(estrellasDe(nivelDe(clave(yo.etapa, a), 0).mejor)))).join('')
      : PLAN[yo.etapa].map(a => { const h = superados(yo.etapa, a); return zona(a, escena(a), nombreDe(yo.etapa, a), `<span class="est" role="img" aria-label="${h} de 3 niveles superados">${h}/3</span>`); }).join('')}</div>
      <div class="extras">${conCuadro(yo.etapa) ? `<button class="mi-cuadro" data-ir="cuadro">${CUADRO.pintar(cuadrosDe(yo.etapa).at(-1))}<span><b>Mi cuadro</b><small>${pinceladas(yo.etapa) ? `Tienes ${plural(pinceladas(yo.etapa), 'pincelada', 'pinceladas')} para pintar` : 'Cada estrella te da una pincelada'}</small></span></button>` : ''}<button class="mi-cuadro" data-ir="juegos">${SALA}<span><b>Juegos</b><small>${sinLeer(yo.etapa) ? 'Rompecabezas y parejas' : 'Ahorcado, sopa de letras, parejas y puzles'}</small></span></button>${/^(eso|bach)/.test(yo.etapa) ? `<button class="mi-cuadro" data-ir="examen">${EXAMEN}<span><b>Examen</b><small>Elige temas y tiempo, con nota sobre 10</small></span></button>` : ''}${/^(p5|p6|eso|bach)/.test(yo.etapa) ? `<button class="mi-cuadro" data-ir="problemas">${PIZARRIN}<span><b>Problemas paso a paso</b><small>Por partes y con pistas</small></span></button>` : ''}</div>
      ${f ? `<div class="repaso"><div><h2>Repaso de hoy</h2><p>${f === 1 ? 'Tienes 1 pregunta' : `Tienes ${f} preguntas`} para no olvidar lo aprendido.</p></div><button class="boton" data-repaso="1">Repasar</button></div>` : ''}`);
  },
  asignatura() {
    const k = clave(yo.etapa, actual), niveles = nivelesDe(yo.etapa, actual);
    if (niveles.some(n => n.ids.some(conMapa))) bajar('mapas').catch(() => {}); // se adelanta mientras se elige nivel
    pintar(`<div class="dentro">${escena(actual)}<div>${volver('patio', CURSOS[yo.etapa][2])}<h1>${nombreDe(yo.etapa, actual)}</h1><p>Acierta ${MINIMO} de 10 para abrir el siguiente nivel. Con 2 estrellas en los tres, dominas la materia.</p><div class="niveles">` + niveles.map((n, i) => {
      const d = nivelDe(k, i), ok = abierto(k, i), vistas = n.ids.filter(id => vistasDe(id[0], id[1])[id[2]]).length;
      return `<button class="nivel" data-nivel="${i}" ${ok ? '' : 'disabled'}><span class="num">${i + 1}</span><span><h3>${n.nombre}</h3><small>${!ok ? 'Supera antes el nivel ' + i : d.veces ? `Tu mejor resultado: ${d.mejor} de 10. Has visto ${vistas} de ${n.ids.length} preguntas` : `${n.ids.length} preguntas. Sin jugar todavía`}</small></span>${ok ? tres(estrellasDe(d.mejor)) : ''}</button>`;
    }).join('') + '</div></div></div>');
  },
  juegos() { if (!yo.etapa) return ir('cursos'); JUGAR.sala(volver('patio', CURSOS[yo.etapa][2])); },
  cuadro() {
    const e = yo.etapa; if (!conCuadro(e)) return ir('patio');
    const l = cuadrosDe(e), q = l.at(-1), n = pinceladas(e), lleno = Object.keys(q.c).length === CUADRO.TOTAL, hechos = l.filter(x => Object.keys(x.c).length === CUADRO.TOTAL), libres = Object.keys(CARAS);
    pintar(`<div class="tope">${volver('patio', CURSOS[e][2])}<h1>Mi cuadro</h1><span class="est">${I_BROCHA}${n}</span></div>
      <p class="adulto" id="guia">${lleno ? '¡Has terminado el cuadro! Elige el animal del siguiente.' : n ? `Tienes ${plural(n, 'pincelada', 'pinceladas')}. Elige un color y toca una parte del dibujo.` : 'Gana estrellas o repasa tus fallos para conseguir pinceladas.'}</p>
      <div class="lienzo${n && !lleno ? ' activo' : ''}">${CUADRO.pintar(q)}</div>
      ${lleno ? `<div class="avatares">${libres.map(k => `<button type="button" data-cuadro="${k}" aria-label="${NOMBRES_CARA[k]}">${cara(k)}</button>`).join('')}</div>` : `<div class="brochas" role="group" aria-label="Colores"><button type="button" class="magica" data-brocha="0" aria-pressed="${brocha === '0'}" aria-label="Color mágico: el suyo" title="Color mágico"></button>${CUADRO.PALETA.map(c => `<button type="button" data-brocha="${c}" aria-pressed="${brocha === c}" aria-label="Color" style="background:${c}"></button>`).join('')}</div>`}
      ${!n && !lleno ? `<div class="fila centro"><button class="boton" data-ir="patio">Jugar</button>${fallosDe(e).length ? '<button class="boton blanco" data-repaso="1">Repasar fallos</button>' : ''}</div>` : ''}
      ${hechos.length ? `<h2>Mis cuadros terminados</h2><div class="galeria">${hechos.map(x => CUADRO.pintar(x, 'Cuadro terminado')).join('')}</div>` : ''}`);
  },
  jugar() { pregunta(); },
  'cursos-estudio'() { trasCurso = 'estudio'; PANTALLAS.cursos(true); },
  ...Object.fromEntries('estudio tema apuntes tarjetas fotos mentales mental mudos mudo cuerpo siluetas'.split(' ').map(r => [r, () => conEstudio(E => E.pantallas[r]())])),
  ...Object.fromEntries('familias copia reto duelo ropa examen problemas problema ajustes'.split(' ').map(r => [r, () => conExtras(E => E.pantallas[r]())])),
  perfil() {
    if (!CURSOS[visto]) visto = yo.etapa || 'p1';
    const pc = yo.respuestas ? Math.round(100 * yo.aciertos / yo.respuestas) : 0, tab = (k, t) => `<button type="button" data-vista="${k}" aria-pressed="${k === vista}">${t}</button>`;
    const VISTAS = {
      materias() {
        const r = resumen(visto);
        return `<div class="tope"><h2>${CURSOS[visto][2]}</h2><p>${r.dom} de ${r.materias} materias dominadas</p></div><div class="materias">${zonasDe(visto).map(a => {
          const l = estrellasEn(visto, a), n = suma(l), max = l.length * 3, sup = superados(visto, a), jugada = l.some((_, i) => nivelDe(clave(visto, a), i).veces), dom = dominada(visto, a);
          return `<button class="materia${dom ? ' dom' : ''}" data-asig="${a}" data-de="${visto}">${sinLeer(visto) ? verDibujo(ZONAS[a][1]) : joven() ? `<span class="ficha-i" style="--f1:${(ICONO_M[a] || ICONO_M.lengua)[1]};--f2:${(ICONO_M[a] || ICONO_M.lengua)[2]}">${iconoDe(a, '#fff')}</span>` : escena(a)}<span><b>${nombreDe(visto, a)}</b><em>${dom ? 'Dominada' : sup === l.length ? 'Superada' : jugada ? 'En marcha' : 'Sin empezar'}</em>${barra(n, max, 'estrellas')}<small>${n} de ${max} estrellas</small></span></button>`;
        }).join('')}</div><p class="nota">Dominas una materia con 2 estrellas o más en ${sinLeer(visto) ? 'su juego' : 'sus tres niveles'}.</p>`;
      },
      cursos: () => `<div class="filas">${Object.entries(CURSOS).map(([k, c]) => { const r = resumen(k); return `<button class="fila-curso" data-ver="${k}"><b>${c[2]}</b>${barra(r.est, r.max, 'estrellas')}<span class="est">${estrella(true)}${r.est}/${r.max}</span><small>${r.dom} de ${r.materias} materias dominadas</small></button>`; }).join('')}</div>`,
      logros: () => `<h2>${yo.logros.length} de ${LOGROS.length} logros</h2><ul class="logros">${LOGROS.map(l => { const si = yo.logros.includes(l[0]); return `<li class="${si ? 'si' : ''}">${medalla(si)}<div><b>${l[1]}</b><span>${l[2]}${si ? '. ¡Conseguido!' : ''}</span></div></li>`; }).join('')}</ul>`
    };
    pintar(`${volver('menu', 'Menú')}<div class="quien">${miCara()}<div><h1>${esc(yo.nombre)}</h1><p class="datos-yo">${[yo.edad ? yo.edad + ' años' : '', yo.etapa ? CURSOS[yo.etapa][2] : ''].filter(Boolean).join(', ')}</p><div class="fila"><button class="salir" data-ir="entrada">Cambiar mis datos</button><button class="salir" data-ir="jugadores">Cambiar de jugador</button></div></div>${disenos()}</div>
      <div class="cifras"><div><b>${estrellas()}</b>${estrellas() === 1 ? 'estrella' : 'estrellas'}</div><div><b>${dominadas()}</b>${dominadas() === 1 ? 'materia dominada' : 'materias dominadas'}</div><div><b>${hechos()}</b>${hechos() === 1 ? 'nivel superado' : 'niveles superados'}</div><div><b>${yo.respuestas ? pc + '\u00a0%' : '–'}</b>de aciertos</div><div><b>${yo.mejorRacha}</b>mejor racha</div><div><b>${tiempo(yo.segundos)}</b>jugando</div></div>
      <div class="etapas" role="group" aria-label="Qué ver">${tab('materias', 'Materias')}${tab('cursos', 'Cursos')}${tab('logros', 'Logros')}</div>
      <div class="vista">${VISTAS[vista]()}</div>
      <p class="nota">Tu progreso se guarda solo en este dispositivo. Los mapas usan datos del ${esTienda ? 'Instituto Geográfico Nacional' : '<a style="color:inherit" href="https://www.ign.es">Instituto Geográfico Nacional</a>'} (CC BY 4.0) y de Natural Earth. <a style="color:inherit" href="privacidad.html">Privacidad</a></p>`);
  }
};
// El cuadro para colorear de Infantil y Primaria. Pinceladas = estrellas del curso + una por cada 3 fallos corregidos − las ya gastadas.
let brocha = '0';
const I_BROCHA = svg(24, 24, '<path d="M20 3q-9 4-12 10l3 3q6-3 9-13z" fill="#ffd034" stroke="#10214a" stroke-width="1.600" stroke-linejoin="round"/><path d="M8 13q-4 0-4 4 0 2-2 3 7 3 9-4z" fill="#f2643d" stroke="#10214a" stroke-width="1.600" stroke-linejoin="round"/>');
const conCuadro = e => /^(infantil5?|p\d)$/.test(e);
const cuadrosDe = e => (yo.cuadros ||= {})[e] ||= [{ a: yo.avatar in CARAS ? yo.avatar : 'zorro', c: {} }];
const pinceladas = e => Math.max(0, resumen(e).est + Math.floor((yo.reparos?.[e] || 0) / 3) + Math.floor((yo.juegos?.[e] || 0) / 2) - suma(cuadrosDe(e).map(q => Object.keys(q.c).length)));
pantalla.addEventListener('click', ev => {
  const g = ev.target.closest('.lienzo.activo .parte'); if (!g) return;
  const e = yo.etapa, q = cuadrosDe(e).at(-1), i = g.dataset.parte, nueva = !(i in q.c); if (nueva && !pinceladas(e)) return;
  q.c[i] = brocha === '0' ? 0 : brocha; guardar(); sonar([[523 * 2 ** (Object.keys(q.c).length / 12), 0, .16]]);
  const lleno = Object.keys(q.c).length === CUADRO.TOTAL; PANTALLAS.cuadro(); $(`.parte[data-parte="${i}"]`).classList.add('recien');
  if (lleno && nueva) { EFECTOS.fiesta(); sonar([[523, 0, .16], [659, .12, .16], [784, .24, .16], [1047, .36, .4]]); if (hablaSola()) decir('¡Qué cuadro tan bonito!', 'es-ES'); }
});
// Los mapas pesan más que todo lo demás junto, así que solo se bajan con las preguntas que los usan.
const conMapa = id => { const q = leer(...id); return q && [q.img, ...(q.imgs || [])].some(d => /^(ccaa|rio|mundo|eu)(:|[A-Z]|$)/.test(d || '')); };
// Espera a que esté lo que hace falta. Casi siempre ya lo está, porque se pide al abrir el menú.
const esperar = (promesa, f) => {
  const e = yo.etapa; document.body.classList.add('cargando');
  promesa.then(() => { if (yo.etapa === e) f(); }, () => { $('#aviso').textContent = 'No se ha podido cargar esta parte.'; if (!$('.fallo')) pantalla.insertAdjacentHTML('afterbegin', '<p class="fallo">No se ha podido cargar esta parte. Comprueba la conexión y vuelve a tocar.</p>'); }).finally(() => document.body.classList.remove('cargando'));
};
const conPreguntas = f => listas[yo.etapa] ? f() : esperar(cargar(yo.etapa), f);
// El modo de estudio se descarga la primera vez que se entra. No toca las estrellas, los fallos ni las pinceladas.
let estudio = null, trasCurso = 'patio';
const conEstudio = f => {
  if (!yo.etapa) return ir('cursos-estudio', false);
  if (estudio && listas[yo.etapa]) return f(estudio);
  esperar(Promise.all([cargar(yo.etapa), bajar('estudio')]), () => { estudio ||= ESTUDIO({ SI, NO, joven, guardar, pintar, esc, yo, sonar, volver, ir, bajar, esperar, barajar, leer, practicar, conMapas, esTienda, decir: (t, l) => { if (hablaSola()) { callar(); decir(t, l); } },
    nombreDe: a => a ? nombreDe(yo.etapa, a) : CURSOS[yo.etapa][2], niveles: a => nivelesDe(yo.etapa, a).map((n, i) => ({ ...n, g: BANCO[bancoDe(yo.etapa)]?.[a]?.[i]?.g })),
    materias: () => zonasDe(yo.etapa).map(a => [a, nombreDe(yo.etapa, a), sinLeer(yo.etapa) ? verDibujo(ZONAS[a][1]).replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"') : escena(a)]) }); f(estudio); });
};
// Las mismas preguntas del juego, sin prisa: todas las del tema, y las que no salen vuelven al final.
const practicar = (a, n) => { actual = a; const { nombre, ids } = nivelesDe(yo.etapa, a)[n], l = barajar([...ids]); conMapas(l, () => nueva(nombreDe(yo.etapa, a) + (sinLeer(yo.etapa) || /^Nivel/.test(nombre) ? '' : ': ' + nombre), l, { estudio: true, bien: 0, total: l.length })); };
// Lo que no se usa en cada partida (reto, duelo, examen, problemas, familias, ajustes…) se descarga al abrirlo.
let extras = null;
const conExtras = f => {
  if (extras && laminas && (!yo.etapa || listas[yo.etapa])) return f(extras);
  esperar(Promise.all([bajar('extras'), conLaminas(), yo.etapa && cargar(yo.etapa)]), () => { extras ||= EXTRAS({ yo, $, esc, pintar, volver, ir, guardar, sonar, barajar, leer, joven, nueva, conMapas, bajar, cargar, esperar, clave, nivelesDe, nombreDe, sinLeer, esMini, buena, recuerda, estrellas, estrellasDe, resumen, perfiles, cabecera, callar, tiempo, plural, zonasDe, dominada, nivelDe, fallosDe, materia, materiaDe, conMayuscula, miCara, ver: aplicarVista, estrella, esIngles, conMapa, icono, medalla, lograda, premios, revisarLogros, descanso, decir: (t, l) => { if (hablaSola()) { callar(); decir(t, l); } }, CLAVE, OTROS, SI, NO, esTienda, sellar: () => { guardar = () => {}; }, curso: e => CURSOS[e]?.[2] || '' }); f(extras); });
};
const conMapas = (ids, f) => typeof MAPAS === 'undefined' && ids.some(conMapa) ? esperar(bajar('mapas'), f) : f();
// Cada pantalla se apunta en el historial para que el botón «atrás» del móvil vuelva a la anterior y no cierre el juego.
// El menú se ve antes de tener los dibujos de las preguntas; las demás pantallas los esperan.
let laminas = false; const LIGERAS = ['menu', 'jugadores', 'idioma', 'entrada', 'cursos', 'cursos-estudio', 'app'], conLaminas = () => bajar('laminas').then(() => { laminas = true; });
const ir = (r, apuntar = true) => { if (!laminas && !LIGERAS.includes(r)) return esperar(conLaminas(), () => ir(r, apuntar)); callar(); if (apuntar) try { history[ruta === r && r !== 'jugar' ? 'replaceState' : 'pushState']({ r }, ''); } catch {} if (r !== 'jugar') partida = null; ruta = r; PANTALLAS[r](); };
addEventListener('popstate', e => { let r = e.state?.r; if (ruta === 'jugar' && partida?.i > 0) { try { history.pushState({ r: 'jugar' }, ''); } catch {} return moverse(-1); } if (r === 'jugar') r = partida?.modo || ruta === 'fin' ? 'menu' : partida?.estudio ? 'estudio' : 'asignatura'; if (!PANTALLAS[r]) r = 'menu'; if (r === 'asignatura' && (!listas[yo.etapa] || sinLeer(yo.etapa))) r = 'patio'; ir(yo.nombre ? r : 'entrada', false); });

// ---------- Partida ----------
// partida.items = [{ id: [clave, nivel, pregunta], orden: [...] }]
const CASILLAS = [[0, .5], [1, .5], [2, .5], [3, 0], [3, 1], [4, .5], [5, 0], [5, 1], [6, .5], [7, .5]];
const rayuela = () => partida.modo === 'duelo' ? marcas() : joven() ? `<div class="rayuela pasos-p" role="img" aria-label="Pregunta ${partida.i + 1} de ${partida.items.length}">${partida.items.map((_, i) => `<i class="${partida.res[i] === true ? 'si' : partida.res[i] === false ? 'no' : ''}${i === partida.i ? ' aqui' : ''}"></i>`).join('')}</div>` : svg(esMini(partida.items[0].id[0]) ? 212 : 412, 104, CASILLAS.slice(0, partida.items.length).map(([c, f], i) => { const r = partida.res[i], x = 6 + c * 50, y = 2 + f * 50; return `<rect x="${x}" y="${y}" width="50" height="50" fill="${r === true ? '#ffd034' : r === false ? '#f2643d' : '#1847aa'}" stroke="#fff" stroke-width="4"/><text x="${x + 25}" y="${y + 34}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="25" fill="${r === undefined ? '#fff' : T}">${i + 1}</text>`; }).join('') + `<g class="ficha" style="transform:translate(${CASILLAS[partida.i][0] * 50 + 10}px,${CASILLAS[partida.i][1] * 50 + 6}px)"><g class="salto"><g transform="scale(.42)">${vestido(yo.avatar, yo.ropa)}</g></g></g>`, `Pregunta ${partida.i + 1} de ${partida.items.length}`).replace('<svg', '<svg class="rayuela"');
// Marcador del duelo: los aciertos de cada uno. Las preguntas se alternan.
const marcas = () => `<div class="rayuela marcas">${partida.j.map((j, n) => `<div class="${partida.i % 2 === n ? 'turno' : ''}">${caraDe(j)}<span><b>${esc(j.nombre)}</b><span class="bolas" role="img" aria-label="${partida.res.filter((x, i) => i % 2 === n && x).length} aciertos">${Array.from({ length: partida.items.length / 2 }, (_, i) => { const x = partida.res[i * 2 + n]; return `<i class="${x === true ? 'si' : x === false ? 'no' : ''}"></i>`; }).join('')}</span></span></div>`).join('')}</div>`;
const item = id => { const q = leer(...id), n = [...(q.o || q.imgs || []).keys()]; return { id, orden: q.orden ? n : barajar(n) }; };
const nueva = (titulo, ids, extra) => { partida = { titulo, i: 0, res: [], dadas: [], dada: null, items: ids.map(item), ...extra }; ir('jugar'); };
// yo.vistas['clave/nivel'][i] = veces que ha salido la pregunta i. Quien jugó antes de esto ya vio las 10 primeras.
const vistasDe = (k, n) => yo.vistas[k + '/' + n] ||= nivelDe(k, n).veces ? Array(10).fill(1) : [];
const esCuenta = q => /\d\s?[+−×:·÷]\s?\(?\d/.test(q.p) && q.p.length < 60;
// Cuentas que la pizarra puede sacar ya colocadas.
const laCuenta = q => { const m = q.p.replace(/(\d)\.(?=\d{3})/g, '$1').match(/(?<![\d,+−×:] ?)(\d+) ([+−×:]) (\d+)(?! ?[\d,+−×:/])/); if (!m) return null; const a = +m[1], b = +m[3]; return a > 9 && b && !(m[2] === '−' && b > a) && !(m[2] === ':' && a < b) && a < 1e6 && b < 1e4 ? [m[2], a, b] : null; };
const empezar = n => {
  const k = clave(yo.etapa, actual), { nombre, ids: todas } = nivelesDe(yo.etapa, actual)[n], v = id => vistasDe(id[0], id[1])[id[2]] || 0;
  // En Matemáticas, como mucho 3 de las 10 son cuentas sueltas: el resto, teoría, problemas y procedimientos. Las preguntas de mover piezas, como mucho 4.
  const cola = barajar(todas).sort((a, b) => v(a) - v(b)), sale = [], quedan = []; let cuentas = 0, piezas = 0;
  for (const id of cola) { const q = leer(...id), c = esCuenta(q), t = !!q.t; (c && ++cuentas > 3) || (t && ++piezas > 4) ? quedan.push(id) : sale.push(id); }
  const ids = barajar([...sale, ...quedan].slice(0, esMini(k) ? 5 : 10));
  conMapas(ids, () => nueva(nombreDe(yo.etapa, actual) + (esMini(k) ? '' : ': ' + nombre), ids, { k, nivel: n }));
};
const repasar = () => { const ids = barajar(fallosDe(yo.etapa).map(f => { const p = f.split('/'); return [p[0], +p[1], +p[2]]; }).filter(id => leer(...id))).slice(0, sinLeer(yo.etapa) ? 5 : 10); if (ids.length) conMapas(ids, () => nueva('Repaso de hoy', ids, { repaso: true })); else { const e = fallosDe(yo.etapa); yo.fallos = yo.fallos.filter(f => !e.includes(f)); for (const f of e) delete yo.rep?.[f]; guardar(); ir('patio'); } };

// Imagen de la pregunta. Si daría la respuesta (q.tarde), antes se ve el mapa sin pintar o un cuadro tapado, y al contestar se descubre.
const TAPADA = svg(320, 200, `<rect width="320" height="200" fill="#dfe8fd"/><path d="M0 0h320L0 200z" fill="#cfdcfb"/><circle cx="160" cy="92" r="56" fill="#1847aa"/><text x="160" y="118" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="76" fill="#ffd034">?</text><text x="160" y="180" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="700" font-size="17" fill="#1847aa">Se descubre al responder</text>`, 'Imagen tapada: se descubre al responder');
const lamina = (q, d) => !q.tarde || d !== null ? verDibujo(q.img) : /^(ccaa|rio|mundo|eu):/.test(q.img) ? verDibujo(q.img.replace(/:.*/, ':-')) : TAPADA;
// La respuesta correcta, en texto, sea cual sea el tipo de pregunta.
const buena = q => q.t ? PIEZAS.solucion(q) : q.o ? q.o[q.bien] : nombrar(q.imgs[q.bien]);
const tocado = q => q.imgs && partida.dada !== q.bien && partida.dada >= 0 ? nombrar(q.imgs[partida.dada]) : '';
const recuerda = q => q.m ? `<p class="recuerda">${I_IDEA}<span>${esc(q.m)}</span></p>` : '';
const explicacion = q => {
  const ok = partida.dada === q.bien, mini = esMini(partida.items[partida.i].id[0]), otro = tocado(q);
  return `<div class="expl${ok ? '' : ' casi-bien'}"><div><b>${ok ? (yo.racha > 2 && !mini && !partida.estudio && partida.modo !== 'duelo' ? `¡Bien! ${yo.racha} seguidas` : '¡Bien!') : mini ? 'Mira, es este' : partida.dada < 0 ? 'Esta es la respuesta' : partida.estudio ? 'Casi. Luego volverá a salir' : 'Casi. Mira por qué'}</b><p>${otro ? `Has tocado ${esc(otro)}. ` : ''}${q.t && !ok && q.t !== 'pares' ? `<strong>${esc(buena(q))}</strong><br>` : ''}${esc(q.x)}</p>${recuerda(q)}</div><button class="boton" id="seguir">${partida.i < partida.items.length - 1 ? 'Siguiente' : partida.estudio ? 'Terminar' : 'Ver resultado'}</button></div>`;
};
// Al responder solo se cambia lo necesario: los dibujos y el resto de la pantalla no se vuelven a crear.
const sello = si => `<span class="marca-r" role="img" aria-label="${si ? 'Correcta' : 'Tu respuesta'}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11"/><path d="${si ? 'M6.500 12.500l3.800 3.800 7.200-8' : 'M8 8l8 8M16 8l-8 8'}"/></svg></span>`;
const corregir = q => {
  const d = partida.dada, i = partida.i, casilla = document.querySelectorAll('.rayuela rect')[i];
  document.querySelectorAll('.op').forEach(b => { const k = +b.dataset.op; b.disabled = true; if (k === q.bien || k === d) { b.classList.add(k === q.bien ? 'ok' : 'no'); b.insertAdjacentHTML('beforeend', `${sello(k === q.bien)}`); } });
  if (partida.modo === 'duelo') $('.marcas').outerHTML = marcas();
  $('.pasos-p .aqui')?.classList.add(partida.res[i] ? 'si' : 'no');
  if (casilla) { casilla.setAttribute('fill', partida.res[i] ? '#ffd034' : '#f2643d'); casilla.nextElementSibling.setAttribute('fill', T); }
  if (q.tarde) { const l = $('.lamina'); l.innerHTML = lamina(q, d); l.classList.add('descubre'); }
  const h = $('.hueco'); if (h) h.textContent = q.o?.[q.bien] ?? '';
  $('.oye')?.classList.add('abierto'); $('#ver-texto')?.remove();
  $('.juego').classList.remove('nueva'); $('.juego').classList.add('vista-r'); $('.juego').insertAdjacentHTML('beforeend', explicacion(q)); medirHoja();
  if (esMini(partida.items[i].id[0]) && hablaSola()) leerPregunta();
};
const pregunta = () => {
  const it = partida.items[partida.i], q = leer(...it.id), bien = q.bien, cortas = q.o && q.o.every(o => o.length < 9), d = partida.dada, mini = esMini(it.id[0]), peque = mini || (it.id[0].startsWith('p-') && it.id[1] === 0);
  const marca = k => d === null ? '' : k === bien ? sello(true) : k === d ? sello(false) : '';
  const clase = k => d === null ? '' : k === bien ? ' ok' : k === d ? ' no' : '';
  const titulo = esc(q.p).replace(/ (€|%)/g, '\u00a0$1').replace('___', `<span class="hueco" style="min-width:${Math.min(16, Math.max(3, ...(q.o || ['']).map(o => o.length)) * .62)}em">${d === null ? '<span aria-label="hueco">&nbsp;</span>' : esc(q.o?.[bien] ?? '')}</span>`);
  pintar(`<div class="juego${peque ? ' peque' : ''}${mini ? ' mini' : ''}${enCastellano() ? ' castellano' : ''}${d === null ? ' nueva' : ''}"><div class="arriba"><button class="salir" data-ir="${partida.modo ? partida.modo : partida.estudio ? mini ? 'estudio' : 'tema' : partida.repaso || mini ? 'patio' : 'asignatura'}">Salir</button><button class="salir previa" data-previa="1" ${partida.i ? '' : 'disabled'} aria-label="Ver la pregunta anterior" title="Ver la pregunta anterior">${I_ATRAS}<span>Anterior</span></button><span>${partida.titulo}</span></div>${partida.estudio ? `<div class="sin-prisa">${mini ? '' : `${partida.bien} de ${partida.total} aprendidas`}</div>` : rayuela()}
    <div class="carta${q.img || q.g ? ' con-lamina' : ''}"><div class="titulo"><h2>${titulo}</h2><button type="button" class="dibuja" id="pizarra" aria-label="Dibujar en la pizarra" title="Dibujar en la pizarra">${I_PINTAR}<span>Dibujar</span></button>${hayVoz ? `<button class="voz" id="voz" aria-label="${q.en ? 'Escuchar en inglés' : 'Leer en voz alta'}">${I_VOZ}</button>` : ''}</div>${q.img ? `<div class="lamina">${lamina(q, d)}</div>` : q.g ? `<div class="lamina">${grafica(q.g)}</div>` : ''}${q.lee ? `<blockquote class="lee" lang="en">${esc(q.lee)}</blockquote>` : q.oye ? `<div class="oye${d !== null || !HABLA.puede ? ' abierto' : ''}"><button type="button" class="boton" id="oir">${I_VOZ}Escuchar</button><button type="button" class="salir" id="ver-texto">Ver el texto</button><blockquote class="lee" lang="en">${esc(q.oye)}</blockquote></div>` : ''}
    ${q.t && d !== null ? `<p class="resuelta">${esc(buena(q))}</p>` : q.t ? PIEZAS.pintar(q) : `<div class="ops${q.imgs ? ' imgs' : cortas ? ' cortas' : ''}">${it.orden.map((k, v) => `<button class="op${q.imgs ? ' img' : ''}${clase(k)}" data-op="${k}" ${d === null ? '' : 'disabled'}><kbd>${v + 1}</kbd>${q.imgs ? verDibujo(q.imgs[k]) : `<span>${esc(q.o[k])}</span>`}${marca(k)}</button>`).join('')}</div>`}
    ${d === null && partida.estudio && !mini ? '<button type="button" class="salir ensena" id="ensena">No lo sé, enséñamelo</button>' : ''}</div>${d === null ? '' : explicacion(q)}</div>`); ajustar(); medirHoja();
  if (d === null && partida.i && $('.ficha') && !partida.estudio && !joven() && !EFECTOS.calma.matches) { // la ficha salta desde la casilla anterior
    const g = $('.ficha'), hasta = g.style.transform, [c, f] = CASILLAS[partida.i - 1];
    g.style.transition = 'none'; g.style.transform = `translate(${c * 50 + 10}px,${f * 50 + 6}px)`; g.getBoundingClientRect(); g.style.transition = ''; g.style.transform = hasta; $('.salto').classList.add('ya');
  }
  if (q.t && d === null) PIEZAS.montar($('.tablero'), q, ok => responder(ok ? 0 : 1));
  if (mini && hablaSola() && d === null) { leerPregunta(); prepararVoz(); }
};
// La explicación sale en una hoja fija abajo: así la pregunta y las respuestas no se mueven de su sitio.
const medirHoja = () => { const h = $('.expl'); document.body.style.setProperty('--hoja', h ? h.getBoundingClientRect().height + 'px' : '0px'); };
// La pizarra se abre junto a la pregunta (al lado en horizontal, debajo en vertical) y se puede contestar sin cerrarla.
const abrirPizarra = () => {
  const j = $('.juego'), it = partida?.items[partida.i]; if (!j || !it || $('.pizarra')) return; const q = leer(...it.id);
  document.querySelectorAll('.carta svg').forEach(s => { s.style.height = s.style.width = ''; });
  j.classList.remove('nueva'); j.classList.add('con-pizarra'); j.append(PIZARRA.crear(it.id.join('/'), laCuenta(q), cerrarPizarra)); encajar(); scrollTo(0, 0); $('.pz-cierra').focus({ preventScroll: true });
};
const cerrarPizarra = () => { const j = $('.juego'), c = $('.carta'); $('.pizarra').remove(); j.classList.remove('con-pizarra'); j.style.height = ''; c.style.cssText = ''; ajustar(); $('#pizarra')?.focus({ preventScroll: true }); };
// La pregunta se reduce lo justo para que quepan ella, las respuestas y la pizarra sin desplazarse.
const encajar = () => {
  const j = $('.con-pizarra'); if (!j) return; const c = $('.carta'), z = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z')) || 1, lado = innerWidth > innerHeight && innerWidth >= 640, h = $('header');
  const alto = innerHeight - h.getBoundingClientRect().height - 30; j.style.height = alto / z + 'px';
  const tope = () => lado ? alto - (c.getBoundingClientRect().top - j.getBoundingClientRect().top) : alto * (innerWidth > 600 ? .56 : partida.dada === null ? .5 : .66);
  let k = 1; do { c.style.cssText = `zoom:${k};--z:${z * k}`; k -= .05; } while (k > .55 && c.getBoundingClientRect().height > tope() + 1);
  c.style.maxHeight = tope() / (z * (k + .05)) + 'px'; c.scrollTop = 0;
};
const medirCab = () => document.documentElement.style.setProperty('--cab', $('#cabecera').offsetHeight + 'px');
addEventListener('resize', () => { medirCab(); encajar(); });
new ResizeObserver(medirCab).observe($('#cabecera'));
// En tabletas la pregunta entera tiene que caber: si no cabe, se reducen un poco los dibujos.
const ajustar = () => {
  if ($('.con-pizarra')) return encajar();
  const d = document.documentElement, l = innerWidth < 600 ? [] : [...document.querySelectorAll('.ops.imgs svg,.lamina svg')]; if (!l.length || d.scrollHeight <= innerHeight + 1) return;
  const h = l.map(s => s.clientHeight || s.getBoundingClientRect().height);
  for (let k = .92; k > .55 && d.scrollHeight > innerHeight + 1; k -= .08) l.forEach((s, i) => { s.style.cssText += `;height:${h[i] * k}px;width:auto;max-width:100%;margin-inline:auto`; });
};
// Si la hoja tapa la respuesta correcta, se sube lo justo para verla.
const verRespuesta = () => { const b = $('.op.ok') || $('.tablero'), h = $('.expl'); if (!b || !h) return; const s = b.getBoundingClientRect().bottom + 14 - h.getBoundingClientRect().top; if (s > 0) scrollBy({ top: s, behavior: EFECTOS.calma.matches ? 'auto' : 'smooth' }); };
const responder = k => {
  if (!partida || partida.dada !== null) return;
  const { id } = partida.items[partida.i], q = leer(...id), ok = k === q.bien, f = id.join('/');
  partida.dada = (partida.dadas ||= [])[partida.i] = k; partida.res[partida.i] = ok; $('#ensena')?.remove();
  if (partida.modo === 'duelo') guardar();
  else if (partida.estudio) { if (ok) partida.bien++; else partida.items.push(item(id)); }
  else {
  const c = yo.asig[partida.k || clave(yo.etapa, materiaDe(id))] ||= [0, 0]; DIARIO.apuntar(yo, yo.etapa, partida.k ? materia(partida.k) : materiaDe(id), ok); c[1]++; yo.respuestas++;
  const v = vistasDe(id[0], id[1]); v[id[2]] = (v[id[2]] || 0) + 1;
  if (ok) { c[0]++; yo.aciertos++; yo.racha++; yo.mejorRacha = Math.max(yo.mejorRacha, yo.racha); if (partida.repaso) { yo.repasadas++; (yo.reparos ||= {})[yo.etapa] = (yo.reparos[yo.etapa] || 0) + 1; } DIARIO.acertar(yo, f); yo.fallos = yo.fallos.filter(x => x !== f); }
  else { yo.racha = 0; DIARIO.fallar(yo, f); if (!yo.fallos.includes(f)) yo.fallos.push(f); }
  guardar(); }
  callar(); sonar(ok ? SI : esMini(id[0]) ? [[294, 0, .16], [220, .13, .26]] : NO); corregir(q);
  if (!(esMini(id[0]) && hablaSola())) $('#aviso').textContent = (ok ? 'Correcto. ' : 'Incorrecto. ') + q.x + (q.m ? ' ' + q.m : '');
  const s = $('#seguir'); s.focus({ preventScroll: true }); if (partida.estudio && !esMini(id[0])) $('.sin-prisa').textContent = `${partida.bien} de ${partida.total} aprendidas`; verRespuesta();
  if (ok) EFECTOS.estallar($('.op.ok') || $('.tablero'), !partida.estudio && yo.racha > 4 ? 44 : 24);
};
// Lo que se ha fallado en la partida, con su respuesta, para verlo una vez más antes de seguir.
const aprender = l => l.length ? `<section class="aprender"><h2>Para recordar</h2><ul>${l.map(q => `<li><span>${esc(q.p).replace('___', '…')}</span><b>${esc(buena(q))}</b>${esc(q.x)}${recuerda(q)}</li>`).join('')}</ul></section>` : '';
const lograda = (si, m) => si ? `<div class="nuevo dorado">${medalla(true)}<div><b>¡Dominas ${nombreDe(yo.etapa, m)}!</b><br>${CURSOS[yo.etapa][2]}</div></div>` : '';
const premios = l => l.map(l => `<div class="nuevo">${medalla(true)}<div><b>Logro: ${l[1]}</b><br>${l[2]}</div></div>`).join('');
// Se puede volver a ver lo contestado, con su explicación, pero no cambiar la respuesta.
const moverse = n => { const i = partida.i + n; if (i < 0 || (n > 0 && partida.dada === null) || i >= partida.items.length) return; callar(); partida.i = i; partida.dada = partida.dadas?.[i] ?? null; partida.repaso_i = partida.dada !== null; $('#aviso').textContent = ''; pregunta(); };
const seguir = () => {
  callar();
  if (partida.i < partida.items.length - 1) return partida.modo === 'duelo' ? conExtras(E => E.pase(partida, () => moverse(1))) : moverse(1);
  if (partida.modo) { const p = partida; partida = null; ruta = 'fin'; yo.partidas++; return conExtras(E => E.fin(p)); }
  if (partida.estudio) { const n = partida.total, m = esMini(partida.items[0].id[0]); partida = null; ruta = 'fin'; pintar(`<div class="fin calma">${miCara()}<h1>Tema repasado</h1><p>Has contestado bien las ${n} preguntas. Vuelve cuando quieras.</p><div class="fila centro"><button class="boton" data-ir="${m ? 'estudio' : 'tema'}">Seguir estudiando</button></div></div>`); return; }
  const malas = partida.items.filter((_, i) => !partida.res[i]).map(i => leer(...i.id));
  const c = partida.res.filter(Boolean).length, total = partida.items.length, { k, nivel: n, repaso } = partida, mini = esMini(partida.items[0].id[0]);
  const nota = Math.round(c * 10 / total); // las partidas cortas de Infantil se guardan también sobre 10
  let e = 0; const m = !repaso && materia(k), yaDominada = m && dominada(yo.etapa, m);
  if (!repaso) { const a = nivelDe(k, n); yo.niveles[k + '-' + n] = { mejor: Math.max(a.mejor, nota), veces: a.veces + 1, mejoro: a.mejoro || (a.veces > 0 && nota > a.mejor) }; e = estrellasDe(nota); }
  yo.partidas++;
  const nuevos = revisarLogros(); guardar(); partida = null; ruta = 'fin'; const gana = lograda(m && !yaDominada && dominada(yo.etapa, m), m);
  // Casillas con estrella: 6, 8 y 10 aciertos (o su equivalente en las partidas cortas).
  const hitos = repaso ? [] : [6, 8, 10].map(x => Array.from({ length: total }, (_, i) => i + 1).find(h => Math.round(h * 10 / total) >= x)), llega = repaso ? c === total : e > 0;
  const lista = mini ? '' : aprender(malas);
  const cab = `<div class="fin">${joven() ? CARRERA.marcador(c, total, figura(yo.avatar)) : CARRERA.pintar({ total, hitos, avatar: vestido(yo.avatar, yo.ropa) })}<div class="tras"><h1>${c} de ${total}</h1>`;
  const queda = fallosDe(yo.etapa).length, falta = Math.max(0, MINIMO - c);
  let texto, botones;
  if (repaso) {
    texto = `<p>${queda ? `Te ${queda === 1 ? 'queda 1 pregunta' : `quedan ${queda} preguntas`} por repasar.` : 'Ya no te queda nada por repasar hoy.'} Lo que has fallado volverá dentro de unos días para que no se olvide.</p>`;
    botones = `${queda ? '<button class="boton" data-repaso="1">Seguir repasando</button>' : ''}<button class="boton blanco" data-ir="patio">Volver al patio</button>`;
  } else if (mini) { texto = tres(e); botones = '<button class="boton" data-nivel="0">Jugar otra vez</button><button class="boton blanco" data-ir="patio">Otro juego</button>'; }
  else {
    texto = `${tres(e)}<p>${e === 3 ? 'Tienes las 3 estrellas de este nivel.' : e ? 'Nivel superado. Con ' + (e === 1 ? '8 aciertos tienes 2 estrellas.' : '10 aciertos tienes las 3 estrellas.') : `Te ${falta === 1 ? 'ha faltado 1 acierto' : `han faltado ${falta} aciertos`} para llegar a la meta.`}</p>`;
    const hay = n < 2 && abierto(k, n + 1);
    botones = `${hay ? `<button class="boton" data-nivel="${n + 1}">Nivel ${n + 2}</button>` : ''}${malas.length ? `<button class="boton${hay ? ' blanco' : ''}" data-repaso="1">Repasar mis fallos</button>` : ''}<button class="boton blanco" data-nivel="${n}">Jugar otra vez</button><button class="boton blanco" data-ir="patio">Otra asignatura</button>`;
  }
  pintar(`${cab}${texto}<div class="fila">${conCuadro(yo.etapa) && pinceladas(yo.etapa) ? `<button class="boton pinta" data-ir="cuadro">${I_BROCHA}Pintar mi cuadro (${pinceladas(yo.etapa)})</button>` : ''}${botones}</div>${gana}${premios(nuevos)}${lista}</div></div>`);
  (joven() ? CARRERA.contar : CARRERA.correr)({ aciertos: c, total, hitos, estrellas: repaso ? (llega ? 3 : 0) : e, llega, sonar, decir: t => { if (hablaSola() && ruta === 'fin') decir(t, 'es-ES'); }, fin: () => {
    if (llega) EFECTOS.fiesta();
    if (llega || nuevos.length) sonar([[523, 0, .16], [659, .12, .16], [784, .24, .16], [1047, .36, .4]]);
  } });
};

// ---------- Eventos ----------
const JUGAR = JUEGOS({ SI, NO, pintar, esc, yo, sonar, guardar, decir: (t, l) => { if (hablaSola()) decir(t, l); }, ayuda: {
  conCuadro: () => conCuadro(yo.etapa), cara: () => CARAS[yo.avatar] || CARAS.zorro, caras: CARAS, lamina: (...a) => conEstudio(E => E.jugarLamina(...a)), volver: () => volver('menu', 'Menú'),
  niveles: e => Object.entries(BANCO[bancoDe(e)] || {}).filter(([k]) => k !== 'ingles').flatMap(x => x[1]).filter(Boolean) } });
document.addEventListener('click', e => {
  if (e.target.closest('[data-despierta]')) { $('#dormir').remove(); return EFECTOS.musica(hayMusica()); }
  if (hayMusica() && !e.target.closest('.mesa')) EFECTOS.musica(true);
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.ir) { if (d.ir === 'perfil') { visto = yo.etapa; vista = 'materias'; } ir(d.ir); }
  else if (d.asig) { if (d.de) { yo.etapa = d.de; vestir(); guardar(); } conPreguntas(() => { actual = d.asig; if (sinLeer(yo.etapa)) empezar(0); else ir('asignatura'); }); }
  else if (d.nivel) conPreguntas(() => empezar(+d.nivel));
  else if (d.repaso) conPreguntas(repasar);
  else if (extras?.clic(d, b)) return;
  else if (d.cancion) { const k = joven() ? 'joven' : 'nino'; (yo.cancion ||= {})[k] = ((yo.cancion[k] || 0) + 1) % 3; yo.sonido = true; if (!yo.vol.musica) yo.vol.musica = yo.antes?.musica || 60; guardar(); volumenes(); EFECTOS.cancion(yo.cancion[k]); EFECTOS.musica(hayMusica()); verMesa(); b.outerHTML = botonCancion(); }
  else if (estudio?.clic(d, b)) return;
  else if (b.id === 'ensena') { if (leer(...partida.items[partida.i].id).t) PIEZAS.rendirse($('.tablero')); responder(-1); }
  else if (d.op) responder(+d.op);
  else if (d.juego) conPreguntas(() => { ruta = 'juegos'; callar(); JUGAR.abrir(d.juego); });
  else if (b.id === 'ver-texto') { $('.oye').classList.add('abierto'); b.remove(); }
  else if (d.previa) moverse(-1);
  else if (b.id === 'seguir') seguir();
  else if (b.id === 'voz') leerPregunta();
  else if (b.id === 'oir') { callar(); oirTexto(leer(...partida.items[partida.i].id).oye); }
  else if (b.id === 'pizarra') abrirPizarra();
  else if (d.brocha !== undefined) { brocha = d.brocha; document.querySelectorAll('[data-brocha]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
  else if (d.cuadro) { const l = cuadrosDe(yo.etapa); l.push({ a: d.cuadro, c: {} }); guardar(); PANTALLAS.cuadro(); }
  else if (d.calla) { // un toque calla solo esa cosa y otro la devuelve a como estaba
    const k = d.calla; if (!yo.sonido) { yo.sonido = true; yo.vol[k] ||= (yo.antes ||= {})[k] || 60; } else if (yo.vol[k]) { (yo.antes ||= {})[k] = yo.vol[k]; yo.vol[k] = 0; } else yo.vol[k] = yo.antes?.[k] || 60;
    guardar(); volumenes(); verMesa(); EFECTOS.musica(hayMusica()); if (k === 'voz') yo.vol.voz ? probarVoz() : callar(); else sonar([[523, 0, .14]]); }
  else if (b.id === 'sonido') { const callada = yo.sonido && hayMusica() && !EFECTOS.sonando; if (!callada) yo.sonido = !yo.sonido; guardar(); if (!yo.sonido) callar(); EFECTOS.musica(hayMusica()); verMesa(); sonar([[523, 0, .14]]); }
  else if (d.voz) { yo.voz = d.voz; if (!yo.vol.voz) yo.vol.voz = 100; yo.sonido = true; guardar(); verMesa(); EFECTOS.musica(hayMusica()); probarVoz(); }
  else if (d.idioma) hablarEn(d.idioma);
  else if (b.id === 'instalar') instalar();
  else if (d.etapa) { yo.etapa = d.etapa; vestir(); guardar(); ir(trasCurso); }
  else if (d.vista) { vista = d.vista; const y = scrollY; PANTALLAS.perfil(); scrollTo(0, y); $(`[data-vista=${vista}]`).focus({ preventScroll: true }); }
  else if (d.ver) { visto = d.ver; vista = 'materias'; PANTALLAS.perfil(); $('.vista').scrollIntoView({ block: 'nearest' }); }
  else if (d.estilo) { yo.estilo = d.estilo; guardar(); vestir(); if (ruta === 'entrada') { const n = $('#apodo').value, a = $('#edad').value, c = $('[data-avatar][aria-pressed=true]').dataset.avatar; verPortada(c, n); document.querySelectorAll('[data-estilo]').forEach(x => x.setAttribute('aria-pressed', x === b)); } else { const y = scrollY; PANTALLAS[ruta](); scrollTo(0, y); } }
  else if (d.jugador !== undefined) { if (!d.jugador) ir('menu'); else if (d.jugador === 'nuevo' && !yo.nombre) ir('entrada'); else cambiarJugador(d.jugador); }
  else if (d.quita) { if (b.classList.contains('seguro')) { try { localStorage.setItem(OTROS, JSON.stringify(perfiles().filter(p => p.id !== d.quita))); } catch {} PANTALLAS.jugadores(); } else { b.classList.add('seguro'); b.textContent = '¿Borrar su progreso?'; } }
  else if (d.avatar) { document.querySelectorAll('[data-avatar]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#ficha').innerHTML = figura(d.avatar); }
});
// Reguladores: el cambio se oye mientras se mueve. Mover uno con todo silenciado vuelve a encender el sonido.
document.addEventListener('input', e => {
  if (e.target.id === 'apodo') { const t = e.target, n = conMayuscula(t.value); if (n !== t.value) { const p = t.selectionStart; t.value = n; t.setSelectionRange(p, p); } return $('#tiza').outerHTML = TIZA(esc(n.trim()), [...n.trim()].length); }
  // Al poner la edad se ve ya el diseño que le toca.
  if (e.target.id === 'edad') { const v = +e.target.value; if (v < 3 || v > 99) return; const era = joven(); delete yo.estilo; yo.edad = v; if (joven() !== era) { vestir(); verPortada($('[data-avatar][aria-pressed=true]').dataset.avatar, $('#apodo').value); document.querySelectorAll('[data-estilo]').forEach(x => x.setAttribute('aria-pressed', (x.dataset.estilo === 'joven') === joven())); } return; }
  const k = e.target.dataset?.vol; if (!k) return;
  yo.vol[k] = +e.target.value; yo.sonido = true; verMesa();
  volumenes(); EFECTOS.musica(hayMusica());
});
const verPortada = (a, n) => { $('.portada').outerHTML = portada(a, conMayuscula(n.trim())); };
const ponerIdioma = async k => { if (k !== 'es') await bajar('datos/' + k); IDIOMA.poner(k); };
const hablarEn = async k => {
  const n = $('#apodo')?.value; try { await ponerIdioma(k); } catch { return esperar(ponerIdioma(k), () => hablarEn(k)); }
  yo.idioma = k; guardar(); $('#cabecera').innerHTML = ''; ir(ruta === 'entrada' ? 'entrada' : 'menu'); if (n) $('#apodo').value = n;
};
const probarVoz = () => { callar(); if (hayVoz && yo.vol.voz) decir(LECTURA.SALUDO, 'es-ES'); };
document.addEventListener('change', e => { const k = e.target.dataset?.vol; if (!k) return; guardar(); if (k === 'efectos') sonar([[523, 0, .14], [784, .1, .24]]); if (k === 'voz') probarVoz(); });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id !== 'alta') return; yo.avatar = $('.avatares [aria-pressed=true]').dataset.avatar; yo.nombre = conMayuscula($('#apodo').value.trim()) || NOMBRES_CARA[yo.avatar]; { const v = Math.round(+$('#edad').value); if (v >= 3 && v <= 99) yo.edad = v; else delete yo.edad; } vestir(); guardar(); ir(yo.etapa ? 'menu' : 'cursos'); });
addEventListener('keydown', e => { if (ruta === 'jugar' && /^[1-4]$/.test(e.key) && !e.repeat) document.querySelectorAll('.op')[e.key - 1]?.click(); });

// Si la página se actualiza a mitad de un nivel, se recupera la partida.
const arrancar = async d => {
  if (d?.partida) $('#intro')?.remove(); else presentar();
  if (yo.idioma !== 'es') try { await ponerIdioma(yo.idioma); } catch {}
  if (d?.partida) try { await conLaminas(); } catch { d = null; }
  if (yo.nombre && d?.partida && yo.etapa) try { await cargar(yo.etapa); if (d.partida.items.some(i => conMapa(i.id))) await bajar('mapas'); } catch { d = null; }
  if (yo.nombre && d?.partida?.items?.every(i => leer(...i.id))) { partida = d.partida; actual = d.actual || actual; ruta = 'jugar'; pregunta(); } else { ruta = yo.nombre ? 'menu' : 'entrada'; ir(ruta); }
  // Con el menú ya a la vista, se adelanta lo que se va a necesitar: los dibujos y las preguntas del curso elegido.
  requestAnimationFrame(() => setTimeout(() => conLaminas().then(() => yo.etapa && cargar(yo.etapa)).catch(() => {}), 60));
};
// Copia en el dispositivo: el juego abre al momento y funciona sin conexión. Si llega una versión nueva, se cambia al estar en el menú.
let hayVersion = false;
// ---------- App instalable ----------
addEventListener('beforeinstallprompt', e => { e.preventDefault(); aviso = e; if (ruta === 'app' || ruta === 'menu') PANTALLAS[ruta](); });
addEventListener('appinstalled', () => { aviso = null; bajarTodo(); if (ruta === 'app') ir('menu'); });
// La app guarda todos los cursos para poder jugar sin conexión.
const ATLAS_TODOS = 'fondo-espana fondo-europa fondo-mundo fronteras-mundo mundo comunidades provincias capitales rios-espana relieve-espana lagos-espana costas-espana europa capitales-europa rios-europa relieve-europa continentes rios-mundo lagos-mundo relieve-mundo mares norteamerica centroamerica sudamerica africa asia oceania cuerpo-partes cuerpo-huesos cuerpo-organos'.split(' ');
const bajarTodo = async () => { try { await navigator.serviceWorker.ready; for (const f of ['datos/ca', 'datos/eu', 'datos/gl', ...new Set(Object.keys(CURSOS).map(c => 'datos/' + bancoDe(c).slice(1))), 'mapas', 'estudio', 'extras', 'problemas', 'datos/mentales', ...ATLAS_TODOS.map(m => 'atlas/' + m)]) await fetch(f + '.js'); } catch {} };
if (!esTienda && esApp() && 'serviceWorker' in navigator) addEventListener('load', () => setTimeout(bajarTodo, 3000));
if (!esTienda && 'serviceWorker' in navigator && self === top && /^https?:$/.test(location.protocol)) {
  const habia = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!habia) return; if (ruta === 'menu') location.reload(); else hayVersion = true; });
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
// ---------- Presentación: BluStudios y barra de carga ----------
// Dura unos segundos y se aprovecha para traer los dibujos, las letras y las preguntas del curso. Con un toque se pasa antes.
const presentar = () => {
  const cortina = $('#intro'); if (!cortina) return;
  const quitar = () => { try { sessionStorage.recreoIntro = 1; } catch {} cortina.classList.add('fuera'); pantalla.inert = $('#cabecera').inert = false; setTimeout(() => cortina.remove(), 450); };
  pantalla.inert = $('#cabecera').inert = true;
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, LOGO = quieto ? 1600 : 4300, CARGA = quieto ? 900 : 2600, FRASES = joven() ? ['Encendiendo las luces…', 'Preparando las preguntas…', 'Casi está…', '¡Todo listo!'] : ['Pintando la rayuela…', 'Sacando punta a los lápices…', 'Abriendo la puerta del cole…', '¡Todo listo!'];
  const pasos = [conLaminas(), document.fonts?.ready, document.fonts?.load?.('700 20px Nunito'), yo.etapa && conLaminas().then(() => cargar(yo.etapa)), new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r))];
  let listos = 0, inicio = performance.now(), logo = true, prisa = false; pasos.forEach(p => Promise.resolve(p).catch(() => {}).then(() => listos++));
  cortina.querySelector('.via svg').innerHTML = figura(yo.avatar); if (hayMusica()) EFECTOS.musica(true);
  cortina.addEventListener('pointerdown', () => { if (logo) inicio = -1e9; else prisa = true; });
  // Sin un toque, el navegador no deja que suene nada: si hace falta, al final de la carga se pide uno.
  const entrar = () => { if (!hayMusica() || !EFECTOS.audio || EFECTOS.audio.state === 'running') return quitar(); cortina.classList.add('lista'); const b = cortina.querySelector('.empezar'); b.hidden = false; b.focus(); cortina.addEventListener('click', () => { EFECTOS.musica(true); quitar(); }, { once: true }); };
  const paso = () => {
    const t = performance.now() - inicio;
    if (logo) { if (t >= LOGO) { logo = false; inicio = performance.now(); cortina.classList.add('carga'); } return requestAnimationFrame(paso); }
    // Lo que se ve es lo más lento de las dos cosas: el tiempo de la animación o la carga real. Si algo falla o tarda demasiado, se entra igual.
    const tarde = t > 9000, v = Math.min(prisa ? 1 : t / CARGA, tarde ? 1 : .15 + .85 * listos / pasos.length, 1), n = Math.round(v * 100);
    cortina.style.setProperty('--c', v); cortina.setAttribute('aria-valuenow', n);
    const f = FRASES[Math.min(3, Math.floor(v * 3.01))], e = cortina.querySelector('.frase'); if (e.dataset.f !== f) e.textContent = e.dataset.f = f;
    if (v >= 1) return setTimeout(entrar, 350);
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
};
if (!$('#intro') && hayMusica()) EFECTOS.musica(true);
for (const t of ['pointerup', 'keydown']) addEventListener(t, function f(e) { if (e.target.closest?.('.mesa')) return; if (hayMusica()) EFECTOS.musica(true); removeEventListener(t, f, true); }, true);
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ partida, actual }));
hot?.ready ? hot.ready(arrancar) : arrancar(hot?.data);
}
