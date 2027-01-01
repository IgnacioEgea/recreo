// Sala de juegos: ahorcado, sopa de letras, parejas, puzle de mapas y rompecabezas. Las palabras salen de las definiciones del curso (g) y, para los pequeños, de los dibujos.
const JUEGOS = ({ pintar, esc, yo, sonar, guardar, decir, ayuda }) => {
  const azar = l => l[Math.floor(Math.random() * l.length)], mezclar = PIEZAS.mezclar;
  const $ = s => document.querySelector(s), todos = s => [...document.querySelectorAll(s)];
  const limpia = s => s.toUpperCase().replace(/Ñ/g, '~').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/~/g, 'Ñ');
  const mini = () => yo.etapa.startsWith('inf'), chico = () => mini() || /^p[12]$/.test(yo.etapa), ingles = () => yo.etapa.startsWith('en');
  const nota = bien => sonar(bien ? [[523, 0, .12], [784, .09, .2]] : [[233, 0, .18]]);
  let conDibujo; // se prepara al usarse: los dibujos llegan después que este archivo
  const dibujosPalabra = () => conDibujo ||= 'vaca gato perro sol pez pato libro tren coche pan zapato leon caballo helado avion elefante huevo tractor castillo casa luna flor llave mesa silla cama oveja guitarra rana tortuga zanahoria gallina abeja serpiente corona campana paraguas tambor cerdo raton globo barco platano mano nariz mochila leche vela mariposa camiseta'.split(' ').filter(k => nombrar(k) && hayDibujo(k));
  function hayDibujo(k) { try { return /<(path|circle|rect|ellipse|g)/.test(verDibujo(k)); } catch { return false; } }
  const sinArticulo = k => nombrar(k).replace(/^(el|la|los|las|un|una) /, '');
  // [palabra, definición, dibujo]
  const palabras = (min, max, junta) => {
    const B = ayuda.niveles(yo.etapa), l = chico() ? [] : B.flatMap(n => n.g || []).filter(([t]) => junta ? /^[\p{L}]+$/u.test(t) : /^[\p{L} ]+$/u.test(t));
    const s = l.length > 11 ? l : [...l, ...dibujosPalabra().map(k => [sinArticulo(k), '', k])];
    return s.filter(([t]) => t.length >= min && t.length <= max && (!junta || !t.includes(' ')));
  };
  // Evita repetir las últimas palabras que han salido.
  const usadas = []; const elegir = (l, n) => { const r = mezclar(l).sort((a, b) => usadas.includes(a[0]) - usadas.includes(b[0])).filter((x, i, a) => a.findIndex(y => limpia(y[0]) === limpia(x[0])) === i).slice(0, n); usadas.push(...r.map(x => x[0])); usadas.splice(0, usadas.length - 60); return r; };
  const LISTA = {
    rompe: ['Rompecabezas', 'Coloca las piezas del dibujo', '<path fill="#ffd034" d="M8 8h22v9a6 6 0 1 1 0 12v9H21a6 6 0 1 0-12 0H8z"/><path fill="#f2643d" d="M34 8h22v22h-9a6 6 0 1 1-12 0h-1v-3a8 8 0 0 0 0-10z"/><path fill="#36b37e" d="M8 42h3a8 8 0 0 1 10 0h9v14H8z"/><path fill="#4aa8ff" d="M34 34h3a8 8 0 0 0 10 0h9v22H34z"/>'],
    parejas: ['Parejas', 'Encuentra las cartas que van juntas', '<rect x="8" y="12" width="26" height="36" rx="5" fill="#f2643d" transform="rotate(-10 21 30)"/><rect x="30" y="16" width="26" height="36" rx="5" fill="#fff" stroke="#cddafb" stroke-width="2" transform="rotate(8 43 34)"/><path d="M43 27l2 5 5 .4-4 3.4 1.4 5-4.4-2.8-4.400 2.800 1.400-5-4-3.400 5-.4z" fill="#ffd034"/>'],
    sopa: ['Sopa de letras', 'Busca palabras escondidas', '<rect x="8" y="8" width="48" height="48" rx="8" fill="#fff" stroke="#cddafb" stroke-width="2"/><rect x="12" y="25" width="40" height="14" rx="7" fill="#ffd034"/><g font-family="Baloo 2" font-weight="800" font-size="12" fill="#101f4a" text-anchor="middle"><text x="18" y="20">M</text><text x="32" y="20">R</text><text x="46" y="20">L</text><text x="18" y="36">S</text><text x="32" y="36">O</text><text x="46" y="36">L</text><text x="18" y="52">E</text><text x="32" y="52">A</text><text x="46" y="52">U</text></g>'],
    ahorcado: ['Ahorcado', 'Adivina la palabra antes de que se escapen los globos', '<path d="M22 28L32 54M42 24L32 54M32 20v34" stroke="#7f8fb8" stroke-width="2"/><ellipse cx="18" cy="20" rx="10" ry="12" fill="#f2643d"/><ellipse cx="46" cy="18" rx="10" ry="12" fill="#36b37e"/><ellipse cx="32" cy="15" rx="10" ry="12" fill="#ffd034"/>'],
    mapa: ['Puzle del mapa', 'Coloca cada territorio en su sitio', '<rect x="6" y="10" width="52" height="44" rx="8" fill="#9fdcf5"/><path d="M14 22l16-4 6 6 14-2-4 14-8 4-4 10-14-2-8-10z" fill="#fff4dc" stroke="#c9a86a" stroke-width="2"/><path d="M30 18l6 6 14-2-4 14-12-2z" fill="#f2643d"/>']
  };
  const deCurso = () => mini() ? ['rompe', 'parejas'] : chico() ? ['rompe', 'parejas', 'sopa', 'ahorcado'] : ingles() ? ['ahorcado', 'sopa', 'parejas', 'rompe'] : ['ahorcado', 'sopa', 'parejas', 'mapa', 'rompe'];
  const sala = volver => pintar(`<div class="tope">${volver}<h1>Juegos</h1></div><p class="adulto">${ayuda.conCuadro() ? 'Cada dos juegos terminados ganas una pincelada para tu cuadro.' : 'Juega con las palabras y los mapas de tu curso.'}</p><div class="sala">${deCurso().map(k => `<button class="juego-b" data-juego="${k}"><svg viewBox="0 0 64 64" aria-hidden="true">${LISTA[k][2]}</svg><span><b>${LISTA[k][0]}</b><small>${LISTA[k][1]}</small></span></button>`).join('')}</div>`);
  const marco = (k, dentro, extra = '') => pintar(`<div class="sala-j j-${k}"><div class="arriba"><button class="salir" data-ir="juegos">Salir</button><h1>${LISTA[k][0]}</h1>${extra || '<span></span>'}</div><p class="guia" id="guia-j" role="status"></p>${dentro}</div>`);
  const guia = t => { const g = $('#guia-j'); if (g) g.textContent = t; };
  const fin = (k, titulo, texto, l = []) => {
    (yo.juegos ||= {})[yo.etapa] = (yo.juegos[yo.etapa] || 0) + 1; guardar(); EFECTOS.fiesta(); sonar([[523, 0, .16], [659, .12, .16], [784, .24, .3]]); if (mini()) decir('¡Muy bien!', 'es-ES');
    guia(''); $('.sala-j').classList.add('acabado');
    $('.sala-j').insertAdjacentHTML('beforeend', `<div class="final-j"><h2>${titulo}</h2>${texto ? `<p>${texto}</p>` : ''}${l.length ? `<ul>${l.map(([t, d]) => `<li><b>${esc(t)}</b>${d ? ': ' + esc(d) : ''}</li>`).join('')}</ul>` : ''}<div class="fila"><button class="boton" data-juego="${k}">Jugar otra vez</button><button class="boton blanco" data-ir="juegos">Otros juegos</button></div></div>`);
    $('.final-j').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };

  // ---------- Ahorcado con globos ----------
  const COLORES = ['#f2643d', '#ffd034', '#36b37e', '#4aa8ff', '#b06be0', '#ff8fb3', '#ffa63d'];
  const ahorcado = () => {
    const [t, def, dib] = elegir(palabras(4, 16), 1)[0], W = limpia(t), dichas = new Set(); let globos = 7, acabado = false;
    const escena = () => `<svg viewBox="0 0 220 210" role="img" aria-label="Quedan ${globos} globos">${COLORES.map((c, i) => { const x = 35 + i * 25, y = 42 + Math.abs(3 - i) * 9; return i < globos ? `<g class="globo"><path d="M${x} ${y + 24}Q${(x + 110) / 2} ${y + 60} 110 128" fill="none" stroke="#dfe8fd" stroke-width="1.600"/><ellipse cx="${x}" cy="${y}" rx="19" ry="24" fill="${c}"/><path d="M${x - 8} ${y - 12}q4-7 10-6" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".7"/></g>` : ''; }).join('')}<g transform="translate(74 ${128 + (7 - globos) * 3})"><svg width="72" height="72" viewBox="0 0 100 100">${ayuda.cara()}</svg></g></svg>`;
    marco('ahorcado', `<div class="dos"><div class="globos">${escena()}</div><div><div class="pista-j">${dib ? verDibujo(dib) : ''}${def ? `<p>${esc(def[0].toUpperCase() + def.slice(1))}.</p>` : ''}</div><div class="letras-j" aria-live="polite"></div><div class="teclas">${(ingles() ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ').split('').map(c => `<button type="button" data-letra="${c}">${c}</button>`).join('')}</div></div></div>`);
    const ver = () => { $('.letras-j').innerHTML = W.split(' ').map(p => `<span class="palabra">${[...p].map(c => `<i>${dichas.has(c) || acabado ? c : ''}</i>`).join('')}</span>`).join(''); };
    guia('Toca las letras. Si fallas, se escapa un globo.'); ver();
    const probar = c => {
      const b = $(`[data-letra="${c}"]`); if (acabado || !b || b.disabled) return; b.disabled = true; dichas.add(c); const ok = W.includes(c); b.classList.add(ok ? 'si' : 'no'); nota(ok);
      if (!ok) { globos--; $('.globos').innerHTML = escena(); }
      const gana = [...W].every(c => c === ' ' || dichas.has(c)); acabado = gana || !globos; ver();
      if (acabado) { todos('.teclas button').forEach(b => b.disabled = true); fin('ahorcado', gana ? '¡La has adivinado!' : 'Se han escapado los globos', gana ? '' : 'No pasa nada: ahora ya conoces la palabra.', [[t, def]]); }
    };
    $('.teclas').onclick = e => { const b = e.target.closest('button'); if (b) probar(b.dataset.letra); };
    teclado = probar;
  };
  let teclado = null;
  addEventListener('keydown', e => { if (teclado && $('.j-ahorcado') && /^[a-zñ]$/i.test(e.key) && !e.repeat) teclado(e.key.toUpperCase()); });

  // ---------- Sopa de letras ----------
  const sopa = () => {
    const facil = chico() || /^p[34]$/.test(yo.etapa), N = chico() ? 8 : facil ? 10 : 12, quiero = chico() ? 5 : 6, l = elegir(palabras(3, N - 1, true), 14), dirs = facil ? [[0, 1], [1, 0]] : [[0, 1], [1, 0], [1, 1], [-1, 1]];
    const G = Array.from({ length: N }, () => Array(N).fill('')), P = [];
    for (const [t, def, dib] of l) {
      if (P.length === quiero) break; const W = [...limpia(t)];
      for (let n = 0; n < 120; n++) {
        const [df, dc] = azar(dirs), f = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N), fin = [f + df * (W.length - 1), c + dc * (W.length - 1)];
        if (fin.some(x => x < 0 || x >= N) || !W.every((x, i) => ['', x].includes(G[f + df * i][c + dc * i]))) continue;
        W.forEach((x, i) => G[f + df * i][c + dc * i] = x); P.push({ t, def, dib, a: [f, c], b: fin, n: W.length }); break;
      }
    }
    const AB = ingles() ? 'ABCDEFGHIJKLMNOPRSTUVWY' : 'AAABCDEEEFGHIIJLMNÑOOOPRSTUVZ';
    G.forEach(f => f.forEach((x, i) => { if (!x) f[i] = azar(AB); }));
    marco('sopa', `<div class="dos"><div class="rejilla" style="--n:${N}">${G.map((f, i) => f.map((x, j) => `<button type="button" data-c="${i},${j}">${x}</button>`).join('')).join('')}</div><ol class="busca">${P.map((p, i) => `<li data-p="${i}">${p.dib ? verDibujo(p.dib) : ''}<button type="button" data-pista="${i}">${p.def && !facil ? `<span>${esc(p.def[0].toUpperCase() + p.def.slice(1))}</span><b>${p.n} letras</b>` : `<b>${esc(p.t)}</b>`}</button></li>`).join('')}</ol></div>`);
    guia(facil ? 'Arrastra desde la primera letra hasta la última.' : 'Arrastra de la primera letra a la última. Toca una pista para ver la palabra.');
    const R = $('.rejilla'), celda = ([f, c]) => R.children[f * N + c], de = e => { const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-c]'); return b && b.dataset.c.split(',').map(Number); };
    let ini = null, tocada = null, quedan = P.length;
    const linea = (a, b) => { const df = b[0] - a[0], dc = b[1] - a[1], n = Math.max(Math.abs(df), Math.abs(dc)); if (df && dc && Math.abs(df) !== Math.abs(dc)) return [a]; return Array.from({ length: n + 1 }, (_, i) => [a[0] + Math.sign(df) * i, a[1] + Math.sign(dc) * i]); };
    const marca = l => { todos('.rejilla .en').forEach(x => x.classList.remove('en')); l.forEach(c => celda(c).classList.add('en')); };
    const acaba = (a, b) => {
      const igual = (x, y) => x[0] === y[0] && x[1] === y[1]; let i = P.findIndex(p => !p.ya && (igual(p.a, a) && igual(p.b, b) || igual(p.a, b) && igual(p.b, a)));
      // La misma palabra puede salir también por casualidad en otro sitio: vale igual.
      if (i < 0) { const s = linea(a, b).map(([f, c]) => G[f][c]), d = s.join(''), v = s.reverse().join(''); i = P.findIndex(p => !p.ya && [d, v].includes(limpia(p.t))); if (i >= 0) Object.assign(P[i], { a, b }); }
      marca([]);
      if (i < 0) return nota(false); const p = P[i]; p.ya = true; quedan--; nota(true); linea(p.a, p.b).forEach(c => { const x = celda(c); x.classList.add('hallada'); x.style.setProperty('--c', ['#ffd034', '#8fdcb0', '#ffb8a3', '#a9d8ff', '#dcc2f5', '#ffc6da'][i]); });
      const li = $(`[data-p="${i}"]`); li.classList.add('ya'); li.querySelector('b').textContent = p.t;
      if (!quedan) fin('sopa', '¡Las has encontrado todas!', '', P.filter(p => p.def).map(p => [p.t, p.def]));
    };
    R.onpointerdown = e => { const c = de(e); if (!c || !quedan) return; e.preventDefault(); ini = c; try { R.setPointerCapture(e.pointerId); } catch {} marca(tocada ? linea(tocada, c) : [c]); };
    R.onpointermove = e => { if (!ini) return; const c = de(e); if (c) marca(linea(ini, c)); };
    R.onpointerup = e => { if (!ini) return; const c = de(e) || ini, a = ini; ini = null; if (c[0] !== a[0] || c[1] !== a[1]) { tocada = null; return acaba(a, c); } if (tocada) { const t = tocada; tocada = null; if (t[0] === c[0] && t[1] === c[1]) return marca([]); return acaba(t, c); } tocada = c; };
    R.onpointercancel = () => { ini = null; marca([]); };
    $('.busca').onclick = e => { const b = e.target.closest('[data-pista]'); if (b && !P[b.dataset.pista].ya) b.querySelector('b').textContent = P[b.dataset.pista].t; };
  };

  // ---------- Parejas ----------
  const parejas = () => {
    const n = mini() ? 4 : chico() ? 6 : 6, corta = s => s.length < 27; let l = [];
    if (!chico()) { const q = mezclar(ayuda.niveles(yo.etapa).flatMap(n => n.q).filter(q => q[3]?.t === 'pares' && q[3].pr.every(p => p.every(corta)))); for (const x of q) for (const p of x[3].pr) if (l.length < n && !l.some(y => y.some(z => p.includes(z)))) l.push(p.map(t => `<span>${esc(t)}</span>`)); }
    if (l.length < n) l = elegir(dibujosPalabra().map(k => [k]), n).map(([k]) => [verDibujo(k), mini() ? verDibujo(k) : `<span>${esc(sinArticulo(k))}</span>`]);
    const cartas = mezclar(l.flatMap((p, i) => p.map(x => [x, i]))); let una = null, quieto = false, quedan = n, intentos = 0;
    marco('parejas', `<div class="tapete" style="--c:4;--f:${cartas.length / 4}">${cartas.map(([x, i], k) => `<button type="button" class="naipe" data-k="${k}" aria-label="Carta ${k + 1}"><span class="giro-n"><span class="cara-a">?</span><span class="cara-b">${x}</span></span></button>`).join('')}</div>`);
    guia('Da la vuelta a dos cartas que vayan juntas.'); if (mini()) decir('Busca los dibujos iguales.', 'es-ES');
    $('.tapete').onclick = e => {
      const b = e.target.closest('.naipe'); if (!b || quieto || b.classList.contains('vista')) return; b.classList.add('vista');
      if (!una) { una = b; return; } intentos++; const a = una; una = null;
      if (cartas[a.dataset.k][1] === cartas[b.dataset.k][1]) { [a, b].forEach(x => x.classList.add('lista')); nota(true); if (!--quedan) setTimeout(() => $('.j-parejas') && fin('parejas', '¡Todas emparejadas!', `Lo has conseguido en ${intentos} intentos.`), 500); }
      else { quieto = true; setTimeout(() => { [a, b].forEach(x => x.classList.remove('vista')); quieto = false; }, 1100); }
    };
  };

  // ---------- Puzle del mapa ----------
  const MAPA = { ccaa: ['Coloca las comunidades autónomas en el mapa.', k => !/Ceuta|Melilla/.test(k)], eu: ['Coloca los países en el mapa de Europa.', k => k !== 'resto'], mundo: ['Coloca los continentes en el mapa.', () => true] };
  const mapa = async () => {
    await ayuda.mapas(); const cual = /^p[34]$/.test(yo.etapa) ? 'ccaa' : azar(['ccaa', 'eu', 'mundo']), datos = MAPAS[cual === 'eu' ? 'europa' : cual], piezas = mezclar(Object.keys(datos).filter(MAPA[cual][1])).slice(0, 6);
    marco('mapa', `<div class="lamina-m">${verDibujo(cual + ':-')}</div><div class="monton piezas-m">${piezas.map(k => `<button type="button" class="trozo" data-pz="${esc(k)}"><svg aria-hidden="true"><path d="${datos[k]}"/></svg>${esc(k)}</button>`).join('')}</div>`);
    guia(MAPA[cual][0]); const M = $('.lamina-m svg'), zona = {}; let mano = null, quedan = piezas.length, fallos = 0;
    M.querySelectorAll('path').forEach(p => { const d = p.getAttribute('d'), k = Object.keys(datos).find(k => datos[k] === d); if (k) { p.dataset.zona = k; zona[k] = p; } });
    todos('.piezas-m .trozo').forEach(b => { const s = b.querySelector('svg'), r = s.firstChild.getBBox(), m = 1; s.setAttribute('viewBox', `${r.x - m} ${r.y - m} ${r.width + 2 * m} ${r.height + 2 * m}`); });
    const poner = (p, x, y) => {
      const k = p.dataset.pz, z = zona[k]; if (!z) return; const r = z.getBoundingClientRect(), t = M.getBoundingClientRect(), dentro = document.elementFromPoint(x, y)?.dataset?.zona === k, cerca = Math.hypot(x - r.x - r.width / 2, y - r.y - r.height / 2) < t.width * .035;
      mano?.classList.remove('elegida'); mano = null;
      if (!dentro && !cerca) { fallos++; nota(false); p.classList.add('tiembla'); setTimeout(() => p.classList.remove('tiembla'), 450); guia(fallos > 1 ? `${k}: fíjate en su forma y mira dónde encaja.` : 'Ahí no es. Prueba otra vez.'); if (fallos > 2) { z.classList.add('ayuda-m'); setTimeout(() => z.classList.remove('ayuda-m'), 1400); } return; }
      fallos = 0; nota(true); p.remove(); z.style.fill = COLORES[quedan]; z.classList.add('puesta'); guia(`¡Muy bien! ${k} ya está en su sitio.`);
      const b = z.getBBox(), e = document.createElementNS('http://www.w3.org/2000/svg', 'text'); e.setAttribute('x', b.x + b.width / 2); e.setAttribute('y', b.y + b.height / 2 + 2); e.setAttribute('class', 'rotulo'); e.textContent = k; M.append(e);
      if (!--quedan) fin('mapa', '¡Mapa completado!', '');
    };
    PIEZAS.arrastrar($('.j-mapa'), { tocar: (p, d) => { if (p) { mano?.classList.remove('elegida'); mano = mano === p ? null : p; mano?.classList.add('elegida'); } }, soltar: (p, d) => { const r = ultimo; poner(p, r[0], r[1]); } });
    $('.lamina-m').addEventListener('click', e => { if (mano) poner(mano, e.clientX, e.clientY); });
  };
  let ultimo = [0, 0]; addEventListener('pointerup', e => { ultimo = [e.clientX, e.clientY]; }, true);

  // ---------- Rompecabezas ----------
  const rompe = () => {
    const [cols, filas] = mini() ? [3, 2] : /^p[123]$/.test(yo.etapa) ? [4, 3] : [5, 4], n = cols * filas, pinta = Object.fromEntries(Array.from({ length: CUADRO.TOTAL }, (_, i) => [i, 0]));
    const l = chico() ? Object.keys(ayuda.caras).map(a => CUADRO.pintar({ a, c: pinta })) : [...Object.values(ESCENAS)], s = azar(l), [x, y, w, h] = s.match(/viewBox="([^"]+)"/)[1].split(/[ ,]+/).map(Number);
    const trozo = i => s.replace(/<svg[^>]*>/, `<svg viewBox="${x + i % cols * w / cols} ${y + Math.floor(i / cols) * h / filas} ${w / cols} ${h / filas}" preserveAspectRatio="none" aria-hidden="true">`);
    const dibujos = Array.from({ length: n }, (_, i) => trozo(i)); let orden; do orden = mezclar(dibujos.map((_, i) => i)); while (orden.filter((v, i) => v === i).length > 1);
    marco('rompe', `<div class="dos puz"><div class="puzle" style="--c:${cols};--r:${w}/${h}"></div><div class="modelo"><b>Modelo</b>${s}</div></div>`); const Z = $('.puzle'); let mano = null, mov = 0, hecho = false;
    Z.innerHTML = orden.map((v, i) => `<div class="hueco-p" data-h="${i}"><button type="button" class="trozo" data-pz="${v}" aria-label="Pieza ${v + 1}">${dibujos[v]}</button></div>`).join('');
    const mirar = () => { let ok = 0; todos('.hueco-p').forEach((d, i) => { const t = d.firstChild, b = +t.dataset.pz === i; t.classList.toggle('fija', b); t.disabled = b; ok += b; }); if (ok === n && !hecho) { hecho = true; fin('rompe', '¡Rompecabezas terminado!', `Lo has hecho en ${mov} movimientos.`); } };
    const cambiar = (a, b) => { if (a === b || b.disabled) return; const A = a.parentNode, B = b.parentNode; A.append(b); B.append(a); mov++; mano?.classList.remove('elegida'); mano = null; const bien = +a.dataset.pz === +B.dataset.h || +b.dataset.pz === +A.dataset.h; if (bien) nota(true); mirar(); };
    guia('Arrastra una pieza sobre otra para cambiarlas de sitio.'); if (mini()) decir('Arrastra las piezas para hacer el dibujo.', 'es-ES');
    PIEZAS.arrastrar(Z, { tocar: p => { if (!p || p.disabled) return; if (mano && mano !== p) return cambiar(mano, p); mano?.classList.remove('elegida'); mano = mano === p ? null : p; mano?.classList.add('elegida'); }, soltar: (p, d) => { const o = d.closest('.trozo') || d.closest('.hueco-p')?.firstChild; if (o) cambiar(p, o); } }); mirar();
  };
  const jugar = { ahorcado, sopa, parejas, mapa, rompe };
  return { sala, abrir: k => jugar[k](), cuantos: () => deCurso().length };
};
