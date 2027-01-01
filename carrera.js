// Final de nivel: el personaje salta por las casillas, una por acierto, hasta la meta.
const CARRERA = (() => {
  const azar = l => l[Math.floor(Math.random() * l.length)];
  const CAMINO = {
    salida: ['¡Preparados, listos, ya!', '¡Vamos allá!', '¡A saltar!'],
    salto: ['¡Bien!', '¡Sigue así!', '¡Qué salto!', '¡Vas muy bien!', '¡Ánimo!', '¡Tú puedes!', '¡Una más!', '¡Genial!'],
    estrella: ['¡Una estrella para ti!', '¡Otra estrella!', '¡La tercera estrella!']
  };
  const META = [
    ['¡Buen intento! Cada fallo te enseña algo nuevo.', '¡Ya estás más cerca! Repasa tus fallos y vuelve a saltar.', '¡No te rindas! Equivocarse también es aprender.'],
    ['¡Has llegado a la meta! Lo has conseguido con tu esfuerzo.', '¡Meta! Hoy sabes más que ayer.'],
    ['¡Meta! ¡Qué bien lo has hecho!', '¡Has llegado volando! Ya casi lo sabes todo.'],
    ['¡Perfecto! Has llegado a la meta sin un solo fallo.', '¡Increíble! No se te ha escapado ni una.']
  ];
  const COL = ['#ffd034', '#7fd6f7', '#ff8fc0', '#8fdc7a'];
  // Puntos por los que pasa: salida, casillas y meta. En pantallas estrechas el camino sube en zigzag.
  const ruta = (n, alta) => {
    if (!alta) return [w => 900, h => 330, Array.from({ length: n + 2 }, (_, i) => { const t = i / (n + 1); return [62 + t * 748, 232 - Math.sin(t * Math.PI * 2.5) * 34 - (i > n ? 0 : 0)]; })].map((x, i) => i < 2 ? x() : x);
    const p = [], fila = 4, filas = Math.ceil((n + 2) / fila);
    for (let i = 0; i < n + 2; i++) { const f = Math.floor(i / fila), c = i % fila; p.push([58 + (f % 2 ? fila - 1 - c : c) * 95, 112 + (filas - 1 - f) * 112]); }
    return [400, 112 + (filas - 1) * 112 + 62, p];
  };
  const arco = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-44 26V-74M44 26V-74" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M-52-96H52v34H-52z" fill="#f2643d" stroke="#fff" stroke-width="4"/><text y="-71" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="25" fill="#fff">META</text><ellipse cy="24" rx="42" ry="11" fill="#fff"/>${Array.from({ length: 12 }, (_, i) => i % 2 === (i > 5) * 1 ? `<path d="M${-30 + (i % 6) * 10} ${i > 5 ? 24 : 18}h10v6h-10z" fill="#10214a"/>` : '').join('')}</g>`;
  // total: casillas. hitos: casillas con estrella. Devuelve el dibujo quieto en la salida.
  const pintar = ({ total, hitos, avatar }) => {
    const alta = innerWidth < 620 && innerHeight > innerWidth, [w, h, p] = ruta(total, alta);
    const camino = `M${p.map(q => q.map(Math.round).join(' ')).join('L')}`;
    return `<div class="carrera"><p class="globo" aria-live="polite">${azar(CAMINO.salida)}</p><svg viewBox="0 0 ${w} ${h}" aria-hidden="true" data-p='${JSON.stringify(p.map(q => q.map(Math.round)))}'>
      <rect width="${w}" height="${h}" fill="#8fd6f5"/><circle cx="${w - 60}" cy="${alta ? 40 : 54}" r="${alta ? 0 : 26}" fill="#ffd034"/>
      <g fill="#fff"><path d="M90 66a17 17 0 012-33 24 24 0 0145-5 19 19 0 0120 38z"/><path d="M${w * .55} 52a14 14 0 012-27 20 20 0 0137-4 16 16 0 0117 31z"/></g>
      <path d="M0 ${h * .5}Q${w * .25} ${h * .3} ${w * .5} ${h * .48}T${w} ${h * .42}V${h}H0z" fill="#8fd07c"/><path d="M0 ${h * .66}Q${w * .3} ${h * .5} ${w * .6} ${h * .66}T${w} ${h * .6}V${h}H0z" fill="#6bbd62"/>
      <path d="${camino}" fill="none" stroke="#4a9a49" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path d="${camino}" fill="none" stroke="#f6dfa8" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/>
      ${p.slice(1, -1).map(([x, y], i) => `<g class="cas" transform="translate(${Math.round(x)} ${Math.round(y)})"><ellipse cy="5" rx="27" ry="18" fill="rgba(16,33,74,.3)"/><ellipse rx="27" ry="18" fill="${COL[i % 4]}" stroke="#fff" stroke-width="4"/><text y="7" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="20" fill="#10214a">${i + 1}</text>${hitos.includes(i + 1) ? `<g class="hito"><path transform="translate(0 -56)" d="M0-20l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#ffd034" stroke="#10214a" stroke-width="3" stroke-linejoin="round"/></g>` : ''}</g>`).join('')}
      ${arco(...p[total + 1])}<g class="corredor" style="transform:translate(${p[0][0]}px,${p[0][1]}px)"><ellipse class="sombra" cy="4" rx="22" ry="7" fill="rgba(16,33,74,.35)"/><g class="cuerpo"><g class="giro"><g transform="translate(-39 -74) scale(.78)">${avatar}</g></g></g></g></svg></div>`;
  };
  // Avanza un salto por acierto. llega: si supera el nivel, el último salto es a la meta. Se puede saltar tocando.
  const correr = async ({ aciertos, total, hitos, estrellas, llega, decir, sonar, fin }) => {
    const caja = document.querySelector('.carrera'); if (!caja) return;
    const dibujo = caja.querySelector('svg'), p = JSON.parse(dibujo.dataset.p), yo = caja.querySelector('.corredor'), cuerpo = caja.querySelector('.cuerpo'), globo = caja.querySelector('.globo'), cas = caja.querySelectorAll('.cas');
    const final = azar(META[estrellas]), pasos = [...Array(aciertos).keys()].map(i => i + 1); if (llega) pasos.push(total + 1);
    let prisa = EFECTOS.calma.matches; caja.addEventListener('click', () => prisa = true);
    const espera = ms => new Promise(s => { const t0 = Date.now(), r = setInterval(() => { if (prisa || Date.now() - t0 >= ms) { clearInterval(r); s(); } }, 20); });
    await espera(650);
    let antes = 0, est = 0;
    for (const k of pasos) {
      if (!caja.isConnected) return;
      const meta = k > total, dur = meta ? 860 : 330, alto = meta ? 90 : 38;
      if (!prisa) {
        yo.style.transition = `transform ${dur}ms linear`;
        // Todos los fotogramas llevan las mismas funciones y en el mismo orden: si no, el navegador mezcla matrices y el giro sale deforme.
        const pose = (y, sx, sy) => ({ transform: `translateY(${-y}px) scale(${sx},${sy})` });
        cuerpo.animate([pose(0, 1.1, .85), { ...pose(alto, .95, 1.08), offset: .5 }, pose(0, 1, 1)], { duration: dur, easing: 'ease-in-out' });
        // La voltereta gira el dibujo sobre su propio centro, aparte del salto.
        if (meta) cuerpo.querySelector('.giro').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: dur * .8, delay: dur * .1, easing: 'ease-in-out' });
      } else yo.style.transition = 'none';
      yo.style.transform = `translate(${p[k][0]}px,${p[k][1]}px)`; antes = k;
      await espera(dur); if (!caja.isConnected) return;
      if (!meta) {
        cas[k - 1].classList.add('pisada');
        if (!prisa) sonar([[392 * 2 ** (k / 12), 0, .1]]);
        if (hitos.includes(k)) { est++; globo.textContent = CAMINO.estrella[est - 1]; if (!prisa) { sonar([[784, 0, .12], [1175, .09, .22]]); EFECTOS.estallar(cas[k - 1], 14); await espera(380); } }
        else if (k % 2 && !prisa) globo.textContent = azar(CAMINO.salto);
      }
      await espera(70);
    }
    globo.textContent = final; caja.classList.add('hecha', llega ? 'llega' : 'casi');
    decir(final); fin();
  };
  // Final del diseño de mayores: un marcador que se llena, sin carrera.
  const marcador = (c, total, avatar) => `<div class="marcador"><svg viewBox="0 0 220 220" role="img" aria-label="${c} de ${total} aciertos"><circle cx="110" cy="110" r="94" class="aro"/><circle cx="110" cy="110" r="94" class="lleno" pathLength="100" style="--p:${100 * c / total}" transform="rotate(-90 110 110)"/><g transform="translate(62 58) scale(.96)">${avatar}</g></svg></div>`;
  const FINALES = ['Aún no. Mira abajo lo que ha fallado y vuelve a intentarlo.', 'Nivel superado.', 'Muy buen resultado.', 'Pleno: todas correctas.'];
  const contar = ({ estrellas, decir, fin }) => { const m = document.querySelector('.marcador'); m.insertAdjacentHTML('beforeend', `<p>${FINALES[estrellas]}</p>`); requestAnimationFrame(() => m.classList.add('hecha')); decir(FINALES[estrellas]); setTimeout(fin, EFECTOS.calma.matches ? 0 : 700); };
  return { pintar, correr, marcador, contar };
})();
