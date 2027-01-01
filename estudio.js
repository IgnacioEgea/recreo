// Modo de estudio: apuntes, tarjetas, preguntas sin prisa, mapas mudos, siluetas y mapas mentales. Va aparte del juego y no toca estrellas, fallos ni pinceladas.
// Se descarga la primera vez que se entra. Los mapas están en atlas/*.js (uno por mapa) y los mapas mentales en datos/mentales.js.
const ATLAS = {};
const ESTUDIO = ({ SI, NO, joven, guardar, pintar, esc, yo, decir, sonar, volver, ir, bajar, esperar, barajar, leer, conMapas, niveles, nombreDe, materias, practicar, esTienda }) => {
  const $ = s => document.querySelector(s), todos = s => [...document.querySelectorAll(s)], V = 'http://www.w3.org/2000/svg';
  const mini = () => yo.etapa.startsWith('inf'), chico = () => mini() || /^p[12]$/.test(yo.etapa), ingles = () => yo.etapa.startsWith('en');
  const nota = s => /^\S[ ,]/.test(s) ? s : mayus(s); // «v es la rapidez»: el símbolo de una fórmula no se pone en mayúscula
  const bien = ok => sonar(ok ? SI : NO);
  const mayus = s => s && s[0].toUpperCase() + s.slice(1), cabeza = (atras, rotulo, titulo, extra = '') => `<div class="tope">${volver(atras, rotulo)}<h1>${titulo}</h1>${extra}</div>`;
  let asig = '', tema = 0, mental = null, idMapa = '', grupo = '', modo = 'ver';
  const esIngles = () => ingles() || asig === 'ingles';

  // ---------- Portada ----------
  const DIB = {
    mudos: '<rect width="120" height="80" fill="#9fdcf5"/><path d="M14 20l26-8 18 8 30-6 16 10-8 26-22 6-10 16-30-4-8-20z" fill="#fff4dc" stroke="#c9a86a" stroke-width="2.500"/><path d="M58 20l30-6 16 10-8 26-26 4z" fill="#ffd034" stroke="#c9a86a" stroke-width="2.500"/><path d="M76 46c-8-12-10-16-10-20a10 10 0 0 1 20 0c0 4-2 8-10 20z" fill="#f2643d"/><circle cx="76" cy="26" r="4" fill="#fff"/>',
    siluetas: '<rect width="120" height="80" fill="#ffe1c2"/><path d="M20 60q-4-30 16-34l-4-14 12 8 8-10 4 14q24 2 26 22l14-8-4 16q-6 14-20 14H30q-8 0-10-8z" fill="#10214a"/><text x="98" y="36" font-family="Baloo 2,sans-serif" font-weight="800" font-size="34" fill="#f2643d" text-anchor="middle">?</text>',
    mentales: '<rect width="120" height="80" fill="#d9f2e3"/><path d="M60 40Q40 40 28 20M60 40Q40 40 28 60M60 40q20 0 32-20M60 40q20 0 32 20" fill="none" stroke="#1f8a5b" stroke-width="3.500"/><rect x="40" y="29" width="40" height="22" rx="11" fill="#1847aa"/><rect x="8" y="10" width="32" height="18" rx="9" fill="#ffd034"/><rect x="8" y="52" width="32" height="18" rx="9" fill="#f2643d"/><rect x="80" y="10" width="32" height="18" rx="9" fill="#ff8fc0"/><rect x="80" y="52" width="32" height="18" rx="9" fill="#4aa8ff"/>',
    tarjetas: '<rect width="120" height="80" fill="#e6dcfa"/><rect x="22" y="18" width="50" height="40" rx="7" fill="#a06bd8" transform="rotate(-9 47 38)"/><rect x="46" y="20" width="52" height="42" rx="7" fill="#fff" stroke="#a06bd8" stroke-width="2.500"/><path d="M56 34h32M56 43h32M56 52h20" stroke="#c9b6ea" stroke-width="4" stroke-linecap="round"/>'
  };
  Object.assign(DIB, {'cuerpo-partes': '<rect width="120" height="80" fill="#ffe3c8"/><circle cx="60" cy="24" r="15" fill="#ffcfa3" stroke="#8f7548" stroke-width="2"/><path d="M45 22q2-16 15-16t15 16q-6-8-15-8t-15 8z" fill="#8a4b25"/><circle cx="55" cy="25" r="2"/><circle cx="65" cy="25" r="2"/><path d="M55 31q5 4 10 0" fill="none" stroke="#a33b45" stroke-width="2" stroke-linecap="round"/><path d="M44 43h32l16 16-7 6-11-9v24H46V56l-11 9-7-6z" fill="#4aa8ff"/>','cuerpo-huesos': '<rect width="120" height="80" fill="#cfd9fb"/><path d="M60 8c-18 0-27 12-27 26 0 9 4 14 9 17v10h36V51c5-3 9-8 9-17C87 20 78 8 60 8z" fill="#fffaf0" stroke="#8f7548" stroke-width="2.500"/><circle cx="49" cy="35" r="7" fill="#10214a"/><circle cx="71" cy="35" r="7" fill="#10214a"/><path d="M60 43l-4 7h8zM51 54v7M60 54v7M69 54v7" fill="#10214a" stroke="#10214a" stroke-width="1.500"/>','cuerpo-organos': '<rect width="120" height="80" fill="#ffe0e3"/><path d="M52 18C38 12 24 34 24 58c0 8 20 6 28 0zM68 18c14-6 28 16 28 40 0 8-20 6-28 0z" fill="#ffa9a0" stroke="#a8503e" stroke-width="2.500"/><path d="M60 6v22" stroke="#5fb3dd" stroke-width="7" stroke-linecap="round"/><path d="M62 70C48 60 46 48 54 44q6-2 8 4 4-6 10-3c7 5 2 17-10 25z" fill="#d83a48"/>' });
  const carta = (ruta, d, t, s) => `<button class="juego-b" data-ir="${ruta}"><svg viewBox="0 0 120 80" class="apaisado" aria-hidden="true">${DIB[d]}</svg><span><b>${t}</b><small>${s}</small></span></button>`;
  // Lo que ya se ha mirado: yo.est.v['curso/materia/tema'] = letras de los formatos; yo.est.u = lo último, para seguir por ahí; yo.est.m = mejor ronda de cada mapa.
  const est = () => { const e = yo.est ||= {}; e.v ||= {}; e.m ||= {}; return e; }, clave = (a, n) => `${yo.etapa}/${a}/${n}`, visto = (a, n, f) => (est().v[clave(a, n)] || '').includes(f);
  const anotar = f => { const e = est(), k = clave(asig, tema); if (!(e.v[k] || '').includes(f)) e.v[k] = (e.v[k] || '') + f; e.u = [yo.etapa, asig, tema, f]; guardar(); };
  const FORMATOS = [['apuntes', 'a', 'Apuntes', 'Lee lo importante', '<path d="M5 3h11l4 4v14H5zM15 3v5h5M8.500 12h7M8.500 16h7"/>'], ['tarjetas', 't', 'Tarjetas', 'Da la vuelta y comprueba', '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 7V3.500h13V17h-5"/>'], ['practica', 'p', 'Preguntas', 'Sin prisa y sin puntos', '<circle cx="12" cy="12" r="9.500"/><path d="M9 9.500a3 3 0 116 0c0 2-3 2-3 4.500M12 17.500v.1"/>']];
  const trazoI = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ficha2 = a => `<span class="ficha-i" style="--f1:${(ICONO_M[a] || ICONO_M.lengua)[1]};--f2:${(ICONO_M[a] || ICONO_M.lengua)[2]}">${iconoDe(a, '#fff')}</span>`;
  const porcion = (n, t) => `<span class="medida fina"><i style="width:${t ? 100 * n / t : 0}%"></i></span>`;
  const seguir = () => { const u = est().u; if (!u || u[0] !== yo.etapa || !materias().some(([k]) => k === u[1])) return ''; const N = niveles(u[1])[u[2]], f = FORMATOS.find(x => x[1] === u[3]); return N && f ? `<button class="seguir" data-seguir="1">${ficha2(u[1])}<span><small>Sigue por donde ibas</small><b>${esc(nombreDe(u[1]))}: ${esc(nombreTema(N.nombre, u[2]))}</b></span><em>${f[2]}</em></button>` : ''; };
  const portada = () => mini() ? pintar(`${cabeza('menu', 'Menú', 'Estudiar', '<button class="salir" data-ir="cursos-estudio">Cambiar curso</button>')}
    <h2 class="sub">Asignaturas</h2><div class="patio">${materias().map(([k, n, d]) => `<button class="zona" data-estudia="${k}">${d}<span class="pie">${n}</span></button>`).join('')}</div>
    <h2 class="sub">Más cosas</h2><div class="sala">${carta('fotos', 'tarjetas', 'Tarjetas', 'Toca un dibujo y escucha cómo se llama')}${carta('siluetas', 'siluetas', 'Adivina la silueta', 'Animales y cosas')}${carta('cuerpo', 'cuerpo-partes', 'Mi cuerpo', 'Toca cada parte y escucha su nombre')}</div>`)
    : pintar(`${cabeza('menu', 'Menú', 'Estudiar', `<button class="salir curso-e" data-ir="cursos-estudio"><b>${esc(nombreDe())}</b><span>Cambiar curso</span></button>`)}${seguir()}
    <div class="estudio-c"><section><h2 class="sub">Asignaturas</h2><div class="asigs">${materias().map(([k, n]) => { const N = niveles(k).filter(x => x.ids.length).length, v = Array.from({ length: N }, (_, i) => est().v[clave(k, i)] ? 1 : 0).reduce((a, b) => a + b, 0); return `<button class="asig-e" data-estudia="${k}">${ficha2(k)}<span><b>${n}</b><small>${v} de ${N} temas</small>${porcion(v, N)}</span></button>`; }).join('')}</div></section>
    <section><h2 class="sub">Láminas</h2><div class="sala laminas-e">${carta('mudos', 'mudos', 'Mapas', 'Países, ríos, montañas y ciudades')}${carta('cuerpo', 'cuerpo-huesos', 'Cuerpo humano', 'Huesos, órganos y partes')}${carta('mentales', 'mentales', 'Mapas mentales', 'Cada tema, de un vistazo')}${carta('siluetas', 'siluetas', 'Siluetas', 'Adivina qué es por su forma')}</div></section></div>`);

  // ---------- Una asignatura ----------
  const SALTA = /^(¿Qué término corresponde|¿Cuál es la definición|¿Para qué sirve la fórmula|Which word or phrase means|What does «)/;
  const contenido = n => {
    const N = niveles(asig)[n], q = N.ids.map(id => leer(...id)).filter(Boolean), def = N.g || [];
    return { nombre: N.nombre, ids: N.ids, def, formulas: q.filter(x => x.junto), clases: q.filter(x => x.t === 'clases'), pares: q.filter(x => x.t === 'pares'), orden: q.filter(x => x.t === 'orden' && !x.junto),
      dudas: q.filter(x => (!x.t || x.t === 'escribe') && !SALTA.test(x.p)) };
  };
  const nombreTema = (n, i) => /^Nivel \d/.test(n) ? `Parte ${i + 1}` : n;
  const pantallaAsig = () => {
    const L = niveles(asig);
    pintar(`${cabeza('estudio', 'Estudiar', esc(nombreDe(asig)))}<div class="temas">${L.map((n, i) => { if (!n.ids.length) return ''; const c = contenido(i); return `<section class="tema tema-e"><header><span class="num-t">${i + 1}</span><div><h2>${esc(nombreTema(n.nombre, i))}</h2>${c.def.length ? `<p>${esc(c.def.slice(0, 4).map(([t]) => mayus(t)).join(' · '))}</p>` : ''}</div></header><div class="formatos">${FORMATOS.filter(f => f[0] !== 'tarjetas' || cartas(c, true).length > 3).map(([k, f, t, s, d]) => `<button type="button" data-${k}="${i}" class="${visto(asig, i, f) ? 'visto' : ''}">${trazoI(d)}<span><b>${t}</b><small>${s}</small></span></button>`).join('')}</div></section>`; }).join('')}</div><div id="sus-mapas"></div>`);
    conMentales(() => { const l = mios(asig), s = $('#sus-mapas'); if (s && l.length) s.innerHTML = `<h2 class="sub">Mapas mentales</h2><div class="sala">${l.map(boton).join('')}</div>`; });
  };
  const respuesta = q => q.imgs ? verDibujo(q.imgs[q.bien]) : esc(q.t === 'escribe' ? q.r[0] : q.o[q.bien]);
  const imagen = q => q.img ? `<div class="mini-lamina">${verDibujo(q.img)}</div>` : '';
  const apuntes = () => {
    const c = contenido(tema), bl = (t, h) => h ? `<section class="apunte"><h2>${t}</h2>${h}</section>` : '', pregunta = q => esc(q.p.replace('___', '…'));
    pintar(`${cabeza('tema', esc(nombreDe(asig)), 'Apuntes')}<p class="adulto">${esc(nombreTema(c.nombre, tema))}</p><div class="apuntes"${esIngles() ? '' : ' lang="es"'}>
      ${bl('Conceptos', c.def.length && `<dl>${c.def.map(([t, d]) => `<div><dt>${esc(mayus(t))}</dt><dd>${esc(mayus(d))}.</dd></div>`).join('')}</dl>`)}
      ${bl('Fórmulas', c.formulas.length && `<ul class="formulas">${c.formulas.map(q => `<li><b>${esc(q.pz.join(' '))}</b><span>${esc(mayus(q.p.replace(/^Monta la fórmula: /, '')))}. ${esc(nota(q.x))}</span></li>`).join('')}</ul>`)}
      ${bl('Para clasificar', c.clases.map(q => `<h3>${pregunta(q)}</h3><div class="grupos">${q.cl.map(([t, l]) => `<div><b>${esc(t)}</b>${l.map(x => `<span>${esc(x)}</span>`).join('')}</div>`).join('')}</div><p>${esc(q.x)}</p>`).join(''))}
      ${bl('Lo que va junto', c.pares.map(q => `<h3>${pregunta(q)}</h3><table>${q.pr.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</table><p>${esc(q.x)}</p>`).join(''))}
      ${bl('En orden', c.orden.map(q => `<h3>${pregunta(q)}</h3>${q.flecha ? `<ol class="pasos-o">${q.pz.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : `<p class="frase">${esc(q.pz.join(' '))}</p>`}<p>${esc(q.x)}</p>`).join(''))}
      ${bl('Preguntas y respuestas', c.dudas.length && `<p class="nota">Piensa la respuesta y toca la pregunta para comprobarla.</p>${c.dudas.map(q => `<details><summary>${pregunta(q)}</summary>${q.lee || q.oye ? `<blockquote class="lee" lang="en">${esc(q.lee || q.oye)}</blockquote>` : ''}${imagen(q)}${q.imgs ? `<div class="mini-lamina">${respuesta(q)}</div>` : `<p><strong>${respuesta(q)}</strong></p>`}<p>${esc(q.x)}</p></details>`).join('')}`)}</div>
      <div class="fila centro"><button class="boton" data-practica="${tema}">Preguntas sin prisa</button>${cartas(c, true).length > 3 ? `<button class="boton blanco" data-tarjetas="${tema}">Tarjetas</button>` : ''}</div>`);
  };

  // ---------- Tarjetas ----------
  let mazo = [], i = 0, girada = false;
  const verTarjeta = () => {
    const [a, b, c] = mazo[i], t = $('#tarjeta'); girada = false; t.classList.remove('girada');
    t.querySelector('.faz-a').innerHTML = a; t.querySelector('.faz-b').innerHTML = `<div><b>${b}</b>${c ? `<p>${c}</p>` : ''}</div>`; t.querySelector('.faz-b').setAttribute('aria-hidden', true); t.querySelector('.faz-a').removeAttribute('aria-hidden');
    $('#cuenta-t').textContent = `${i + 1} de ${mazo.length}`;
  };
  const tarjetas = (l, atras, rotulo, titulo) => {
    mazo = barajar([...l]); i = 0;
    pintar(`${cabeza(atras, rotulo, titulo, '<span id="cuenta-t" role="status"></span>')}<button type="button" class="tarjeta" id="tarjeta"><span class="giro-t"><span class="faz-a"></span><span class="faz-b"></span></span></button><p class="guia">Toca la tarjeta para darle la vuelta.</p><div class="fila centro"><button class="boton blanco" data-paso="-1">Anterior</button><button class="boton" data-paso="1">Siguiente</button></div>`); verTarjeta();
  };
  const cartas = (c, contar) => { const l = [...c.def.map(([t, d]) => [`<strong>${esc(mayus(t))}</strong>`, esc(mayus(d)) + '.', '']), ...c.formulas.map(q => [`<strong>${esc(mayus(q.p.replace(/^Monta la fórmula: /, '')))}</strong>`, esc(q.pz.join(' ')), esc(nota(q.x))]),
      ...c.dudas.filter(q => !q.lee && !q.oye && !/^(¿Cuál de|¿Qué (palabra|frase|oración|número|imagen))|pintad|señala|\beste\b|\besta\b/i.test(q.p)).map(q => [`<span>${esc(q.p.replace('___', '…'))}</span>`, contar ? '' : respuesta(q), esc(q.x)])];
    return l;
  };
  const pantallaTarjetas = () => conMapas(niveles(asig)[tema].ids, () => tarjetas(cartas(contenido(tema)), 'tema', esc(nombreDe(asig)), 'Tarjetas'));
  const COSAS = 'vaca gato perro pez pato leon caballo elefante oveja rana tortuga gallina abeja serpiente cerdo raton mariposa libro tren coche pan zapato helado avion huevo tractor castillo casa flor llave mesa silla cama guitarra zanahoria corona campana paraguas tambor globo barco platano mano nariz mochila leche vela camiseta'.split(' ').filter(k => { try { return nombrar(k) && verDibujo(k); } catch { return false; } });
  const pantallaFotos = () => { tarjetas(COSAS.map(k => [verDibujo(k), esc(mayus(nombrar(k))), '', nombrar(k)]), 'estudio', 'Estudiar', 'Tarjetas'); };
  const girar = () => {
    girada = !girada; const t = $('#tarjeta'); t.classList.toggle('girada', girada); t.querySelector(girada ? '.faz-a' : '.faz-b').setAttribute('aria-hidden', true); t.querySelector(girada ? '.faz-b' : '.faz-a').removeAttribute('aria-hidden');
    if (girada && mazo[i][3]) decir(mazo[i][3], 'es-ES');
  };
  const pasar = n => { i = (i + n + mazo.length) % mazo.length; verTarjeta(); };

  // ---------- Mapas mentales ----------
  const conMentales = f => typeof MENTALES !== 'undefined' ? f() : esperar(bajar('datos/mentales'), f);
  const curso = () => yo.etapa.replace(/^(eso4|bach\d)[cl]$/, '$1');
  const mios = a => MENTALES.map((m, k) => [m, k]).filter(([m]) => m[0] === curso() && (a ? m[1] === a : materias().some(([k]) => k === m[1])));
  const boton = ([m, k]) => `<button class="juego-b bajo mapita" data-mental="${k}">${ficha2(m[1])}<span><b>${esc(m[2])}</b><small>${esc(nombreDe(m[1]))}</small><span class="emojis" aria-hidden="true">${m[3].map(r => `<i>${r[2]}</i>`).join('')}</span></span></button>`;
  const lista = () => conMentales(() => pintar(`${cabeza('estudio', 'Estudiar', 'Mapas mentales')}<div class="sala">${mios().map(boton).join('')}</div>`));
  const TONOS = ['#ffd034', '#ff9a73', '#7fdca4', '#8fccff', '#ffa9cf', '#cdb0f2'];
  let mano = null, origen = 'mentales';
  const verMental = (como = 'ver') => conMentales(() => {
    if (!MENTALES[mental]) return ir('mentales'); const [, a, titulo, ramas] = MENTALES[mental], n = Math.ceil(ramas.length / 2); modo = como; mano = null;
    const rama = ([t, l, e], k) => `<div class="rama" data-rama="${k}" style="--r:${TONOS[k]};--i:${k}"><h2><span class="dib-r" aria-hidden="true">${e}</span><span>${esc(t)}</span>${como === 'tapado' ? `<b class="cuenta-r">0/${l.length}</b>` : ''}</h2><div class="ideas">${como === 'colocar' ? l.map(() => '<span class="idea hueca"></span>').join('') : l.map(x => como === 'tapado' ? `<button type="button" class="idea tapada" data-idea="${esc(x)}" aria-label="Idea tapada"><span>${esc(x)}</span></button>` : `<button type="button" class="idea" data-saber="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`;
    const fichas = como === 'colocar' ? `<div class="monton piezas-i">${barajar(ramas.flatMap(([, l], k) => l.map(x => [x, k]))).map(([x, k]) => `<button type="button" class="trozo" data-pz="${k}">${esc(x)}</button>`).join('')}</div>` : '';
    pintar(`${cabeza(origen, 'Volver', esc(titulo))}<div class="etapas modos" role="group" aria-label="Qué hacer">${[['ver', 'Explorar'], ['tapado', 'Ponme a prueba'], ['colocar', 'Colocar']].map(([k, t]) => `<button type="button" data-modo-mental="${k}" aria-pressed="${k === como}">${t}</button>`).join('')}</div>
      <p class="cartela" id="guia-e" role="status"></p>
      <div class="zona-m ${como}"><div class="mental"><svg class="hilos" aria-hidden="true"></svg><div class="orilla">${ramas.slice(0, n).map(rama).join('')}</div><div class="centro-m">${ficha2(a)}<span>${esc(titulo)}</span></div><div class="orilla orilla-d">${ramas.slice(n).map((r, k) => rama(r, k + n)).join('')}</div></div>${fichas}</div>`);
    decirGuia({ ver: 'Toca una idea para saber más.', tapado: 'Piensa qué hay en cada hueco y tócalo para verlo.', colocar: 'Lleva cada idea a su rama.' }[como]);
    hilos(); if (como === 'colocar') colocarIdeas();
  });
  // Explica una idea con lo que ya hay en el curso: una definición o la explicación de una pregunta que la tenga como respuesta.
  const llano = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^(el|la|los|las|un|una) /, '');
  const saber = (x, rama) => {
    const a = MENTALES[mental][1], k = llano(x), N = niveles(a); let t = '';
    for (const n of N) { const d = (n.g || []).find(([t]) => llano(t) === k || llano(t) === k.replace(/e?s$/, '')); if (d) { t = `${mayus(x)}: ${d[1]}.`; break; } }
    if (!t) for (const n of N) { const q = n.ids.map(id => leer(...id)).find(q => q && !q.imgs && !q.img && (q.t === 'escribe' ? q.r : q.o ? [q.o[q.bien]] : []).some(o => llano(String(o)) === k) && q.x && q.x.length < 130 && llano(q.x).includes(k)); if (q) { t = q.x; break; } }
    t ||= `${mayus(x)}: está en la rama «${rama}».`; decirGuia(t); decir(t, esIngles() || a === 'ingles' ? 'en-GB' : 'es-ES');
  };
  const hilos = () => {
    const M = $('.mental'); if (!M) return; const z = M.offsetWidth ? M.getBoundingClientRect().width / M.offsetWidth : 1, B = M.getBoundingClientRect(), C = $('.centro-m').getBoundingClientRect(), pos = r => ({ x: (r.left - B.left) / z, y: (r.top - B.top) / z, w: r.width / z, h: r.height / z }), c = pos(C), S = $('.hilos');
    S.setAttribute('viewBox', `0 0 ${M.offsetWidth} ${M.offsetHeight}`);
    S.innerHTML = todos('.rama').map(r => { const q = pos(r.getBoundingClientRect()), izq = q.x + q.w < c.x + 4, der = q.x > c.x + c.w - 4, x0 = c.x + (izq ? 6 : der ? c.w - 6 : c.w / 2), y0 = c.y + c.h / (izq || der ? 2 : 1), x1 = izq ? q.x + q.w : der ? q.x : q.x + 2, y1 = q.y + Math.min(q.h / 2, izq || der ? 1e4 : 24), m = (x0 + x1) / 2;
      return `<path d="${izq || der ? `M${x0} ${y0}C${m} ${y0} ${m} ${y1} ${x1} ${y1}` : `M${c.x + 18} ${y1}H${x1}`}" stroke="${getComputedStyle(r).getPropertyValue('--r')}"/>`; }).join('');
    const u = todos('.rama').at(-1), q = u && pos(u.getBoundingClientRect()); if (q && q.y > c.y + c.h && q.x < c.x + c.w) S.insertAdjacentHTML('afterbegin', `<path d="M${c.x + 18} ${c.y + c.h - 4}V${q.y + 24}" stroke="#fff"/>`);
  };
  addEventListener('resize', () => { if ($('.mental')) hilos(); });
  const colocarIdeas = () => {
    let quedan = todos('.piezas-i .trozo').length;
    const elegir = p => { mano?.classList.remove('elegida'); mano = p; p?.classList.add('elegida'); };
    const meter = (p, r) => {
      elegir(null); if (p.dataset.pz !== r.dataset.rama) { bien(false); p.classList.add('tiembla'); setTimeout(() => p.classList.remove('tiembla'), 450); decirGuia(`«${p.textContent}» no va en «${r.querySelector('h2 span+span').textContent}». Prueba en otra rama.`, 'mal-g'); return; }
      bien(true); const h = r.querySelector('.hueca'); h.textContent = p.textContent; h.classList.remove('hueca'); const otra = espera.shift(); if (otra) p.replaceWith(otra); else { p.classList.add('puesto'); p.disabled = true; } quedan--; decirGuia(quedan ? `¡Bien! Quedan ${quedan}.` : '¡Mapa completo!', 'bien-g'); hilos(); if (!quedan) { $('.piezas-i').classList.add('vacia'); EFECTOS.fiesta(); }
    };
    // Solo se enseñan unas pocas fichas a la vez; al colocar una, su hueco lo ocupa la siguiente y nada más se mueve.
    const espera = todos('.piezas-i .trozo').slice(innerWidth < innerHeight ? 4 : 7); espera.forEach(x => x.remove());
    PIEZAS.arrastrar($('.zona-m'), { tocar: (p, d) => { const r = d.closest('.rama'); if (mano && r) return meter(mano, r); elegir(p === mano ? null : p); }, soltar: (p, d) => { const r = d.closest('.rama'); if (r) meter(p, r); } });
  };

  // ---------- Mapas mudos ----------
  const MAPAS_E = { España: [['comunidades', 'Comunidades autónomas'], ['provincias', 'Provincias'], ['capitales', 'Capitales de las comunidades'], ['rios-espana', 'Ríos'], ['relieve-espana', 'Montañas'], ['lagos-espana', 'Lagos, lagunas y embalses'], ['costas-espana', 'Cabos, golfos y mares']],
    Europa: [['europa', 'Países'], ['capitales-europa', 'Capitales'], ['rios-europa', 'Ríos'], ['relieve-europa', 'Montañas']],
    Mundo: [['continentes', 'Continentes y océanos'], ['mundo', 'Todos los países'], ['rios-mundo', 'Ríos'], ['lagos-mundo', 'Lagos'], ['relieve-mundo', 'Montañas y desiertos'], ['mares', 'Mares, golfos y estrechos']],
    Continentes: [['norteamerica', 'América del Norte y Central'], ['centroamerica', 'Centroamérica y el Caribe'], ['sudamerica', 'América del Sur'], ['africa', 'África'], ['asia', 'Asia'], ['oceania', 'Oceanía']] };
  const CUERPO = [['cuerpo-partes', 'Las partes del cuerpo', 'Cabeza, brazos, piernas y cara'], ['cuerpo-huesos', 'El esqueleto', 'Los huesos, con la mano y el pie ampliados'], ['cuerpo-organos', 'Los órganos', 'Qué hay dentro y para qué sirve']];
  const cuerpo = () => pintar(`${cabeza('estudio', 'Estudiar', 'El cuerpo humano')}<div class="sala">${CUERPO.slice(mini() ? 0 : 0, mini() ? 1 : 3).map(([k, t, s]) => `<button class="juego-b" data-mapa="${k}"><svg viewBox="0 0 120 80" class="apaisado" aria-hidden="true">${DIB[k]}</svg><span><b>${t}</b><small>${s}</small></span></button>`).join('')}</div>`);
  // Los minijuegos del mapa y del cuerpo usan estas mismas láminas: una sola ronda y, al acabar, avisan a la sala de juegos.
  let enJuego = null;
  const jugarLamina = (id, como, n, alAcabar) => { idMapa = id; enJuego = { n, alAcabar }; mapa(como); };
  const SIGNO = k => /^rios/.test(k) ? '<path d="M4 8q10-6 14 4t16 2" fill="none" stroke="#1f56c9" stroke-width="4" stroke-linecap="round"/>' : /^relieve/.test(k) ? '<path d="M3 22L14 5l8 11 5-6 10 12z" fill="#a0622d"/><path d="M14 5l4.500 6h-8.500z" fill="#fff"/>' : /^lagos/.test(k) ? '<path d="M6 14q4-9 14-7t13 7q-3 9-14 8T6 14z" fill="#3a9fe0"/>' : /^(mares|costas)/.test(k) ? '<path d="M3 11q5-6 10 0t10 0 10 0M3 19q5-6 10 0t10 0 10 0" fill="none" stroke="#1f8fc4" stroke-width="3.500" stroke-linecap="round"/>' : /^capitales/.test(k) ? '<circle cx="20" cy="13" r="9" fill="#fff" stroke="#d6263b" stroke-width="3.500"/><circle cx="20" cy="13" r="3.500" fill="#d6263b"/>' : '<path d="M6 6l14-3 14 5-3 13-13 3-12-6z" fill="#ffd034" stroke="#c9a86a" stroke-width="2"/><path d="M20 3l-2 21" stroke="#c9a86a" stroke-width="2"/>';
  let zonaM = 'España';
  const mudos = () => pintar(`${cabeza('estudio', 'Estudiar', 'Mapas')}<div class="etapas modos" role="group" aria-label="Zona">${Object.keys(MAPAS_E).map(g => `<button type="button" data-zona-mapas="${g}" aria-pressed="${g === zonaM}">${g}</button>`).join('')}</div><div class="mapas-l">${MAPAS_E[zonaM].map(([k, t]) => `<button class="mapa-b" data-mapa="${k}"><svg viewBox="0 0 40 26" aria-hidden="true">${SIGNO(k)}</svg><span>${t}${est().m[k] ? `<small>Mejor ronda: ${est().m[k]} %</small>` : ''}</span></button>`).join('')}</div>`);
  const conMapa = (k, f) => esperar((async () => { if (!ATLAS[k]) await bajar('atlas/' + k); await Promise.all(ATLAS[k].f.filter(x => x[1][0] === '@' && !ATLAS[x[1].slice(1)]).map(x => bajar('atlas/' + x[1].slice(1)))); })(), f);
  const trazo = p => p[0] === '@' ? ATLAS[p.slice(1)] : p;
  const fondoDe = A => A.f.map(([c, p]) => `<path class="m-${c.replace(' ', ' m-')}" d="${trazo(p)}"/>`).join('');
  const zonaSvg = (z, k) => { const c = z[6] === undefined ? '' : ` style="--c:${z[6][0] === '#' ? z[6] : `var(--t${z[6]})`}"`; return z[1] === 'a' ? `<g class="z z-a" data-z="${k}"${c}><path d="${z[2]}"/>${z[5] ? `<circle class="chica" cx="${z[3]}" cy="${z[4]}" r="1"/>` : ''}</g>` : z[1] === 'p' ? `<g class="z z-p" data-z="${k}"><circle cx="${z[3]}" cy="${z[4]}" r="1"/></g>` : `<g class="z z-${z[1]}" data-z="${k}"><path class="ancho" d="${z[2]}"/><path d="${z[2]}"/></g>`; };
  // Algunas piezas van detrás de otras (el omóplato, detrás de las costillas): esas se dibujan primero.
  const enOrden = A => A.z.map((z, k) => [A.o ? A.o.includes(z[0]) ? A.o.indexOf(z[0]) - 99 : k : k, zonaSvg(z, k)]).sort((a, b) => a[0] - b[0]).map(x => x[1]).join('');
  const esCuerpo = () => /^cuerpo/.test(idMapa), RONDA = 15;
  const MODOS = [['ver', 'Explorar'], ['busca', 'Encontrar'], ['coloca', 'Poner nombres']];
  let M = null; // lo que hay abierto: { A, S, zoom, x, y, hechas, cola, meta, ok, mal, … }
  const mapa = (como = 'ver') => conMapa(idMapa, () => { const J = enJuego;
    const A = ATLAS[idMapa], [, , w, h] = A.v.split(' ').map(Number), cu = esCuerpo(); modo = como;
    pintar(`<div class="atlas-p ${como}${cu ? ' de-cuerpo' : ''}"><div class="atlas-cab">${J ? volver('juegos', 'Juegos') : volver(cu ? 'cuerpo' : 'mudos', cu ? 'Cuerpo' : 'Mapas')}<h1>${esc(A.t)}</h1>${J ? '' : `<div class="etapas modos" role="group" aria-label="Qué hacer">${MODOS.map(([k, t]) => `<button type="button" data-modo-mapa="${k}" aria-pressed="${k === como}">${t}</button>`).join('')}</div>`}</div>
      <p class="cartela" id="guia-e" role="status"></p>
      <div class="atlas-c"><div class="hueco-m"><div class="marco-m"><svg class="mapa-mudo" role="img" aria-label="${esc(A.t)}, sin nombres"><rect class="m-agua" x="${-w}" y="${-h}" width="${3 * w}" height="${3 * h}"/>${fondoDe(A)}<g class="zonas">${enOrden(A)}</g>${A.e ? `<g class="encima">${A.e}</g>` : ''}<g class="rotulos"></g></svg><div class="lupa"><button type="button" data-zoom="1.600" aria-label="Acercar">+</button><button type="button" data-zoom=".625" aria-label="Alejar">−</button></div></div></div>
      <aside class="lado-m">${como === 'ver' ? '' : '<div class="tanteo" role="status"></div>'}<div class="nombres-m"></div><div class="fila">${como === 'ver' ? '<button type="button" class="boton blanco" data-nombres="1">Ocultar nombres</button>' : ''}${esTienda || J ? '' : '<button type="button" class="boton blanco" data-imprimir="1">Imprimir en blanco</button>'}</div></aside></div></div>`);
    M = { A, S: $('.mapa-mudo'), w, h, zoom: 1, x: 0, y: 0, hechas: new Set(), nombres: como === 'ver', errores: 0, mano: null, resto: barajar(A.z.map((_, k) => k)) };
    // Con muchos países se empieza por los grandes; los diminutos salen en las últimas rondas.
    if (A.z.length > 60) M.resto.sort((a, b) => Math.floor(a / 30) - Math.floor(b / 30)); else if (cu) M.resto.sort((a, b) => Math.floor(a / 8) - Math.floor(b / 8));
    M.S.querySelectorAll('.z-l path.ancho,.z-m path.ancho').forEach(p => { const l = p.getTotalLength(), n = Math.min(90, Math.max(6, Math.round(l / 6))), o = M.puntos ||= {}; o[p.parentNode.dataset.z] = Array.from({ length: n + 1 }, (_, i) => { const q = p.getPointAtLength(l * i / n); return [q.x, q.y]; }); });
    medir(true); moverMapa(); const H = $('.hueco-m'); let t0 = H.clientWidth * 1e4 + H.clientHeight; new ResizeObserver(() => { const t = H.clientWidth * 1e4 + H.clientHeight; if (t === t0 || !H.isConnected) return; t0 = t; medir(!M.tocadoM); }).observe(H);
    if (como === 'ver') decirGuia(cu ? 'Toca una parte para saber cómo se llama y qué hace.' : 'Toca el mapa para saber cómo se llama cada sitio.');
    else { if (como === 'coloca') PIEZAS.arrastrar($('.atlas-c'), { tocar: p => { if (p) { M.mano?.classList.remove('elegida'); M.mano = M.mano === p ? null : p; M.mano?.classList.add('elegida'); } }, soltar: p => colocar(p, ...suelto) }); ronda(); }
  });
  const ronda = () => { M.cola = M.resto.splice(0, enJuego?.n || RONDA); M.ok = M.mal = 0; M.total = M.cola.length; M.tocado = false; tantear(); if (modo === 'busca') siguiente(); else { tanda(); decirGuia('Arrastra cada nombre a su sitio.'); } };
  const tantear = () => { const t = $('.tanteo'), n = M.ok + M.mal; if (t) t.innerHTML = `<b class="bien-t">✓ ${M.ok}</b><b class="mal-t">✗ ${M.mal}</b><span class="medida"><i style="width:${100 * n / M.total}%"></i></span><small>${n} de ${M.total}</small>`; };
  const decirGuia = (t, como = '') => { const g = $('#guia-e'); if (g) { g.textContent = t; g.className = (g.classList.contains('cartela') ? 'cartela ' : 'guia ') + como; } };
  let suelto = [0, 0]; addEventListener('pointerup', e => { suelto = [e.clientX, e.clientY]; }, true);
  // El mapa ocupa todo el hueco que hay. En una pantalla estrecha empieza ampliado para que no quede diminuto, y se mueve con el dedo.
  const medir = nuevo => {
    const H = $('.hueco-m'), F = $('.marco-m'); F.style.width = F.style.height = ''; const W = H.clientWidth, alto = H.clientHeight, r = M.w / M.h;
    let w = Math.min(W, alto * r), h = Math.min(alto, W / r); if (h < alto * .8) h = Math.min(alto, Math.max(h, w * 1.02));
    F.style.width = w + 'px'; F.style.height = h + 'px'; const f = w / h; M.w1 = Math.max(M.w, M.h * f); M.h1 = M.w1 / f;
    if (nuevo) { M.zoom = modo === 'ver' ? Math.min(2.4, Math.max(M.w1 / M.w, M.h1 / M.h)) : 1; M.x = (M.w - M.w1 / M.zoom) * .5; M.y = (M.h - M.h1 / M.zoom) * .4; } enfocar();
  };
  // Unidades del mapa por cada píxel de pantalla, para que los nombres y los puntos midan siempre lo mismo.
  const escala = () => M.w1 / M.zoom / (M.S.getBoundingClientRect().width || M.w1);
  const enfocar = () => { const w = M.w1 / M.zoom, h = M.h1 / M.zoom, aj = (v, t, m) => t >= m ? (m - t) / 2 : Math.max(0, Math.min(m - t, v)); M.x = aj(M.x, w, M.w); M.y = aj(M.y, h, M.h); M.S.setAttribute('viewBox', `${M.x} ${M.y} ${w} ${h}`); M.S.style.setProperty('--u', escala()); M.rot ||= requestAnimationFrame(() => { M.rot = 0; if (M.S.isConnected) rotular(); }); };
  const ampliar = (f, cx, cy) => { const z = Math.max(1, Math.min(14, M.zoom * f)), [a, b] = aMapa(cx, cy), r = M.S.getBoundingClientRect(); M.tocadoM = true; M.zoom = z; M.x = a - (cx - r.left) / r.width * M.w1 / z; M.y = b - (cy - r.top) / r.height * M.h1 / z; enfocar(); };
  // Los nombres que chocarían con otro se dejan para cuando se acerque el mapa.
  const rotular = () => {
    M.A.tam ||= M.A.z.map((z, k) => { const e = z[1] === 'a' && !z[5] && M.S.querySelector(`[data-z="${k}"]`), b = e && e.getBBox(); return b ? b.width * b.height : 0; }); // primero, los nombres de los territorios grandes
    const u = escala(), T = (innerWidth < 600 ? 12 : esCuerpo() ? 14 : 15) * u, puestos = [], R = M.S.querySelector('.rotulos'), W = M.w1 / M.zoom, H = M.h1 / M.zoom, ver = M.A.z.map((z, k) => [z, k]).filter(([z, k]) => (M.nombres || M.hechas.has(k) || k === M.vista) && z[3] > M.x && z[3] < M.x + W && z[4] > M.y && z[4] < M.y + H).sort((a, b) => (b[1] === M.vista) - (a[1] === M.vista) || M.A.tam[b[1]] - M.A.tam[a[1]]);
    R.innerHTML = ver.map(([z, k]) => {
      // Se prueba el nombre entero, en dos líneas (territorios) y un poco más arriba o abajo; el primero que no choque se queda.
      const s = z[0], m = s.length / 2, corte = z[1] === 'a' && !z[5] && s.length > 12 ? [...s.matchAll(/ /g)].map(e => e.index).sort((a, b) => Math.abs(a - m) - Math.abs(b - m))[0] : 0;
      for (const t of k === M.vista ? [T] : [T, T * .85]) for (const l of corte ? [[s], [s.slice(0, corte), s.slice(corte + 1)]] : [[s]]) for (const baja of k === M.vista || z[1] !== 'a' || z[5] ? [0] : [0, .6, -.6, 1.2, -1.2]) {
        const w = Math.max(...l.map(x => x.length)) * t * .56, alto = (l.length - 1) * t * 1.05, dy = (z[1] === 'p' || z[5] ? -t * .75 : t * .35) - alto / 2 + baja * t; let x = Math.max(M.x + w / 2 + 2 * u, Math.min(M.x + W - w / 2 - 2 * u, z[3])), y = z[4] + dy; if (y - t < M.y) y = z[4] + t * 1.5;
        if (Math.abs(x - z[3]) > w / 2 + 20 * u) continue; const c = [x - w / 2, y - t, x + w / 2, y + alto + t * .3];
        if (k !== M.vista && puestos.some(p => c[0] < p[2] && c[2] > p[0] && c[1] < p[3] && c[3] > p[1])) continue; puestos.push(c);
        return l.map((n, i) => `<text x="${x}" y="${y + i * t * 1.05}" font-size="${t}" stroke-width="${3.6 * u}">${esc(n)}</text>`).join('');
      }
      return '';
    }).join('');
  };
  const aMapa = (x, y) => { const p = new DOMPoint(x, y).matrixTransform(M.S.getScreenCTM().inverse()); return [p.x, p.y]; };
  // Qué sitio se ha tocado: primero los puntos, las líneas y los países diminutos que estén cerca; si no, el territorio de debajo.
  const sitio = (cx, cy) => {
    const [x, y] = aMapa(cx, cy), u = escala(); let mejor = -1, d = 24 * u;
    M.A.z.forEach((z, k) => { if (z[1] === 'a' && !z[5]) return; const e = M.puntos?.[k] ? Math.min(...M.puntos[k].map(p => Math.hypot(p[0] - x, p[1] - y))) : Math.hypot(z[3] - x, z[4] - y) + (z[1] === 'a' ? 15 * u : 0); if (e < d) { d = e; mejor = k; } });
    if (mejor >= 0) return mejor; const e = document.elementsFromPoint(cx, cy).map(e => e.closest('.mapa-mudo [data-z]')).find(Boolean); return e ? +e.dataset.z : -1;
  };
  // Con sitios muy juntos (Suiza y Liechtenstein) se da por bueno tocar cerca del centro del que se busca.
  const esAqui = (k, x, y) => { if (sitio(x, y) === k) return true; const z = M.A.z[k], [a, b] = aMapa(x, y); return z[1] !== 'l' && z[1] !== 'm' && Math.hypot(z[3] - a, z[4] - b) < 12 * escala(); };
  const el = k => M.S.querySelector(`[data-z="${k}"]`), marca = (k, c, ms) => { const e = el(k); e.classList.add(c); if (ms) setTimeout(() => e.classList.remove(c), ms); };
  // Un sello verde o rojo justo donde se ha tocado.
  const sellar = (ok, x, y) => { const F = $('.marco-m'), r = F.getBoundingClientRect(), z = r.width / F.offsetWidth || 1, s = document.createElement('span'); s.className = 'sello-m ' + (ok ? 'si' : 'no'); s.textContent = ok ? '✓' : '✗'; s.style.left = (x - r.left) / z + 'px'; s.style.top = (y - r.top) / z + 'px'; F.append(s); setTimeout(() => s.remove(), 900); };
  const moverMapa = () => {
    const S = M.S, P = new Map(); let a = null, arr = false, dist = 0;
    const centro = () => { const l = [...P.values()]; return [(l[0][0] + l[1][0]) / 2, (l[0][1] + l[1][1]) / 2, Math.hypot(l[0][0] - l[1][0], l[0][1] - l[1][1])]; };
    S.addEventListener('pointerdown', e => { P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) { a = [e.clientX, e.clientY, M.x, M.y]; arr = false; } else if (P.size === 2) { arr = true; dist = centro()[2]; } });
    S.addEventListener('pointermove', e => {
      if (!P.has(e.pointerId)) return; P.set(e.pointerId, [e.clientX, e.clientY]);
      if (P.size === 2) { const [x, y, d] = centro(); if (dist) ampliar(d / dist, x, y); dist = d; return; }
      if (!a) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; if (!arr && Math.hypot(dx, dy) < 8) return; if (!arr) try { S.setPointerCapture(e.pointerId); } catch {} arr = true; const u = escala(); M.x = a[2] - dx * u; M.y = a[3] - dy * u; enfocar();
    });
    const suelta = e => { P.delete(e.pointerId); dist = 0; const q = [...P.values()][0]; a = q ? [...q, M.x, M.y] : null; }; for (const t of ['pointerup', 'pointercancel', 'pointerleave']) S.addEventListener(t, suelta);
    S.addEventListener('wheel', e => { e.preventDefault(); ampliar(e.deltaY < 0 ? 1.18 : .85, e.clientX, e.clientY); }, { passive: false });
    S.addEventListener('click', e => { if (arr) { arr = false; return; } tocarMapa(e.clientX, e.clientY); });
  };
  const ficha = k => { const t = M.A.x?.[M.A.z[k][0]]; return M.A.z[k][0] + (t ? ': ' + t : '.'); };
  const tocarMapa = (x, y) => {
    if (modo === 'coloca') { if (M.mano) colocar(M.mano, x, y); return; }
    const k = modo === 'busca' && M.meta !== undefined && esAqui(M.meta, x, y) ? M.meta : sitio(x, y); if (k < 0) return;
    if (modo === 'ver') { M.S.querySelector('.vista')?.classList.remove('vista'); M.vista = k; marca(k, 'vista'); rotular(); decirGuia(ficha(k)); decir(ficha(k), 'es-ES'); return; }
    if (M.meta === undefined || M.hechas.has(k)) return;
    if (k === M.meta) { bien(true); sellar(true, x, y); contar(); acertar(k); siguiente('¡Bien! '); }
    else { M.errores++; bien(false); sellar(false, x, y); marca(k, 'otra', 900); decirGuia(`Eso es «${M.A.z[k][0]}». Busca: ${M.A.z[M.meta][0]}.`, 'mal-g'); decir(`Eso es ${M.A.z[k][0]}.`, 'es-ES'); if (M.errores > 1) marca(M.meta, 'pista', 1800); }
  };
  const contar = () => { M.errores ? M.mal++ : M.ok++; tantear(); }; // cuenta como acierto lo que sale a la primera
  const acertar = k => { M.hechas.add(k); marca(k, 'hecha'); M.errores = 0; rotular(); };
  const siguiente = (antes = '') => { M.meta = M.cola.shift(); if (M.meta === undefined) return completo(); const t = `Busca: ${M.A.z[M.meta][0]}`; decirGuia(antes + t, antes ? 'bien-g' : ''); decir(t, 'es-ES'); };
  const completo = () => { const pc = Math.round(100 * M.ok / M.total); if (!(est().m[idMapa] >= pc)) { est().m[idMapa] = pc; guardar(); } if (enJuego) decirGuia('¡Ronda terminada!', 'bien-g'); if (enJuego) return enJuego.alAcabar(M.ok, M.total); const todo = !M.resto.length; decirGuia(todo ? '¡Completo! Ya te lo sabes.' : '¡Ronda terminada!', 'bien-g'); $('.nombres-m').innerHTML = `<div class="fin-m"><b>${M.ok} de ${M.total}</b><span>a la primera</span><button type="button" class="boton" data-otra="${todo ? modo : ''}">${todo ? 'Empezar de nuevo' : 'Otra ronda'}</button></div>`; if (M.ok === M.total) EFECTOS.fiesta(); };
  const tanda = () => { const l = M.cola.splice(0, innerWidth < 600 ? 4 : 8); if (!l.length) return completo(); $('.nombres-m').innerHTML = l.map(k => `<button type="button" class="trozo" data-pz="${k}">${esc(M.A.z[k][0])}</button>`).join(''); };
  const colocar = (p, x, y) => {
    const meta = +p.dataset.pz, r = M.S.getBoundingClientRect(); if (x < r.left || x > r.right || y < r.top || y > r.bottom) return; const k = esAqui(meta, x, y) ? meta : sitio(x, y); M.mano?.classList.remove('elegida'); M.mano = null;
    if (k === meta) { bien(true); sellar(true, x, y); contar(); acertar(k); p.classList.add('puesto'); p.disabled = true; decirGuia(`¡Bien! ${ficha(k)}`, 'bien-g'); if (!$('.nombres-m .trozo:not(.puesto)')) tanda(); return; }
    bien(false); sellar(false, x, y); M.errores++; p.classList.add('tiembla'); setTimeout(() => p.classList.remove('tiembla'), 450); decirGuia(k < 0 ? 'Ahí no hay nada que nombrar. Prueba un poco más cerca.' : M.hechas.has(k) ? `Ese sitio ya tiene nombre: ${M.A.z[k][0]}.` : `«${M.A.z[meta][0]}» no va ahí.`, 'mal-g'); if (M.errores > 1) marca(meta, 'pista', 1800);
  };
  const imprimir = () => {
    const A = M.A, u = M.w / 640, orden = A.z.map((z, k) => [z, k]).sort((a, b) => a[0][4] - b[0][4] || a[0][3] - b[0][3]); $('#hoja-i')?.remove();
    document.body.insertAdjacentHTML('beforeend', `<div id="hoja-i"><h1>${esc(A.t)}</h1><p>Nombre: ______________________________ Fecha: ______________</p><svg viewBox="${A.v}">${fondoDe(A)}${A.z.map(zonaSvg).join('')}${orden.map(([z], n) => `<circle cx="${z[3]}" cy="${z[4]}" r="${7 * u}" fill="#fff" stroke="#000" stroke-width="${.8 * u}"/><text x="${z[3]}" y="${z[4] + 3 * u}" font-size="${8.5 * u}" text-anchor="middle">${n + 1}</text>`).join('')}</svg><ol>${orden.map(() => '<li>____________________</li>').join('')}</ol><p class="pie-i">Recreo. Datos: Instituto Geográfico Nacional (CC BY 4.0) y Natural Earth.</p></div>`);
    print();
  };

  // ---------- Adivina la silueta ----------
  const GRUPOS = { cosas: 'Animales y cosas', comunidades: 'Comunidades', provincias: 'Provincias', europa: 'Europa', sudamerica: 'América del Sur', norteamerica: 'América del Norte', africa: 'África', asia: 'Asia' };
  let pregunta = null, vistas = [];
  const siluetas = (g = grupo) => {
    grupo = mini() ? 'cosas' : GRUPOS[g] ? g : chico() ? 'cosas' : 'comunidades'; const sigue = () => {
      const todas = grupo === 'cosas' ? COSAS.filter(k => k !== 'pan' && k !== 'nariz').map(k => [mayus(nombrar(k)), k]) : ATLAS[grupo].z.filter(z => z[1] === 'a' && !z[5]), libres = todas.filter(z => !vistas.includes(z[0])), z = barajar(libres.length ? libres : [...todas])[0]; vistas.push(z[0]); if (vistas.length > todas.length * .7) vistas.splice(0, 5);
      const ops = barajar([z, ...barajar(todas.filter(x => x !== z)).slice(0, mini() ? 2 : 3)]); pregunta = { z, ops, hecha: false };
      pintar(`${cabeza('estudio', 'Estudiar', 'Adivina la silueta')}${mini() ? '' : `<div class="etapas grupos-s" role="group" aria-label="Qué siluetas">${Object.entries(GRUPOS).map(([k, t]) => `<button type="button" data-siluetas="${k}" aria-pressed="${k === grupo}">${t}</button>`).join('')}</div>`}
        <div class="caja-s"><div class="silueta" id="silueta">${grupo === 'cosas' ? verDibujo(z[1]) : `<svg role="img" aria-label="Silueta"><path d="${z[2]}"/></svg>`}</div><div><h2>${grupo === 'cosas' ? '¿Qué es?' : /^(comunidades|provincias)$/.test(grupo) ? `¿Qué ${grupo === 'provincias' ? 'provincia' : 'comunidad'} es?` : '¿Qué país es?'}</h2><div class="ops una">${ops.map((o, k) => `<button type="button" class="op" data-silueta="${k}"><kbd>${k + 1}</kbd>${mini() ? `<span class="dib">${verDibujo(o[1])}</span>` : `<span>${esc(o[0])}</span>`}</button>`).join('')}</div><div id="tras-s"></div></div></div>`);
      const s = $('#silueta svg'); if (grupo === 'cosas') oscurecer(s); else { const b = s.firstChild.getBBox(), m = Math.max(b.width, b.height) * .06; s.setAttribute('viewBox', `${b.x - m} ${b.y - m} ${b.width + 2 * m} ${b.height + 2 * m}`); }
      if (mini()) decir('¿Qué dibujo es?', 'es-ES');
    };
    grupo === 'cosas' ? sigue() : conMapa(grupo, sigue);
  };
  // Quita el fondo, las nubes y la sombra de un dibujo, y deja el resto en un solo color.
  const oscurecer = s => { s.removeAttribute('aria-label'); [...s.children].forEach(c => { let b; try { b = c.getBBox(); } catch { return; } if (b.width > 300 || c.getAttribute('opacity') || (b.y > 148 && b.height < 60 && b.width > 200)) c.remove(); }); s.classList.add('oscura'); };
  const acertarSilueta = k => {
    const { z, ops, hecha } = pregunta; if (hecha) return; pregunta.hecha = true; const ok = ops[k] === z; bien(ok);
    todos('[data-silueta]').forEach((b, j) => { b.disabled = true; if (ops[j] === z) b.classList.add('ok'); else if (j === k) b.classList.add('no'); });
    if (grupo === 'cosas') $('#silueta').innerHTML = verDibujo(z[1]); else { const A = ATLAS[grupo]; $('#silueta').innerHTML = `<svg class="mapa-mudo" viewBox="${A.v}"><rect class="m-agua" width="100%" height="100%"/>${fondoDe(A)}${A.z.map((x, n) => zonaSvg(x, n).replace('class="z', x === z ? 'class="vista z' : 'class="z')).join('')}</svg>`; }
    const t = `${ok ? '¡Bien! ' : 'La respuesta es: '}${ok ? mayus(z[0]) : grupo === 'cosas' ? nombrar(z[1]) : z[0]}.`; $('#tras-s').innerHTML = `<p role="status"><b>${esc(t)}</b>${grupo === 'cosas' ? '' : ' Aquí la ves en su sitio.'}</p><button class="boton" data-siluetas="${grupo}">Otra silueta</button>`; decir(t, 'es-ES'); $('#tras-s .boton').scrollIntoView({ block: 'nearest' });
  };

  const clic = (d, b) => {
    if (d.estudia) { asig = d.estudia; if (mini()) practicar(asig, 0); else ir('tema'); }
    else if (d.apuntes) { tema = +d.apuntes; anotar('a'); ir('apuntes'); }
    else if (d.tarjetas) { tema = +d.tarjetas; anotar('t'); ir('tarjetas'); }
    else if (d.practica) { tema = +d.practica; anotar('p'); practicar(asig, tema); }
    else if (b.id === 'tarjeta') girar();
    else if (d.paso) pasar(+d.paso);
    else if (d.mental) { mental = +d.mental; origen = $('.temas') ? 'tema' : 'mentales'; ir('mental'); }
    else if (d.modoMental) verMental(d.modoMental);
    else if (d.idea) { b.classList.remove('tapada'); b.disabled = true; b.removeAttribute('aria-label'); sonar([[523, 0, .08]]); const R = b.closest('.rama'), t = R.querySelectorAll('.idea').length, f = t - R.querySelectorAll('.tapada').length; R.querySelector('.cuenta-r').textContent = `${f}/${t}`; if (!$('.idea.tapada')) decirGuia('¡Mapa completo!', 'bien-g'); }
    else if (d.saber) { $('.idea.mirada')?.classList.remove('mirada'); b.classList.add('mirada'); saber(d.saber, b.closest('.rama').querySelector('h2 span+span').textContent); }
    else if (d.seguir) { const [, a, n, f] = est().u; asig = a; tema = n; f === 'p' ? practicar(asig, tema) : ir(f === 'a' ? 'apuntes' : 'tarjetas'); }
    else if (d.zonaMapas) { zonaM = d.zonaMapas; mudos(); }
    else if (d.mapa) { enJuego = null; idMapa = d.mapa; ir('mudo'); }
    else if (d.modoMapa) mapa(d.modoMapa);
    else if (d.zoom) { const r = M.S.getBoundingClientRect(); ampliar(+d.zoom, r.left + r.width / 2, r.top + r.height / 2); }
    else if (d.otra !== undefined) { if (d.otra) mapa(d.otra); else ronda(); }
    else if (d.nombres) { M.nombres = !M.nombres; b.textContent = M.nombres ? 'Ocultar nombres' : 'Ver nombres'; rotular(); }
    else if (d.imprimir) imprimir();
    else if (d.siluetas) siluetas(d.siluetas);
    else if (d.silueta) acertarSilueta(+d.silueta);
    else return false; return true;
  };
  addEventListener('resize', () => { if (M && M.S.isConnected) medir(); });
  addEventListener('keydown', e => { if (e.repeat || e.target.matches('input,textarea')) return; if ($('#tarjeta')) { if (e.key === 'ArrowRight') pasar(1); else if (e.key === 'ArrowLeft') pasar(-1); } else if ($('[data-silueta]') && /^[1-4]$/.test(e.key)) todos('[data-silueta]')[e.key - 1]?.click(); });
  const con = f => asig && materias().some(([k]) => k === asig) ? f() : ir('estudio', false);
  return { clic, jugarLamina, pantallas: { estudio: portada, tema: () => con(pantallaAsig), apuntes: () => con(() => conMapas(niveles(asig)[tema].ids, apuntes)), tarjetas: () => con(pantallaTarjetas), fotos: pantallaFotos, mentales: lista, mental: () => mental === null ? ir('mentales', false) : verMental(), mudos, cuerpo, mudo: () => idMapa ? (enJuego = null, mapa()) : ir('mudos', false), siluetas: () => siluetas() } };
};
