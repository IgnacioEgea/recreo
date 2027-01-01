// Cuentas hechas a mano, como en el cuaderno: suma, resta, multiplicación y división con su caja. El niño rellena cada hueco y una pista le dice qué toca hacer.
const CUENTAS = (() => {
  const dig = n => String(n).split('').map(Number);
  // Devuelve las casillas [fila, columna, cifra, pista] en el orden en que se rellenan, las fijas y las rayas.
  const preparar = (op, a, b) => {
    const fijas = [], pasos = [], rayas = []; let filas, cols;
    const escribir = (n, f, cFin, clase) => dig(n).reverse().forEach((d, i) => fijas.push([f, cFin - i, d, clase]));
    if (op === '+' || op === '−') {
      const r = op === '+' ? a + b : a - b; cols = Math.max(String(a).length, String(b).length, String(r).length) + 1; filas = 3;
      escribir(a, 0, cols - 1); escribir(b, 1, cols - 1); fijas.push([1, 0, op, 'signo']); rayas.push([2, 0, cols]);
      const A = dig(a).reverse(), B = dig(b).reverse(); let ll = 0;
      for (let i = 0; i < String(r).length; i++) {
        const x = A[i], y = B[i], c = cols - 1 - i; let p, v;
        if (op === '+') { const s = (x || 0) + (y || 0) + ll; v = s % 10; const l = [x, y].filter(z => z !== undefined); p = `${[...l, ...(ll ? [ll + ' que llevas'] : [])].join(' + ') || ll} = ${s}.${s > 9 && i < String(r).length - 1 ? ` Escribe el ${v} y te llevas ${Math.floor(s / 10)}.` : ` Escribe el ${v}.`}`; if (!l.length) p = `Solo queda lo que te llevabas: ${ll}.`; ll = Math.floor(s / 10); }
        else { const y2 = (y || 0) + ll, x2 = x < y2 ? x + 10 : x; v = x2 - y2; p = `${ll && y !== undefined ? `${y} y 1 que llevas son ${y2}. ` : ll ? 'Te llevabas 1. ' : ''}De ${y2} a ${x2} van ${v}.${x < y2 ? ' Te llevas 1.' : ''}`; ll = x < y2 ? 1 : 0; }
        pasos.push([2, c, v, p]);
      }
    } else if (op === '×') {
      const B = dig(b).reverse(), r = a * b, P = B.map(d => a * d), una = B.length === 1; cols = String(r).length + 1; filas = una ? 3 : 3 + B.length;
      cols = Math.max(cols, String(a).length + 1, String(b).length + 1);
      escribir(a, 0, cols - 1); escribir(b, 1, cols - 1); fijas.push([1, 0, '×', 'signo']); rayas.push([2, 0, cols]);
      B.forEach((d, j) => {
        const A = dig(a).reverse(); let ll = 0;
        A.forEach((x, i) => { const s = d * x + ll, fin = i === A.length - 1, v = s % 10; const base = `${d} × ${x} = ${d * x}${ll ? `, más ${ll} que llevas, ${s}` : ''}.`;
          pasos.push([2 + j, cols - 1 - j - i, v, base + (s > 9 && !fin ? ` Escribe el ${v} y te llevas ${Math.floor(s / 10)}.` : s > 9 ? ` Escribe el ${v} y delante el ${Math.floor(s / 10)}.` : ` Escribe el ${v}.`) + (j && !i ? ' Empieza un lugar más a la izquierda.' : '')]);
          if (fin && s > 9) pasos.push([2 + j, cols - 2 - j - i, Math.floor(s / 10), `Ahora escribe el ${Math.floor(s / 10)} que falta.`]); ll = Math.floor(s / 10); });
      });
      if (!una) { rayas.push([2 + B.length, 0, cols]); let ll = 0; const R = String(r).length;
        for (let i = 0; i < R; i++) { const l = P.map((p, j) => dig(p).reverse()[i - j]).filter(z => z !== undefined), s = l.reduce((x, y) => x + y, 0) + ll, v = s % 10; pasos.push([2 + B.length, cols - 1 - i, v, `Suma la columna: ${[...l, ...(ll ? [ll + ' que llevas'] : [])].join(' + ') || 0} = ${s}. Escribe el ${v}${s > 9 && i < R - 1 ? ` y te llevas ${Math.floor(s / 10)}` : ''}.`]); ll = Math.floor(s / 10); } }
    } else {
      // División con caja: debajo del dividendo se van escribiendo los restos y se baja la cifra siguiente.
      const A = dig(a), nb = String(b).length; let k = nb, R = +String(a).slice(0, nb); if (R < b && A.length > nb) R = +String(a).slice(0, ++k);
      const q = Math.floor(a / b), Q = dig(q), c0 = A.length + 1; cols = c0 + Math.max(nb, Q.length); filas = 1;
      A.forEach((d, i) => fijas.push([0, i, d, i < k ? 'coge' : ''])); dig(b).forEach((d, i) => fijas.push([0, c0 + i, d])); rayas.push([1, c0 - .35, cols, 'llave']);
      Q.forEach((c, i) => {
        const resto = R - c * b;
        pasos.push([1, c0 + i, c, `¿Cuántas veces cabe ${b} en ${R}? ${c === 0 ? 'Ninguna: escribe 0 en el cociente.' : `${c} ${c === 1 ? 'vez' : 'veces'}, porque ${c} × ${b} = ${c * b}${(c + 1) * b > R ? ` y ${c + 1} × ${b} = ${(c + 1) * b} ya se pasa` : ''}.`}`]);
        const col = k - 1 + i, f = 1 + i, dr = dig(resto);
        [...dr].reverse().forEach((d, j) => pasos.push([f, col - j, d, `Resta: ${R} − ${c * b} = ${resto}. Escribe el resto debajo${dr.length > 1 ? ', empezando por la derecha' : ''}.`]));
        if (i < Q.length - 1) { const baja = A[k + i]; pasos.push([f, col + 1, baja, `Baja la cifra siguiente, el ${baja}.`]); R = resto * 10 + baja; }
        filas = Math.max(filas, f + 1);
      });
    }
    return { fijas, pasos, rayas, filas, cols };
  };
  const resultado = (op, a, b) => op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : Math.floor(a / b);
  const solucion = ({ op, a, b }) => `${a} ${op} ${b} = ${resultado(op, a, b)}${op === ':' && a % b ? ` y sobran ${a % b}` : ''}`;
  const celda = ([f, c, d, k], hueco, i) => `<span class="cifra ${k || ''}${hueco ? ' falta' : ''}" ${hueco ? `data-h="${i}"` : ''} style="grid-row:${f + 1};grid-column:${c + 1}">${hueco ? '' : d}</span>`;
  const dibujo = p => `<div class="cuenta" style="--cols:${p.cols};--filas:${p.filas}">${p.fijas.map(x => celda(x)).join('')}${p.pasos.map((x, i) => celda(x, true, i)).join('')}${p.rayas.map(([f, c, h, k]) => `<i class="raya ${k || ''}" style="--f:${f};--c:${c};--h:${h}"></i>`).join('')}</div>`;
  const pintar = q => `<div class="tablero manual"><div class="hoja">${dibujo(preparar(q.op, q.a, q.b))}</div><div class="lado"><p class="pista" aria-live="polite"></p><div class="teclado">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button type="button" data-n="${n}">${n}</button>`).join('')}</div></div></div>`;
  const montar = (raiz, q, fin) => {
    const P = preparar(q.op, q.a, q.b).pasos, pista = raiz.querySelector('.pista'); let i = 0, malas = 0, seguidas = 0;
    const PREG = { '+': 'Suma esta columna y escribe la cifra.', '−': 'Resta esta columna y escribe la cifra.', '×': 'Multiplica y escribe la cifra.' };
    const pedir = () => { raiz.querySelectorAll('.ahora').forEach(x => x.classList.remove('ahora')); raiz.querySelector(`[data-h="${i}"]`).classList.add('ahora'); const t = P[i][3];
      pista.textContent = q.op === ':' ? (/^¿/.test(t) ? t.split('?')[0] + '?' : t.startsWith('Resta') ? 'Ahora escribe lo que sobra, debajo.' : t) : PREG[q.op]; };
    const poner = n => {
      if (!raiz.isConnected || i >= P.length) return; const h = raiz.querySelector(`[data-h="${i}"]`);
      if (n === P[i][2]) { h.textContent = n; h.classList.remove('falta'); h.classList.add('puesta'); seguidas = 0; i++; if (i === P.length) { h.classList.remove('ahora'); removeEventListener('keydown', tecla); raiz.querySelectorAll('button').forEach(b => b.disabled = true); raiz.classList.add('hecho'); pista.textContent = solucion(q) + '.'; fin(malas < 3); } else pedir(); }
      else { malas++; seguidas++; h.classList.add('tiembla'); setTimeout(() => h.classList.remove('tiembla'), 450); pista.textContent = P[i][3]; }
    };
    const tecla = e => { if (!raiz.isConnected) return removeEventListener('keydown', tecla); if (/^\d$/.test(e.key) && !e.repeat) poner(+e.key); };
    addEventListener('keydown', tecla); raiz.querySelector('.teclado').onclick = e => { const b = e.target.closest('button'); if (b) poner(+b.dataset.n); }; pedir();
  };
  // La operación colocada a la manera tradicional, sin resolver, para la pizarra.
  const colocada = (op, a, b) => { const p = preparar(op, a, b); return dibujo({ ...p, pasos: [], filas: p.filas }); };
  return { pintar, montar, solucion, resultado, colocada };
})();

// ---------- Pizarra: hoja de cuadros para dibujar y hacer la cuenta con el dedo, el lápiz o el ratón ----------
const PIZARRA = (() => {
  // Los trazos se guardan con el origen arriba y en el centro: si la pizarra cambia de tamaño, el dibujo se reduce entero y no se corta.
  let trazos = [], de = '', color = '#10214a', grosor = 1; const COLORES = [['#10214a', 'azul oscuro'], ['#d6263b', 'rojo'], ['#f28a1d', 'naranja'], ['#1f8a4c', 'verde'], ['#2f7fe0', 'azul'], ['#9b4fd0', 'morado']], GROSORES = [[3, 'fino'], [6, 'medio'], [13, 'grueso']];
  const I = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // Devuelve el panel de la pizarra. clave: la pregunta (al volver a abrirla sigue el dibujo). cuenta: operación que sale ya colocada.
  const crear = (clave, cuenta, cerrar) => {
    if (clave !== de) { trazos = []; de = clave; }
    const d = document.createElement('section'); d.className = 'pizarra'; d.setAttribute('aria-label', 'Pizarra');
    d.innerHTML = `<div class="pz-cab"><button type="button" data-pz="atras" aria-label="Deshacer" title="Deshacer">${I('M8 5L4 9l4 4M4 9h10a6 6 0 010 12H9')}</button><button type="button" data-pz="limpiar" aria-label="Borrar todo" title="Borrar todo">${I('M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6')}</button><button type="button" class="pz-cierra" data-pz="cerrar">${I('M6 6l12 12M18 6L6 18')}<span>Cerrar</span></button></div>
      <div class="pz-hoja">${cuenta ? `<div class="pz-cuenta">${CUENTAS.colocada(...cuenta)}</div>` : ''}<canvas></canvas></div>
      <div class="pz-mandos" role="group" aria-label="Lápices">${COLORES.map(([c, n]) => `<button type="button" data-color="${c}" aria-label="Color ${n}" title="Color ${n}"><i style="background:${c}"></i></button>`).join('')}<button type="button" data-pz="grosor"><i></i></button><button type="button" data-pz="goma" aria-label="Goma de borrar" title="Goma">${I('M7 20h12M4 14l9-9 7 7-8 8H8z')}</button></div>`;
    const lz = d.querySelector('canvas'), x = lz.getContext('2d'), op = d.querySelector('.pz-cuenta'); let goma = false, s = 1, medio = 0;
    const pintar = t => { x.globalCompositeOperation = t.goma ? 'destination-out' : 'source-over'; x.strokeStyle = t.c; x.lineWidth = t.w; x.lineCap = x.lineJoin = 'round'; const p = t.p; x.beginPath(); x.moveTo(...p[0]); if (p.length < 2) x.lineTo(p[0][0] + .1, p[0][1]); for (let i = 1; i < p.length; i++) { const m = [(p[i - 1][0] + p[i][0]) / 2, (p[i - 1][1] + p[i][1]) / 2]; x.quadraticCurveTo(...p[i - 1], ...m); } if (p.length > 1) x.lineTo(...p.at(-1)); x.stroke(); };
    const todo = () => { x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, lz.width, lz.height); x.restore(); trazos.forEach(pintar); };
    const medir = () => {
      const r = lz.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); if (!r.width) return; let ax = 1, ay = 1;
      for (const t of trazos) if (!t.goma) for (const [a, b] of t.p) { ax = Math.max(ax, Math.abs(a) + t.w); ay = Math.max(ay, b + t.w); }
      if (op) { ax = Math.max(ax, op.offsetWidth / 2 + 8); ay = Math.max(ay, op.offsetHeight + 24); }
      medio = r.width / 2; s = Math.min(1, medio / ax, r.height / ay); lz.width = r.width * k; lz.height = r.height * k; x.setTransform(k * s, 0, 0, k * s, k * medio, 0);
      if (op) { const z = lz.offsetWidth ? r.width / lz.offsetWidth : 1; op.style.transform = `translate(-50%,${14 * s / z}px) scale(${s})`; } todo();
    };
    new ResizeObserver(medir).observe(lz);
    const punto = e => { const r = lz.getBoundingClientRect(); return [(e.clientX - r.left - medio) / s, (e.clientY - r.top) / s]; };
    let ahora = null, lapiz = false;
    lz.onpointerdown = e => { if (ahora || e.button || (lapiz && e.pointerType === 'touch')) return; if (e.pointerType === 'pen') lapiz = true; try { lz.setPointerCapture(e.pointerId); } catch {} ahora = { c: color, goma, w: goma ? 34 : GROSORES[grosor][0], p: [punto(e)], id: e.pointerId }; trazos.push(ahora); pintar(ahora); e.preventDefault(); };
    lz.onpointermove = e => { if (!ahora || ahora.id !== e.pointerId) return; for (const v of e.getCoalescedEvents?.() || [e]) ahora.p.push(punto(v)); todo(); };
    lz.onpointerup = lz.onpointercancel = e => { if (ahora?.id === e.pointerId) ahora = null; };
    const marcar = () => {
      d.querySelectorAll('[data-color]').forEach(b => b.setAttribute('aria-pressed', !goma && b.dataset.color === color)); d.querySelector('[data-pz=goma]').setAttribute('aria-pressed', goma);
      const g = d.querySelector('[data-pz=grosor]'), [w, n] = GROSORES[grosor]; g.setAttribute('aria-label', `Trazo ${n}. Cambiar el grosor`); g.title = `Trazo ${n}`; g.firstChild.style.cssText = `width:${w * 1.5 + 3}px;height:${w * 1.5 + 3}px;background:${color}`;
    }; marcar();
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); const q = b.dataset;
      if (q.color) { color = q.color; goma = false; } else if (q.pz === 'goma') goma = !goma; else if (q.pz === 'grosor') { grosor = (grosor + 1) % 3; goma = false; } else if (q.pz === 'atras') { trazos.pop(); todo(); } else if (q.pz === 'limpiar') { trazos = []; todo(); } else return cerrar(); marcar(); });
    return d;
  };
  return { crear };
})();
