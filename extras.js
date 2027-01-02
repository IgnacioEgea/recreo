// Lo que se abre de vez en cuando: familias, copia del progreso, reto del día, duelo, premios, examen, problemas y ajustes.
// Se descarga la primera vez que hace falta. juego.js le pasa lo que necesita en C.
const EXTRAS = C => {
  const { yo, $, esc, pintar, volver, ir, guardar, barajar, leer, plural } = C;
  const todos = s => [...document.querySelectorAll(s)], mayus = s => s && s[0].toUpperCase() + s.slice(1);
  const cabeza = (t, r = 'menu', n = 'Menú', extra = '') => `<div class="tope">${volver(r, n)}<h1>${t}</h1>${extra}</div>`;
  const DIAS_S = ['D', 'L', 'M', 'X', 'J', 'V', 'S'], DIAS_L = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], delDia = n => new Date(n * 864e5).getUTCDay();
  const coma = n => String(Math.round(n * 10) / 10).replace('.', ',');
  const mayores = e => /^(eso|bach)/.test(e);
  const idDe = f => { const p = f.split('/'); return [p[0], +p[1], +p[2]]; };

  // ---------- Reto del día ----------
  // Las preguntas salen de una semilla con la fecha y el curso: si se sale y se vuelve a entrar, son las mismas.
  const azarDe = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return () => { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489917) >>> 0; return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
  const mezcla = (l, r) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const variadas = (e, n, r = Math.random, vale = () => true) => {
    const l = [], m = mezcla([...C.zonasDe(e)], r);
    for (let v = 0; l.length < n && v < 40; v++) {
      const a = m[v % m.length], ns = C.nivelesDe(e, a), abiertos = ns.filter((_, i) => i === 0 || C.nivelDe(C.clave(e, a), i - 1).mejor >= 6), ids = abiertos[Math.floor(r() * abiertos.length)].ids;
      for (let k = 0; k < 12; k++) { const id = ids[Math.floor(r() * ids.length)], q = id && leer(...id); if (q && vale(q) && !l.some(x => x.join() === id.join())) { l.push(id); break; } }
    }
    return l;
  };
  const semana = () => { const h = DIARIO.hoy(), lunes = h - (delDia(h) + 6) % 7, l = yo.reto?.l || []; return `<div class="semana" role="img" aria-label="${plural(l.filter(d => d >= lunes).length, 'reto hecho', 'retos hechos')} esta semana">${Array.from({ length: 7 }, (_, i) => { const d = lunes + i; return `<span class="${l.includes(d) ? 'si' : ''}${d === h ? ' hoy' : ''}"><i>${l.includes(d) ? '<svg viewBox="0 0 24 24"><path d="M5 13l5 5 9-11" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</i>${DIAS_S[delDia(d)]}</span>`; }).join('')}</div>`; };
  const reto = () => {
    if (!yo.etapa) return ir('cursos', false); const r = yo.reto || {}, hecho = r.d === DIARIO.hoy();
    pintar(`${cabeza('Reto del día')}<div class="pan reto-p">${C.miCara()}<div><h2>${hecho ? `Hoy has acertado ${r.hoy} de 5` : 'Cinco preguntas mezcladas'}</h2><p>${hecho ? 'Mañana tendrás un reto nuevo.' : `Son de ${C.curso(yo.etapa)}. Se tarda unos tres minutos.`}</p>${semana()}<p class="cuenta-r"><b>${r.n || 0}</b> ${r.n === 1 ? 'reto hecho' : 'retos hechos'}. Si un día no juegas, no pierdes nada.</p><div class="fila">${hecho ? '<button class="boton" data-ir="patio">Seguir jugando</button>' : '<button class="boton" data-reto="1">Empezar</button>'}<button class="boton blanco" data-ir="ropa">Ver premios</button></div></div></div>`);
  };
  const empezarReto = () => { const ids = variadas(yo.etapa, 5, azarDe(DIARIO.hoy() + yo.etapa), q => !q.oye); C.conMapas(ids, () => C.nueva('Reto del día', ids, { modo: 'reto' })); };
  const finReto = p => {
    const c = p.res.filter(Boolean).length, r = yo.reto ||= { n: 0, l: [] }, h = DIARIO.hoy(), antes = ganadas(); if (r.d !== h) { r.n++; r.l = [...(r.l || []), h].slice(-40); r.d = h; r.hoy = c; }
    const nuevos = C.revisarLogros(); guardar(); const mal = p.items.filter((_, i) => !p.res[i]).map(i => leer(...i.id)), pr = ganadas().filter(k => !antes.includes(k));
    pintar(`<div class="fin sencillo">${C.miCara()}<h1>${c} de 5</h1><p>${c === 5 ? '¡Reto perfecto!' : c > 2 ? '¡Reto conseguido!' : 'Reto hecho. Lo que has fallado volverá mañana para que lo aprendas.'}</p>${semana()}${premiados(pr)}${C.premios(nuevos)}<div class="fila centro"><button class="boton" data-ir="patio">Seguir jugando</button><button class="boton blanco" data-ir="menu">Menú</button></div>${recordar(mal)}</div>`);
    EFECTOS.fiesta(); C.sonar([[523, 0, .16], [659, .12, .16], [784, .24, .16], [1047, .36, .4]]);
  };
  const recordar = l => l.length ? `<section class="aprender"><h2>Para recordar</h2><ul>${l.map(q => `<li><span>${esc(q.p).replace('___', '…')}</span><b>${esc(C.buena(q))}</b>${esc(q.x)}${C.recuerda(q)}</li>`).join('')}</ul></section>` : '';

  // ---------- Duelo por turnos ----------
  let rival = null;
  const opcionesCurso = e => Object.entries(CURSOS).map(([k, c]) => `<option value="${k}"${k === e ? ' selected' : ''}>${c[2]}</option>`).join('');
  const duelo = () => {
    if (!yo.etapa) return ir('cursos', false); const otros = C.perfiles().filter(p => CURSOS[p.datos.etapa]); rival ||= otros.length ? { id: otros[0].id } : { nombre: '', avatar: yo.avatar === 'panda' ? 'gato' : 'panda', etapa: yo.etapa };
    const elegido = otros.find(p => p.id === rival.id);
    pintar(`${cabeza('Duelo')}<p class="adulto">Dos jugadores, por turnos, en el mismo dispositivo. Cada uno contesta cinco preguntas de su curso.</p>
      <div class="duelistas"><div class="pan">${C.miCara()}<h2>${esc(yo.nombre)}</h2><p>${C.curso(yo.etapa)}</p></div><b class="vs" aria-hidden="true">VS</b>
      <div class="pan">${elegido ? `${caraDe(elegido.datos)}<h2>${esc(elegido.datos.nombre)}</h2><p>${C.curso(elegido.datos.etapa)}</p>` : `<button type="button" class="cambia-a" data-rival-cara="1" aria-label="Cambiar de personaje">${caraDe(rival)}</button><div class="dos-campos"><div><label for="r-nombre">Su nombre</label><input id="r-nombre" maxlength="14" autocomplete="off" value="${esc(rival.nombre || '')}" placeholder="Invitado"></div><div><label for="r-curso">Su curso</label><select id="r-curso">${opcionesCurso(rival.etapa)}</select></div></div>`}</div></div>
      ${otros.length ? `<div class="etapas" role="group" aria-label="Con quién juegas">${otros.map(p => `<button type="button" data-rival="${esc(p.id)}" aria-pressed="${p.id === rival.id}">${esc(p.datos.nombre)}</button>`).join('')}<button type="button" data-rival="nuevo" aria-pressed="${!elegido}">Invitado</button></div>` : ''}
      <div class="fila centro"><button class="boton" data-duelo="1">Empezar el duelo</button></div><p class="nota">El duelo no cambia las estrellas ni los fallos de nadie.</p>`);
  };
  const apuntarRival = () => { if (!$('#r-nombre')) return; rival.nombre = C.conMayuscula($('#r-nombre').value.trim()); rival.etapa = $('#r-curso').value; };
  const empezarDuelo = () => {
    apuntarRival(); const o = C.perfiles().find(p => p.id === rival.id)?.datos || rival, pelado = d => ({ nombre: d.nombre || 'Invitado', avatar: d.avatar, ropa: d.ropa, etapa: d.etapa }), j = [pelado(yo), pelado(o)];
    C.esperar(C.cargar(j[1].etapa), () => {
      const vale = q => !q.t && !q.oye && !q.lee, [a, b] = j.map(x => variadas(x.etapa, 5, Math.random, vale)), n = Math.min(a.length, b.length), ids = Array.from({ length: n * 2 }, (_, i) => (i % 2 ? b : a)[i >> 1]);
      C.conMapas(ids, () => pase({ j, i: -1 }, () => C.nueva('Duelo', ids, { modo: 'duelo', j })));
    });
  };
  let sigue = null;
  const pase = (p, f) => { const j = p.j[(p.i + 1) % 2]; sigue = f; C.callar(); pintar(`<div class="fin sencillo pase">${caraDe(j)}<h1>Turno de ${esc(j.nombre)}</h1><p>Pregunta ${((p.i + 1) >> 1) + 1} de 5</p><button class="boton" data-turno="1">Empezar</button></div>`); $('[data-turno]').focus({ preventScroll: true }); };
  const finDuelo = p => {
    const c = [0, 1].map(n => p.res.filter((x, i) => i % 2 === n && x).length), g = c[0] === c[1] ? -1 : +(c[1] > c[0]), antes = ganadas(); yo.duelos = (yo.duelos || 0) + 1; guardar(); const pr = ganadas().filter(k => !antes.includes(k));
    pintar(`<div class="fin sencillo"><h1>${g < 0 ? '¡Empate!' : `¡Gana ${esc(p.j[g].nombre)}!`}</h1><div class="podio">${p.j.map((j, n) => `<div class="pan${n === g ? ' gana' : ''}">${caraDe(j)}<b>${esc(j.nombre)}</b><strong>${c[n]} de ${p.items.length / 2}</strong></div>`).join('')}</div>${premiados(pr)}<div class="fila centro"><button class="boton" data-duelo="1">Revancha</button><button class="boton blanco" data-ir="menu">Menú</button></div></div>`);
    EFECTOS.fiesta(); C.sonar([[523, 0, .16], [659, .12, .16], [784, .24, .16], [1047, .36, .4]]);
  };

  // ---------- Premios para el personaje ----------
  const tengo = q => q === 'estrellas' ? C.estrellas() : q === 'retos' ? yo.reto?.n || 0 : yo.duelos || 0;
  const ganadas = () => Object.keys(ROPA).filter(k => tengo(ROPA[k][2]) >= ROPA[k][3]);
  const pieza = k => `<svg viewBox="${{ cabeza: '-4 -34 108 64', cara: '4 20 92 56', cuello: '6 70 88 48', fondo: '-10 -10 120 120' }[ROPA[k][1]]}" aria-hidden="true">${ROPA[k][4]}</svg>`;
  const premiados = l => l.map(k => `<div class="nuevo premio-n">${pieza(k)}<div><b>Premio nuevo: ${ROPA[k][0]}</b><br>Póntelo en «Premios».</div></div>`).join('');
  const UNO = { estrellas: ['estrella', 'estrellas'], retos: ['reto', 'retos'], duelos: ['duelo', 'duelos'] };
  const ropa = () => {
    const g = ganadas(), r = yo.ropa ||= {};
    pintar(`${cabeza('Premios')}<div class="ropero"><div class="pan probador">${C.miCara()}<h2>${esc(yo.nombre)}</h2><p>${g.length} de ${Object.keys(ROPA).length} premios</p></div><div class="perchas">${Object.entries(SITIOS).map(([s, t]) => `<section><h2>${t}</h2><div class="percha">${Object.keys(ROPA).filter(k => ROPA[k][1] === s).map(k => { const [n, , q, c] = ROPA[k], si = g.includes(k); return `<button type="button" class="prenda" data-ropa="${k}" ${si ? `aria-pressed="${r[s] === k}"` : 'disabled'}>${pieza(k)}<b>${n}</b><small>${si ? r[s] === k ? 'Puesto' : 'Ponérmelo' : `${Math.min(tengo(q), c)} de ${c} ${UNO[q][1]}`}</small></button>`; }).join('')}</div></section>`).join('')}</div></div><p class="nota">Los premios se ganan jugando. Las estrellas no se gastan.</p>`);
  };

  // ---------- Examen ----------
  let X = null, plan = { a: '', t: [0, 1, 2], n: 10, reloj: true };
  const valeExamen = q => q && q.o && !q.t && !q.oye && !q.tarde && !q.imgs;
  const examen = () => {
    if (!mayores(yo.etapa)) return ir('patio', false); X = null; const m = C.zonasDe(yo.etapa); if (!m.includes(plan.a)) plan.a = m[0]; const ns = C.nivelesDe(yo.etapa, plan.a), ya = (yo.examenes || []).filter(x => x.e === yo.etapa).slice(-5).reverse(), b = (k, v, t, si) => `<button type="button" data-plan="${k}:${v}" aria-pressed="${si}">${t}</button>`;
    pintar(`${cabeza('Examen', 'patio', C.curso(yo.etapa))}<div class="pan plan"><h2>Asignatura</h2><div class="fichas">${m.map(a => b('a', a, C.nombreDe(yo.etapa, a), a === plan.a)).join('')}</div><h2>Temas</h2><div class="fichas">${ns.map((n, i) => b('t', i, n.nombre, plan.t.includes(i))).join('')}</div>
      <div class="dos-planes"><div><h2>Preguntas</h2><div class="fichas">${[10, 20].map(n => b('n', n, n, n === plan.n)).join('')}</div></div><div><h2>Tiempo</h2><div class="fichas">${b('reloj', 1, `${minutos()} minutos`, plan.reloj)}${b('reloj', 0, 'Sin límite', !plan.reloj)}</div></div></div>
      <button class="boton" data-examen="1">Empezar el examen</button><p class="peq">La corrección sale al entregar, con una nota sobre 10. Los fallos no restan y pasan a tu repaso.${/^bach2/.test(yo.etapa) ? ' Te sirve para repasar la teoría antes de la prueba de acceso a la universidad, aunque allí también tendrás que desarrollar las respuestas.' : ''}</p></div>
      ${ya.length ? `<h2>Tus últimos exámenes</h2><div class="notas">${ya.map(x => `<div class="pan"><b class="nota-n${x.n >= 50 ? ' aprueba' : ''}">${coma(x.n / 10)}</b><span>${C.nombreDe(yo.etapa, x.a)}<small>${fecha(x.d)}</small></span></div>`).join('')}</div>` : ''}`);
  };
  const minutos = () => plan.n * (/mates|fisica|quimica|economia/.test(plan.a) ? 1.5 : 1);
  const fecha = d => new Date(d * 864e5).toLocaleDateString('es-ES', { day: 'numeric', month: IDIOMA.k === 'es' ? 'long' : 'numeric', timeZone: 'UTC' });
  const empezarExamen = () => {
    const ids = barajar(C.nivelesDe(yo.etapa, plan.a).filter((_, i) => plan.t.includes(i)).flatMap(n => n.ids).filter(id => valeExamen(leer(...id)))).slice(0, plan.n); if (!ids.length) return;
    C.conMapas(ids, () => { X = { a: plan.a, e: yo.etapa, i: 0, r: Array(ids.length).fill(null), items: ids.map(id => { const q = leer(...id), n = [...q.o.keys()]; return { id, orden: q.orden ? n : barajar(n) }; }), ini: Date.now(), fin: plan.reloj ? Date.now() + minutos() * 6e4 : 0 }; hoja(); });
  };
  const queda = () => { const s = Math.max(0, Math.ceil((X.fin - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const hoja = () => {
    const it = X.items[X.i], q = leer(...it.id), n = X.items.length, en = /^(ingles)$/.test(X.a), vacias = X.r.filter(x => x === null).length;
    pintar(`<div class="juego examen"><div class="arriba"><button class="salir" data-deja="1">Salir</button><span class="reloj-e" id="reloj-e" role="timer">${X.fin ? queda() : ''}</span><span>Examen: ${C.nombreDe(X.e, X.a)}</span></div>
      <div class="saltos" role="group" aria-label="Ir a una pregunta">${X.r.map((r, i) => `<button type="button" data-salto="${i}" class="${r === null ? '' : 'hecha'}" ${i === X.i ? 'aria-current="true"' : ''} aria-label="Pregunta ${i + 1}${r === null ? ', sin contestar' : ''}">${i + 1}</button>`).join('')}</div>
      <div class="carta${q.img || q.g ? ' con-lamina' : ''}"><div class="titulo"><h2>${esc(q.p).replace('___', '<span class="hueco" style="min-width:4em">&nbsp;</span>')}</h2></div>${q.img ? `<div class="lamina">${verDibujo(q.img)}</div>` : q.g ? `<div class="lamina">${grafica(q.g)}</div>` : ''}${q.lee ? `<blockquote class="lee" lang="en">${esc(q.lee)}</blockquote>` : ''}
      <div class="ops"${en ? ' lang="en"' : ''}>${it.orden.map((k, v) => `<button class="op${X.r[X.i] === k ? ' elegida' : ''}" data-marca="${k}" aria-pressed="${X.r[X.i] === k}"><kbd>${v + 1}</kbd><span>${esc(q.o[k])}</span></button>`).join('')}</div></div>
      <div class="fila pie-e"><button class="boton blanco" data-salto="${X.i - 1}" ${X.i ? '' : 'disabled'}>Anterior</button>${X.i < n - 1 ? `<button class="boton" data-salto="${X.i + 1}">Siguiente</button>` : ''}<button class="boton${X.i < n - 1 ? ' blanco' : ''}" data-entrega="1">Entregar</button><small id="faltan">${vacias ? `${vacias === 1 ? 'Queda 1' : `Quedan ${vacias}`} sin contestar` : 'Todas contestadas'}</small></div></div>`);
  };
  const entregar = () => {
    const x = X; X = null; if (!x) return; const n = x.items.length, bien = x.items.map((it, i) => x.r[i] === leer(...it.id).bien), c = bien.filter(Boolean).length, nota = c * 10 / n, mal = [];
    x.items.forEach((it, i) => {
      const f = it.id.join('/'), q = leer(...it.id); if (x.r[i] === null) return mal.push([q, null]);
      DIARIO.apuntar(yo, x.e, x.a, bien[i]); yo.respuestas++; const s = yo.asig[C.clave(x.e, x.a)] ||= [0, 0]; s[1]++;
      if (bien[i]) { s[0]++; yo.aciertos++; } else { mal.push([q, x.r[i]]); DIARIO.fallar(yo, f); if (!yo.fallos.includes(f)) yo.fallos.push(f); }
    });
    DIARIO.dia(yo).s += Math.min(7200, Math.round((Date.now() - x.ini) / 1000)); (yo.examenes ||= []).push({ d: DIARIO.hoy(), e: x.e, a: x.a, n: Math.round(nota * 10), t: n }); yo.examenes = yo.examenes.slice(-60); const nuevos = C.revisarLogros(); guardar();
    pintar(`<div class="fin examen-f"><div class="nota-g${nota >= 5 ? ' aprueba' : ''}"><b>${coma(nota)}</b><span>sobre 10</span></div><h1>${nota >= 9 ? 'Sobresaliente' : nota >= 7 ? 'Notable' : nota >= 6 ? 'Bien' : nota >= 5 ? 'Aprobado' : 'Todavía no'}</h1><p>${c} de ${n} correctas en ${C.tiempo(Math.round((Date.now() - x.ini) / 1000))}.${nota < 5 ? ' Repasa lo de abajo y vuelve a probar: las preguntas cambian.' : ''}</p>${C.premios(nuevos)}<div class="fila centro"><button class="boton" data-ir="examen">Otro examen</button><button class="boton blanco" data-ir="patio">Volver</button></div>
      ${mal.length ? `<section class="aprender"><h2>Lo que has fallado</h2><ul>${mal.map(([q, r]) => `<li><span>${esc(q.p).replace('___', '…')}</span><em>${r === null ? 'Sin contestar' : `Tu respuesta: ${esc(q.o[r])}`}</em><b>${esc(C.buena(q))}</b>${esc(q.x)}${C.recuerda(q)}</li>`).join('')}</ul></section>` : ''}</div>`);
    if (nota >= 5) EFECTOS.fiesta();
  };
  setInterval(() => { const r = $('#reloj-e'); if (!X?.fin) return; if (!r) { X = null; return; } r.textContent = queda(); r.classList.toggle('poco', X.fin - Date.now() < 6e4); if (Date.now() >= X.fin) entregar(); }, 500);

  // ---------- Problemas paso a paso ----------
  let P = null; const mios = () => PROBLEMAS.filter(p => p.c.includes(yo.etapa.replace(/(\d)[cl]$/, '$1')) && C.zonasDe(yo.etapa).includes(p.a));
  const conProblemas = f => typeof PROBLEMAS === 'undefined' ? C.esperar(C.bajar('problemas'), f) : f();
  const problemas = () => conProblemas(() => {
    const l = mios(), h = yo.problemas || {}; P = null;
    pintar(`${cabeza('Problemas paso a paso', 'patio', C.curso(yo.etapa))}<p class="adulto">Se resuelven por partes y con pistas. Los números cambian cada vez.</p>${[...new Set(l.map(p => p.a))].map(a => `<section class="bloque-p"><h2>${C.nombreDe(yo.etapa, a)}</h2><div class="temas">${l.filter(p => p.a === a).map(p => `<button type="button" class="pan problema-b" data-problema="${p.id}"><b lang="es">${p.t}</b><small>${h[p.id] ? `Resuelto ${plural(h[p.id], 'vez', 'veces')}` : 'Sin resolver'}</small></button>`).join('')}</div></section>`).join('')}`);
  });
  const abrirProblema = id => conProblemas(() => { const p = PROBLEMAS.find(x => x.id === id); if (!p) return; let g; for (let i = 0; i < 30; i++) { g = PROBLEMA.crear(p); if (g) break; } P = { p, g, i: 0, fallos: 0, pista: false, malas: [], orden: null }; ir('problema'); });
  const problema = () => {
    if (!P) return ir('problemas', false); const { p, g } = P, n = g.pasos.length, s = g.pasos[P.i], fin = P.i >= n; if (s) P.orden ||= barajar([...s.o.keys()]);
    pintar(`${cabeza(`<span lang="es">${p.t}</span>`, 'problemas', 'Problemas', `<span class="paso-n">${fin ? 'Resuelto' : `Paso ${P.i + 1} de ${n}`}</span>`)}<div class="resolver"><div class="pan enunciado" lang="es"><p>${esc(g.e)}</p></div>
      ${g.pasos.slice(0, P.i).map((x, i) => `<div class="paso hecho" lang="es"><i>${i + 1}</i><div><span>${esc(x.p)}</span><b>${esc(x.o[0])}</b><small>${esc(x.x)}</small></div></div>`).join('')}
      ${fin ? `<div class="pan acaba"><h2>${P.fallos ? 'Problema resuelto' : '¡Resuelto sin fallos!'}</h2><p lang="es">${esc(g.fin)}</p><div class="fila"><button class="boton" data-problema="${p.id}">Otro con otros números</button><button class="boton blanco" data-ir="problemas">Más problemas</button></div></div>`
      : `<div class="pan paso-a"><h2 lang="es">${esc(s.p)}</h2><div lang="es" class="ops${s.o.every(o => o.length < 12) ? ' cortas' : ''}">${P.orden.map((k, v) => `<button class="op${P.malas.includes(k) ? ' no' : ''}" data-paso-p="${k}" ${P.malas.includes(k) ? 'disabled' : ''}><kbd>${v + 1}</kbd><span>${esc(s.o[k])}</span></button>`).join('')}</div>${P.pista ? `<p class="pista" lang="es">${esc(s.pista)}</p>` : '<button type="button" class="salir pide" data-pista="1">Dame una pista</button>'}<p class="peq" role="status">${P.malas.length ? 'Esa no es. Mira la pista y prueba otra vez.' : ''}</p></div>`}</div>`);
    const a = $('.paso-a,.acaba'); if (a && P.i) scrollBy({ top: Math.max(0, a.getBoundingClientRect().bottom - innerHeight + 20) });
  };
  const pasoProblema = k => {
    const s = P.g.pasos[P.i]; if (!s) return;
    if (k) { P.malas.push(k); P.fallos++; P.pista = true; C.sonar(C.NO); return problema(); }
    C.sonar(C.SI); EFECTOS.estallar($(`[data-paso-p="0"]`)); P.i++; P.malas = []; P.pista = false; P.orden = null;
    if (P.i >= P.g.pasos.length) { (yo.problemas ||= {})[P.p.id] = (yo.problemas[P.p.id] || 0) + 1; guardar(); EFECTOS.fiesta(); } problema();
  };

  // ---------- Ajustes ----------
  const V = () => yo.vista ||= {};
  const ajustes = () => {
    const v = V(), g = (k, l) => `<div class="fichas" role="group">${l.map(([x, t]) => `<button type="button" data-aj="${k}:${x}" aria-pressed="${String(v[k] ?? (k === 'sueno' ? 'no' : 0)) === String(x)}">${t}</button>`).join('')}</div>`, caja = (t, s, c) => `<div class="pan aj"><div><h2>${t}</h2><p>${s}</p></div>${c}</div>`, d = C.descanso();
    pintar(`${cabeza('Ajustes')}<div class="ajustes"><h2 class="grupo">Leer mejor</h2>
      ${caja('Tamaño', 'Agranda los textos, los botones y los dibujos.', g('tam', [[0, 'Normal'], [1, 'Grande'], [2, 'Muy grande']]))}
      ${caja('Lectura fácil', 'Letra más clara, con más espacio entre letras, palabras y líneas. Pensada para la dislexia.', g('letra', [[0, 'No'], [1, 'Sí']]))}
      ${caja('Colores para daltónicos', 'Acierto en azul y fallo en naranja, siempre con su símbolo.', g('dalt', [[0, 'No'], [1, 'Sí']]))}
      <h2 class="grupo">Cuidar la vista y la batería</h2>
      ${caja('Filtro para la vista cansada', 'Da a la pantalla un tono cálido, con menos blanco y menos azul.', g('filtro', [[0, 'No'], [1, 'Suave'], [2, 'Medio'], [3, 'Fuerte']]))}
      ${caja('Modo sueño', 'Pantalla tenue, música lenta y sonidos bajitos, sin confeti.', g('sueno', [['no', 'No'], ['si', 'Siempre'], ['noche', 'De 21:00 a 7:00']]))}
      ${caja('Aviso de descanso', d ? `Avisará dentro de ${plural(d, 'minuto', 'minutos')}.` : 'Apaga la música y avisa cuando pase el tiempo.', `<div class="fichas" role="group">${[[0, 'No'], [15, '15 min'], [30, '30 min'], [45, '45 min']].map(([m, t]) => `<button type="button" data-descanso="${m}" aria-pressed="${m ? d > m - 15 && d <= m : !d}">${t}</button>`).join('')}</div>`)}
      ${caja('Modo ahorro', 'Quita las animaciones y los efectos y apaga la música, para gastar menos batería.', g('ahorro', [[0, 'No'], [1, 'Sí']]))}
      <h2 class="grupo">Tu progreso</h2>${caja('Copia del progreso', 'Para no perderlo o llevarlo a otro dispositivo.', '<button class="boton" data-ir="copia">Abrir</button>')}</div>`);
  };
  const ajustar = (k, x) => {
    const v = V(); v[k] = k === 'sueno' ? x : +x; if (k === 'ahorro') { if (v.ahorro && yo.vol.musica) { (yo.antes ||= {}).musica = yo.vol.musica; yo.vol.musica = 0; EFECTOS.musica(false); } else if (!v.ahorro && !yo.vol.musica && yo.antes?.musica) { yo.vol.musica = yo.antes.musica; EFECTOS.volumenes(yo.vol.musica / 100, yo.vol.efectos / 100); if (yo.sonido) EFECTOS.musica(true); } }
    guardar(); C.ver(); const y = scrollY; ajustes(); scrollTo(0, y); $(`[data-aj="${k}:${x}"]`)?.focus({ preventScroll: true });
  };

  // ---------- Copia del progreso ----------
  const MARCA = 'RECREO1.';
  const datosCopia = () => JSON.stringify({ recreo: 1, fecha: new Date().toISOString().slice(0, 10), jugador: yo, otros: C.perfiles().map(p => p.datos) });
  const pasar = async (b, t) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(t)).arrayBuffer());
  const aCodigo = async t => { const b = await pasar(new TextEncoder().encode(t), new CompressionStream('gzip')); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return MARCA + btoa(s); };
  const deCodigo = async t => { t = t.replace(/\s/g, ''); if (!t.startsWith(MARCA)) throw 0; return new TextDecoder().decode(await pasar(Uint8Array.from(atob(t.slice(MARCA.length)), c => c.charCodeAt(0)), new DecompressionStream('gzip'))); };
  // Una copia llega de fuera: solo se aceptan números, síes y noes, y textos sin símbolos de código.
  const sano = (v, n = 0) => {
    if (typeof v === 'number') return Number.isFinite(v) ? v : 0; if (typeof v === 'boolean' || v === null) return v; if (typeof v === 'string') return v.length < 90 && /^[\w .,:/#'áéíóúüñç-]*$/i.test(v) ? v : ''; if (typeof v !== 'object' || n > 6) return 0;
    if (Array.isArray(v)) return v.slice(0, 5000).map(x => sano(x, n + 1)); return Object.fromEntries(Object.entries(v).filter(([k]) => /^(?!__)[\w./ -]{1,70}$/.test(k)).map(([k, x]) => [k, sano(x, n + 1)]));
  };
  const jugadorSano = d => {
    if (!d || typeof d !== 'object' || typeof d.nombre !== 'string' || !d.nombre.trim()) return null; const s = sano(d), obj = k => { if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {}; }, lis = k => { s[k] = Array.isArray(s[k]) ? s[k].filter(x => typeof x === 'string') : []; };
    s.nombre = d.nombre.trim().slice(0, 14); if (!CARAS[s.avatar]) s.avatar = 'zorro'; if (!CURSOS[s.etapa]) s.etapa = ''; if (!IDIOMA.TODOS[s.idioma]) s.idioma = 'es'; if (!(s.edad >= 3 && s.edad <= 99)) delete s.edad; obj('niveles'); obj('vistas'); lis('logros'); lis('fallos');
    for (const k of ['asig', 'rep', 'dias', 'cuadros', 'ropa', 'vista', 'cancion', 'vol', 'problemas', 'reparos', 'juegos']) if (k in s && (typeof s[k] !== 'object' || !s[k] || Array.isArray(s[k]))) delete s[k]; if (s.examenes && !Array.isArray(s.examenes)) delete s.examenes;
    for (const k of ['segundos', 'aciertos', 'respuestas', 'racha', 'mejorRacha', 'partidas', 'repasadas', 'duelos']) if (k in s) s[k] = +s[k] || 0; return s;
  };
  let traida = null, avisoC = '';
  const copia = () => {
    const puede = typeof CompressionStream !== 'undefined';
    pintar(`${cabeza('Copia del progreso', 'ajustes', 'Ajustes')}<p class="adulto">El progreso se guarda solo en este dispositivo. Con una copia puedes recuperarlo o pasarlo a otro. Incluye a todos los jugadores.</p>
      <div class="copias"><div class="pan"><h2>Guardar una copia</h2><p>Guarda el archivo en la nube o envíatelo por correo.</p><div class="fila"><button class="boton" data-guarda="archivo">Guardar archivo</button>${puede ? '<button class="boton blanco" data-guarda="codigo">Copiar código</button>' : ''}</div><p class="peq" role="status" id="aviso-c">${avisoC}</p></div>
      <div class="pan"><h2>Recuperar una copia</h2>${traida ? `<p>Copia${traida.fecha ? ` del ${traida.fecha}` : ''} con ${plural(traida.l.length, 'jugador', 'jugadores')}:</p><ul class="traidos">${traida.l.map(d => `<li>${caraDe(d)}<span><b>${esc(d.nombre)}</b><small>${C.curso(d.etapa) || 'Sin curso'}</small></span></li>`).join('')}</ul><div class="fila"><button class="boton" data-recupera="sumar">Añadir a los de aquí</button><button class="boton blanco" data-recupera="todo">Sustituir lo de aquí</button><button class="salir" data-recupera="no">Cancelar</button></div>`
        : `<p>Elige el archivo${puede ? ' o pega el código' : ''}.</p><label class="boton archivo">Elegir archivo<input type="file" id="archivo" accept=".json,application/json"></label>${puede ? '<label for="codigo" class="solo-voz">Código</label><textarea id="codigo" rows="3" placeholder="Pega aquí el código" autocomplete="off" spellcheck="false"></textarea><button class="boton blanco" data-pega="1">Usar código</button>' : ''}<p class="peq" role="status" id="aviso-r"></p>`}</div></div>`); avisoC = '';
  };
  const mirar = t => { let j = null; try { j = JSON.parse(t); } catch {} const l = j?.recreo === 1 ? [j.jugador, ...(Array.isArray(j.otros) ? j.otros : [])].map(jugadorSano).filter(Boolean) : []; if (!l.length) { const a = $('#aviso-r'); if (a) a.textContent = 'Esto no es una copia de Recreo, o está incompleta.'; return; } traida = { l, fecha: /^\d{4}-\d\d-\d\d$/.test(j.fecha) ? j.fecha.split('-').reverse().join('/') : '' }; copia(); };
  const guardarCopia = async como => {
    guardar(); const t = datosCopia();
    if (como === 'codigo') { const c = await aCodigo(t); try { await navigator.clipboard.writeText(c); $('#aviso-c').textContent = 'Código copiado. Pégalo en un mensaje o en una nota.'; } catch { const a = document.createElement('textarea'); a.readOnly = true; a.rows = 3; a.value = c; $('#aviso-c').replaceWith(a); a.select(); } return; }
    const f = new File([t], `recreo-${new Date().toISOString().slice(0, 10)}.json`, { type: 'application/json' });
    if (C.esTienda || /iPhone|iPad|Android/.test(navigator.userAgent)) try { if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }); $('#aviso-c').textContent = 'Copia guardada.'; return; } } catch (e) { if (e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); $('#aviso-c').textContent = 'Copia guardada en tus descargas.';
  };
  const recuperar = (como, b) => {
    if (como === 'no') { traida = null; return copia(); }
    const nuevo = (d, i) => ({ id: 'j' + (Date.now() + i).toString(36), datos: d });
    try {
      if (como === 'sumar') { localStorage.setItem(C.OTROS, JSON.stringify([...C.perfiles(), ...traida.l.map(nuevo)])); traida = null; return ir('jugadores'); }
      if (!b.classList.contains('seguro')) { b.classList.add('seguro'); b.textContent = '¿Borrar lo de aquí?'; return; }
      localStorage.setItem(C.OTROS, JSON.stringify(traida.l.slice(1).map(nuevo))); localStorage.setItem(C.CLAVE, JSON.stringify(traida.l[0])); C.sellar(); location.reload();
    } catch { b.insertAdjacentHTML('afterend', '<p class="peq">No hay sitio en este dispositivo para guardarla.</p>'); }
  };

  // ---------- Familias ----------
  let abierta = false, puerta = null, quien = '';
  const familias = () => {
    if (!abierta) { puerta = [6 + Math.floor(Math.random() * 4), 12 + Math.floor(Math.random() * 7)]; return pintar(`${cabeza('Familias')}<form class="pan puerta" id="puerta"><h2>Solo para adultos</h2><p>Para entrar, resuelve esta cuenta.</p><label for="cuenta-p">¿Cuánto es ${puerta[0]} × ${puerta[1]}?</label><div class="fila"><input id="cuenta-p" inputmode="numeric" autocomplete="off" maxlength="4"><button class="boton" type="submit">Entrar</button></div><p class="peq" role="status" id="aviso-p"></p></form>`); }
    const l = [['', yo], ...C.perfiles().map(p => [p.id, p.datos])], [, d] = l.find(x => x[0] === quien) || l[0], h = DIARIO.hoy(), s = DIARIO.sumar(d, 6), a = DIARIO.sumar(d, 13, 7), mes = DIARIO.sumar(d, 29), dias = Array.from({ length: 7 }, (_, i) => h - 6 + i), min = dias.map(k => Math.round((d.dias?.[k]?.s || 0) / 60)), tope = Math.max(10, ...min);
    const mat = Object.entries(mes.m).map(([k, [ok, n]]) => { const [e, m] = k.split('/'); return { e, m, ok, n, pc: Math.round(100 * ok / n) }; }).filter(x => CURSOS[x.e] && C.zonasDe(x.e).includes(x.m)).sort((x, y) => (x.n < 10) - (y.n < 10) || x.pc - y.pc), nom = x => `${C.nombreDe(x.e, x.m)}${x.e !== d.etapa ? ` (${C.curso(x.e)})` : ''}`;
    const fiables = mat.filter(x => x.n >= 10), flojas = fiables.filter(x => x.pc < 65), fuertes = fiables.filter(x => x.pc >= 80), pend = DIARIO.tocan(d).length, rep = Object.keys(d.rep || {}).length, dif = Math.round((s.s - a.s) / 60), ex = (d.examenes || []).slice(-4).reverse();
    const consejo = !mes.n ? 'Cuando juegue unas cuantas partidas, aquí aparecerá un consejo.' : flojas.length ? `Lo que más le cuesta ahora es ${nom(flojas[0])}, con un ${flojas[0].pc} % de aciertos. Prueba con un nivel corto cada dos días y leed juntos la explicación de cada fallo.` : pend > 5 ? `Tiene ${pend} preguntas esperando en «Repaso de hoy». Con diez minutos las pone al día.` : s.dias < 3 ? 'Va bien. Recuerda mejor quien practica un rato corto varios días que quien lo hace todo en uno.' : 'Va muy bien y es constante. Anímale a abrir el siguiente nivel de su materia favorita.';
    const estado = x => x.n < 10 ? ['Pocos datos', ''] : x.pc >= 80 ? ['Muy bien', 'alto'] : x.pc >= 65 ? ['Bien', 'medio'] : ['Le cuesta', 'bajo'], fallos = d === yo ? yo.fallos.slice(-12).reverse().map(f => leer(...idDe(f))).filter(q => q && !q.t).slice(0, 4) : [];
    pintar(`${cabeza('Familias')}${l.length > 1 ? `<div class="etapas" role="group" aria-label="Jugador">${l.map(([id, x]) => `<button type="button" data-quien="${esc(id)}" aria-pressed="${x === d}">${esc(x.nombre)}</button>`).join('')}</div>` : ''}
      <div class="familia"><div class="pan resumen-f">${caraDe(d)}<div><h2>La semana de ${esc(d.nombre)}</h2><p>${s.n ? `Ha practicado ${plural(s.dias, 'día', 'días')} y ha contestado ${plural(s.n, 'pregunta', 'preguntas')}, con un ${Math.round(100 * s.ok / s.n)} % de aciertos.` : 'Esta semana aún no ha practicado. Los datos se apuntan desde la versión del 2 de enero de 2027.'}</p></div></div>
      <div class="pan"><h2>Minutos por día</h2><div class="barras-f" role="img" aria-label="${dias.map((k, i) => `${DIAS_L[delDia(k)]}: ${min[i]} minutos`).join('. ')}">${dias.map((k, i) => `<div><small>${min[i] || ''}</small><i style="height:${Math.round(100 * min[i] / tope)}%"></i><span>${DIAS_S[delDia(k)]}</span></div>`).join('')}</div><p class="peq">${a.s ? dif > 1 ? `${plural(dif, 'minuto', 'minutos')} más que la semana anterior.` : dif < -1 ? `${plural(-dif, 'minuto', 'minutos')} menos que la semana anterior.` : 'Igual que la semana anterior.' : `En total, ${C.tiempo(s.s)} jugando.`}</p></div>
      <div class="pan consejo"><h2>Consejo</h2><p>${esc(consejo)}</p></div>
      <div class="pan ancha"><h2>Por asignaturas, en los últimos 30 días</h2>${mat.length ? `<ul class="mat-f">${mat.map(x => { const [t, c] = estado(x); return `<li><b>${nom(x)}</b><span class="medida ${c}"><i style="width:${x.pc}%"></i></span><span>${x.pc} %</span><em class="${c}">${t}</em><small>${plural(x.n, 'pregunta', 'preguntas')}</small></li>`; }).join('')}</ul>` : '<p>Todavía no hay respuestas apuntadas.</p>'}${fuertes.length ? `<p class="peq">Su punto fuerte: ${nom(fuertes.at(-1))}.</p>` : ''}</div>
      <div class="pan"><h2>Repaso</h2><p>${rep ? `Hoy le tocan ${pend} y otro día, ${rep - pend}. Lo fallado se repite al día siguiente, a los 3 días y a la semana.` : 'No tiene fallos pendientes de repasar.'}</p></div>
      ${ex.length ? `<div class="pan"><h2>Exámenes</h2><ul class="ex-f">${ex.map(x => `<li><b>${coma(x.n / 10)}</b><span>${CURSOS[x.e] && C.zonasDe(x.e).includes(x.a) ? C.nombreDe(x.e, x.a) : ''}</span><small>${fecha(x.d)}</small></li>`).join('')}</ul></div>` : ''}
      ${fallos.length ? `<div class="pan ancha"><h2>Sus últimos fallos</h2><ul class="fallos-f">${fallos.map(q => `<li>${esc(q.p).replace('___', '…')}<b>${esc(C.buena(q))}</b></li>`).join('')}</ul></div>` : ''}</div>
      <div class="fila"><button class="boton" data-ir="copia">Copia del progreso</button><button class="boton blanco" data-ir="ajustes">Ajustes y descanso</button></div><p class="nota">Estos datos no salen del dispositivo.</p>`);
  };
  document.addEventListener('submit', e => { if (e.target.id !== 'puerta') return; e.preventDefault(); if (+$('#cuenta-p').value === puerta[0] * puerta[1]) { abierta = true; familias(); } else { $('#aviso-p').textContent = 'No es correcto. Prueba otra vez.'; $('#cuenta-p').select(); } });
  document.addEventListener('change', e => { if (e.target.id !== 'archivo') return; const f = e.target.files[0]; if (!f) return; if (f.size > 2e7) return mirar(''); f.text().then(mirar); });
  document.addEventListener('keydown', e => { if (e.repeat || e.target.matches('input,textarea,select') || !/^[1-4]$/.test(e.key)) return; todos('[data-marca],[data-paso-p]')[e.key - 1]?.click(); });

  const clic = (d, b) => {
    if (d.reto) empezarReto();
    else if (d.duelo) { rival ? empezarDuelo() : duelo(); }
    else if (d.rival) { rival = d.rival === 'nuevo' ? { nombre: '', avatar: 'panda', etapa: yo.etapa } : { id: d.rival }; duelo(); }
    else if (d.rivalCara) { apuntarRival(); const l = Object.keys(CARAS); rival.avatar = l[(l.indexOf(rival.avatar) + 1) % l.length]; b.innerHTML = caraDe(rival); }
    else if (d.turno) { const f = sigue; sigue = null; f?.(); }
    else if (d.ropa) { const s = ROPA[d.ropa][1], r = yo.ropa ||= {}; if (r[s] === d.ropa) delete r[s]; else r[s] = d.ropa; guardar(); C.sonar([[659, 0, .1], [880, .07, .16]]); const y = scrollY; ropa(); scrollTo(0, y); $(`[data-ropa="${d.ropa}"]`).focus({ preventScroll: true }); }
    else if (d.plan) { const [k, v] = d.plan.split(':'); if (k === 'a') { plan.a = v; plan.t = [0, 1, 2]; } else if (k === 't') { const i = +v; plan.t = plan.t.includes(i) ? plan.t.length > 1 ? plan.t.filter(x => x !== i) : plan.t : [...plan.t, i]; } else if (k === 'n') plan.n = +v; else plan.reloj = !!+v; const y = scrollY; examen(); scrollTo(0, y); $(`[data-plan="${d.plan}"]`).focus({ preventScroll: true }); }
    else if (d.examen) empezarExamen();
    else if (d.salto) { if (!X) return true; X.i = +d.salto; hoja(); }
    else if (d.marca) { if (!X) return true; const k = +d.marca; X.r[X.i] = X.r[X.i] === k ? null : k; todos('[data-marca]').forEach(o => { const si = +o.dataset.marca === X.r[X.i]; o.classList.toggle('elegida', si); o.setAttribute('aria-pressed', si); }); todos('[data-salto]').filter(o => o.closest('.saltos'))[X.i].classList.toggle('hecha', X.r[X.i] !== null); const v = X.r.filter(x => x === null).length; $('#faltan').textContent = v ? `${v === 1 ? 'Queda 1' : `Quedan ${v}`} sin contestar` : 'Todas contestadas'; C.sonar([[523, 0, .08]]); }
    else if (d.entrega) { if (X?.r.includes(null) && !b.classList.contains('seguro')) { b.classList.add('seguro'); b.textContent = '¿Entregar ya?'; } else entregar(); }
    else if (d.deja) { if (X?.r.some(x => x !== null) && !b.classList.contains('seguro')) { b.classList.add('seguro'); b.textContent = '¿Dejarlo sin nota?'; } else { X = null; ir('examen'); } }
    else if (d.problema) abrirProblema(d.problema);
    else if (d.pasoP) pasoProblema(+d.pasoP);
    else if (d.pista) { P.pista = true; problema(); }
    else if (d.aj) ajustar(...d.aj.split(':'));
    else if (d.descanso !== undefined) { C.descanso(+d.descanso); const y = scrollY; ajustes(); scrollTo(0, y); }
    else if (d.guarda) guardarCopia(d.guarda);
    else if (d.pega) deCodigo($('#codigo').value).then(mirar, () => mirar(''));
    else if (d.recupera) recuperar(d.recupera, b);
    else if (d.quien !== undefined) { quien = d.quien; familias(); }
    else return false; return true;
  };
  return { clic, pase, fin: p => p.modo === 'duelo' ? finDuelo(p) : finReto(p), pantallas: { familias, copia, reto, duelo, ropa, examen, problemas, problema, ajustes } };
};
