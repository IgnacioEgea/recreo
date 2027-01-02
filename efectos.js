// Fondo en capas, confeti y música. No guarda nada: juego.js decide cuándo se usan.
const EFECTOS = (() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)'); let ahorro = false, sueno = false;
  const calma = { get matches() { return quieto.matches || ahorro; } }; // sin animaciones: lo pide el sistema o el modo ahorro

  // ---------- Fondo: tizas, colinas y colegio, cada capa se mueve a distinta velocidad ----------
  // Cada dibujo es una pieza entera con tamaño propio: nunca se estira ni se recorta, sea cual sea la pantalla.
  const tiza = (g, d) => `<svg viewBox="-80 -80 160 160" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(${g})">${d}</g></svg>`;
  const IZQ = [
    tiza(0, '<circle r="34"/><path d="M0-52v-18M0 52v18M-52 0h-18M52 0h18M37-37l12-12M-37-37l-12-12M37 37l12 12M-37 37l-12 12"/>'),
    tiza(8, '<path d="M-30 30L0-34 30 30M-19 8h38"/>'),
    tiza(-10, '<path transform="translate(0 8) scale(1.2)" d="M0-44l13 28 31 4-23 21 6 31-27-15-27 15 6-31-23-21 31-4z"/>')];
  const DER = [
    tiza(14, '<path transform="translate(0 -18) scale(.84)" d="M0-60l40 54-40 66-40-66zM0-60V60M-40-6h80M0 60q-26 24 0 44t0 14"/>'),
    tiza(-10, '<path transform="scale(1.200)" d="M0 30Q-52-4-30-28 -10-44 0-20 10-44 30-28 52-4 0 30z"/>'),
    tiza(0, '<path transform="translate(0 8)" d="M-46 24a24 24 0 012-48 32 32 0 0160-6 26 26 0 0124 54z"/>')];
  const colina = (d, c, n) => `<svg class="colina ${n}" viewBox="0 0 1200 220" preserveAspectRatio="none"><path d="${d}" fill="${c}"/></svg>`;
  const arbol = n => `<svg class="pieza arbol ${n}" viewBox="0 0 100 130"><path d="M43 60h14v70H43z" fill="#113174"/><circle cx="50" cy="38" r="36" fill="#173f97"/><circle cx="25" cy="60" r="24" fill="#173f97"/><circle cx="75" cy="60" r="24" fill="#173f97"/></svg>`;
  const COLEGIO = '<svg class="pieza colegio" viewBox="0 0 200 180"><path d="M100 34V4h30l-9 9 9 9h-26v12zM2 86l98-56 98 56z" fill="#113174"/><path d="M15 84h170v96H15z" fill="#173f97"/><g fill="#3f70d8"><path d="M33 104h26v26H33zM141 104h26v26h-26zM84 128h32v52H84z"/><circle cx="100" cy="66" r="11"/></g></svg>';
  const fondo = document.createElement('div');
  fondo.id = 'fondo'; fondo.setAttribute('aria-hidden', 'true');
  fondo.innerHTML = `<div class="tizas izq">${IZQ.join('')}</div><div class="tizas der">${DER.join('')}</div><div class="paisaje">${colina('M0 130Q160 50 330 116T690 96t300 12 210-22v134H0z', '#1c4eb8', 'lejos')}<div class="cerca">${arbol('a1')}${arbol('a2')}${arbol('a3')}${COLEGIO}${arbol('a4')}</div>${colina('M0 180Q300 140 620 172T1200 158v62H0z', '#15398a', 'suelo')}</div>`;
  document.body.prepend(fondo);
  let mx = 0, pedido = 0;
  const mover = () => { pedido = 0; fondo.style.setProperty('--mx', mx.toFixed(3)); fondo.style.setProperty('--sy', Math.min(scrollY, 600)); };
  const pedir = () => { if (!calma.matches) pedido ||= requestAnimationFrame(mover); };
  if (matchMedia('(hover:hover)').matches) { addEventListener('scroll', pedir, { passive: true }); addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; pedir(); }, { passive: true }); }

  // ---------- Confeti ----------
  const COLORES = ['#ffd034', '#f2643d', '#38b35a', '#ff8fc0', '#7fd6f7', '#fff'];
  let lienzo, trozos = [], antes = 0;
  const cuadro = t => {
    const c = lienzo.getContext('2d'), dt = Math.min(32, t - antes || 16) / 16; antes = t;
    c.clearRect(0, 0, lienzo.width, lienzo.height);
    trozos = trozos.filter(p => (p.vida -= dt) > 0 && p.y < innerHeight + 20);
    for (const p of trozos) {
      p.vy += .22 * dt; p.vx *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
      c.save(); c.scale(lienzo.k, lienzo.k); c.translate(p.x, p.y); c.rotate(p.a); c.globalAlpha = Math.min(1, p.vida / 18); c.fillStyle = p.c;
      if (p.f) { c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? p.r * .5 : p.r * 1.15, g = i * Math.PI / 5; c.lineTo(Math.sin(g) * r, -Math.cos(g) * r); } c.fill(); } else c.fillRect(-p.r / 2, -p.r, p.r, p.r * 1.7 * Math.abs(Math.cos(p.a * 1.7)) + 1);
      c.restore();
    }
    if (trozos.length) requestAnimationFrame(cuadro); else { lienzo.remove(); lienzo = null; }
  };
  const echar = l => {
    if (calma.matches || sueno) return;
    trozos.push(...l);
    if (!lienzo) { lienzo = document.createElement('canvas'); lienzo.id = 'confeti'; lienzo.k = Math.min(2, devicePixelRatio || 1); lienzo.width = innerWidth * lienzo.k; lienzo.height = innerHeight * lienzo.k; document.body.append(lienzo); antes = 0; requestAnimationFrame(cuadro); }
  };
  const azar = (a, b) => a + Math.random() * (b - a);
  const trozo = o => ({ r: azar(5, 9), a: azar(0, 6), va: azar(-.2, .2), c: COLORES[Math.floor(azar(0, 6))], f: Math.random() < .4, ...o });
  const estallar = (el, n = 26) => { const r = el?.getBoundingClientRect(); if (r) echar(Array.from({ length: n }, () => trozo({ x: r.left + r.width * azar(.2, .8), y: r.top + r.height / 2, vx: azar(-6, 6), vy: azar(-9, -3), vida: azar(40, 70) }))); };
  const fiesta = () => echar(Array.from({ length: innerWidth < 600 ? 80 : 140 }, () => trozo({ x: azar(0, innerWidth), y: azar(-innerHeight * .6, -10), vx: azar(-1.5, 1.5), vy: azar(1, 4), vida: azar(120, 210) })));

  // ---------- Sonido compartido y música ----------
  let audio;
  const oir = () => { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state !== 'running' && !document.hidden) audio.resume(); } catch {} return audio; };
  const nota = (f, i, d, v, tipo, salida) => { const o = audio.createOscillator(), g = audio.createGain(); o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(.0001, i); g.gain.exponentialRampToValueAtTime(v, i + .015); g.gain.exponentialRampToValueAtTime(.0001, i + d); o.connect(g).connect(salida); o.start(i); o.stop(i + d + .03); };
  // Melodía propia: 16 compases de 8 corcheas. '-' es silencio.
  const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = n => 440 * 2 ** ((SEMI[n[0]] + 12 * (+n[1] + 1) - 69) / 12), notas = t => t.trim().split(/\s+/);
  const VOZ = `E5 - G5 - E5 D5 C5 -  D5 - G4 - B4 - D5 -  C5 - E5 - A5 G5 E5 -  F5 - E5 D5 C5 - - -
    E5 - G5 - C6 B5 G5 -  D5 - E5 D5 B4 - G4 -  A4 C5 - F5 E5 - D5 -  C5 - - G4 C5 - - -
    A5 - F5 - A5 - C6 -  G5 - E5 - C5 - E5 -  F5 E5 D5 - A4 - D5 -  G5 - - F5 D5 - B4 -
    G5 - E5 - B4 - E5 -  A5 - G5 E5 C5 - - -  D5 - F5 - G5 F5 D5 -  C5 - E5 - C5 - - -`.trim().split(/\s+/);
  const BAJO = 'C3 G2 A2 F2 C3 G2 F2 C3 F2 C3 D3 G2 E3 A2 G2 C3'.split(' ');
  const ACORDE = { C3: 'E4 G4', G2: 'D4 G4', A2: 'E4 A4', F2: 'F4 A4', D3: 'F4 A4', E3: 'E4 G4' };
  const PASOS = { nino: 60 / 108 / 2, joven: 60 / 84 / 2 };
  // Para mayores: base tranquila con acordes, bajo, caja suave y una melodía con eco. También es propia.
  const J_ACORDES = ['A3 C4 E4 G4', 'F3 A3 C4 E4', 'C4 E4 G4 B4', 'G3 B3 D4 E4', 'D4 F4 A4 C5', 'E3 G3 B3 D4', 'A3 C4 E4 G4', 'G3 B3 D4 A4'].map(a => a.split(' ')), J_BAJO = 'A2 F2 C3 G2 D3 E2 A2 G2'.split(' ');
  const J_VOZ = `- - E5 - - D5 - C5  - - - - A4 - C5 -  - G4 - - E5 - D5 -  - - - B4 - - - -
    - - F5 - E5 - D5 -  - - B4 - - D5 - -  C5 - - - E5 - G5 -  - - D5 - - - - -
    - - E5 - G5 - E5 -  - A5 - - G5 - - -  E5 - - D5 - - C5 -  - - D5 - B4 - - -
    - - A4 - C5 - F5 -  - E5 - - D5 - B4 -  - - C5 - - A4 - -  - - - - - - - -`.trim().split(/\s+/);
  let ruido, eco;
  const golpe = (i, d, v, paso) => { ruido ||= (() => { const b = audio.createBuffer(1, audio.sampleRate * .3, audio.sampleRate), c = b.getChannelData(0); for (let k = 0; k < c.length; k++) c[k] = Math.random() * 2 - 1; return b; })(); const s = audio.createBufferSource(), g = audio.createGain(), f = audio.createBiquadFilter(); s.buffer = ruido; f.type = paso > 5000 ? 'highpass' : 'bandpass'; f.frequency.value = paso; g.gain.setValueAtTime(v, i); g.gain.exponentialRampToValueAtTime(.0001, i + d); s.connect(f).connect(g).connect(volumen); s.start(i); s.stop(i + d); };
  const bombo = i => { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.setValueAtTime(120, i); o.frequency.exponentialRampToValueAtTime(42, i + .12); g.gain.setValueAtTime(.24, i); g.gain.exponentialRampToValueAtTime(.0001, i + .26); o.connect(g).connect(volumen); o.start(i); o.stop(i + .3); };
  const compasJoven = (paso, sig) => {
    const s = paso % 8, c = (paso >> 3) % 8, i = sig + (s % 2 ? .05 : 0), v = J_VOZ[paso]; // las corcheas pares llegan un pelín tarde
    if (s === 0 || s === 3) J_ACORDES[c].forEach((n, k) => nota(hz(n), i + k * .012, s ? .5 : 1.1, s ? .016 : .026, 'triangle', volumen));
    if (s === 0 || s === 5) nota(hz(J_BAJO[c]), i, .55, .15, 'sine', volumen);
    if (s === 0 || s === 5) bombo(i); if (s === 2 || s === 6) golpe(i, .16, .05, 1900); golpe(i, .05, s % 2 ? .012 : .02, 7500);
    if (v !== '-') { nota(hz(v), i, .6, .05, 'sine', eco); nota(hz(v), i, .5, .028, 'triangle', volumen); }
  };
  // ---------- Más canciones, también propias. Cada una: título, lo que dura una corchea, corcheas por compás, compases y qué suena en cada paso ----------
  // «Tiovivo»: un vals de caja de música.
  const T_VOZ = notas(`E5 - G5 - C6 -  B5 - G5 - E5 -  A5 - C6 - A5 -  G5 - - - - -  D5 - F5 - B5 -  A5 - G5 - F5 -  E5 - G5 - E5 -  D5 - - - - -
    E5 - G5 - C6 -  B5 - G5 - E5 -  A5 - C6 - A5 -  C6 - B5 - A5 -  F5 - A5 - F5 -  G5 - F5 - D5 -  E5 - D5 - B4 -  C5 - - - - -`), T_BAJO = notas('C3 E3 F2 C3 G2 G2 C3 G2 C3 E3 F2 A2 D3 G2 G2 C3');
  const compasTiovivo = (p, i) => {
    const s = p % 6, b = T_BAJO[Math.floor(p / 6)], v = T_VOZ[p];
    if (s === 0) nota(hz(b), i, .5, .13, 'triangle', volumen); if (s === 2 || s === 4) ACORDE[b].split(' ').forEach(n => nota(hz(n), i, .2, .032, 'triangle', volumen));
    if (v !== '-') { nota(hz(v), i, .7, .07, 'sine', volumen); nota(hz(v) * 2, i, .35, .022, 'triangle', volumen); nota(hz(v) * 4, i, .12, .006, 'sine', volumen); }
  };
  // «Nubes»: lenta y suave, con un arpegio.
  const N_VOZ = notas(`E5 - - - G5 - - -  A5 - G5 - E5 - - -  C5 - - D5 E5 - - -  D5 - - - - - - -  E5 - - - G5 - - -  C6 - A5 - G5 - - -  E5 - D5 - C5 - D5 -  C5 - - - - - - -
    A5 - - - G5 - E5 -  F5 - - - A5 - - -  G5 - E5 - D5 - C5 -  D5 - - - - - - -  A5 - - - C6 - - -  G5 - - - E5 - - -  F5 - E5 - D5 - B4 -  C5 - - - - - - -`), N_BAJO = notas('C3 A2 F2 G2 C3 F2 G2 C3 F2 D3 C3 G2 F2 C3 G2 C3'), N_ARP = { C3: 'C4 E4 G4 E4', A2: 'A3 C4 E4 C4', F2: 'F3 A3 C4 A3', G2: 'G3 B3 D4 B3', D3: 'D4 F4 A4 F4' };
  const compasNubes = (p, i) => {
    const s = p % 8, b = N_BAJO[p >> 3], v = N_VOZ[p]; if (s === 0) nota(hz(b), i, 1.6, .11, 'sine', volumen);
    nota(hz(N_ARP[b].split(' ')[s % 4]), i, .7, .028, 'sine', volumen); if (v !== '-') { nota(hz(v), i, 1.1, .06, 'sine', eco); nota(hz(v), i, .9, .03, 'triangle', volumen); }
  };
  // «Azotea»: más viva, con bombo marcado y bajo a contratiempo.
  const Z_VOZ = notas(`A4 - C5 - E5 - D5 C5  - - C5 - A4 - - -  G4 - C5 - E5 - G5 E5  - - D5 - B4 - - -  A5 - G5 - E5 - D5 C5  - - F5 - E5 - C5 -  E5 - - D5 C5 - G4 -  B4 - - - D5 - - -
    E5 - E5 - D5 - C5 -  C5 - - - A4 - C5 -  G5 - G5 - E5 - D5 -  D5 - - - B4 - D5 -  C6 - B5 - A5 - E5 -  F5 - - - E5 D5 C5 -  E5 - - - G5 - - -  D5 - - - - - - -`), Z_BAJO = notas('A2 F2 C3 G2'), Z_AC = { A2: 'A3 C4 E4', F2: 'A3 C4 F4', C3: 'G3 C4 E4', G2: 'G3 B3 D4' };
  const compasAzotea = (p, i) => {
    const s = p % 8, b = Z_BAJO[(p >> 3) % 4], v = Z_VOZ[p]; if (s % 2 === 0) bombo(i); else golpe(i, .05, .02, 7500); if (s === 2 || s === 6) golpe(i, .14, .05, 1900);
    nota(hz(b) * (s % 4 === 3 ? 2 : 1), i, .2, s % 2 ? .1 : .05, 'triangle', volumen); if (s === 0 || s === 3 || s === 6) Z_AC[b].split(' ').forEach(n => nota(hz(n), i, .22, .018, 'sawtooth', volumen));
    if (v !== '-') { nota(hz(v), i, .28, .018, 'square', eco); nota(hz(v), i, .32, .04, 'triangle', volumen); }
  };
  // «Lluvia»: para concentrarse, sin percusión.
  const L_AC = ['A3 C4 E4 G4 B4 G4 E4 C4', 'F3 A3 C4 E4 G4 E4 C4 A3', 'D3 A3 C4 F4 A4 F4 C4 A3', 'E3 G3 B3 D4 G4 D4 B3 G3'].map(notas), L_VOZ = notas(`E5 - - - - - - -  - - - - D5 - C5 -  A4 - - - - - - -  - - - - B4 - - -  C5 - - - E5 - - -  A5 - - - G5 - - -  F5 - - - E5 - C5 -  D5 - - - - - - -`);
  const compasLluvia = (p, i) => { const s = p % 8, c = (p >> 3) % 4, v = L_VOZ[p]; if (s === 0) { nota(hz(L_AC[c][0]) / 2, i, 2.6, .11, 'sine', volumen); } nota(hz(L_AC[c][s]), i, .9, .03, 'sine', eco); nota(hz(L_AC[c][s]), i, .5, .016, 'triangle', volumen); if (v !== '-') nota(hz(v), i, 1.8, .045, 'sine', eco); };
  const compasPatio = (p, i) => {
    const s = p % 8, b = BAJO[p >> 3], v = VOZ[p];
    if (v !== '-') { nota(hz(v), i, .42, .085, 'triangle', volumen); nota(hz(v) * 2, i, .16, .018, 'sine', volumen); }
    if (s === 0 || s === 4) nota(hz(b), i, .5, .13, 'triangle', volumen);
    if (s === 2 || s === 6) ACORDE[b].split(' ').forEach(n => nota(hz(n), i, .2, .035, 'triangle', volumen));
  };
  const CANCIONES = {
    nino: [['Patio', PASOS.nino, 128, compasPatio], ['Tiovivo', 60 / 132 / 2, 96, compasTiovivo], ['Nubes', 60 / 76 / 2, 128, compasNubes]],
    joven: [['Cancha', PASOS.joven, 128, compasJoven], ['Azotea', 60 / 108 / 2, 128, compasAzotea], ['Lluvia', 60 / 66 / 2, 64, compasLluvia]]
  };
  let estilo = 'nino', cual = 0; const suya = () => CANCIONES[estilo][cual] || CANCIONES[estilo][0], titulo = () => suya()[0];
  const tema = (t, c = cual) => { if (t !== estilo || c !== cual) { estilo = t; cual = c; paso = 0; if (suena) { musica(false); musica(true); } } };
  const cancion = c => tema(estilo, c);
  let vMus = .4, vEf = .16, volumen, reloj, sig = 0, paso = 0, suena = false;
  const programar = () => {
    if (audio.state !== 'running') return;
    // Baja mucho mientras el juego lee en voz alta.
    volumen.gain.setTargetAtTime(vMus * (sueno ? .45 : 1) * (HABLA.hablando() ? .18 : 1), audio.currentTime, .15);
    if (sig < audio.currentTime) sig = audio.currentTime + .08;
    const [, dura, largo, toca] = suya();
    for (; sig < audio.currentTime + .5; sig += dura * (sueno ? 1.3 : 1), paso = (paso + 1) % largo) toca(paso, sig);
  };
  const musica = si => {
    if (si === suena) { if (si) oir(); return; }
    if (si) { if (!oir()) return; volumen = audio.createGain(); volumen.gain.value = .0001; volumen.connect(audio.destination); eco = audio.createDelay(1); eco.delayTime.value = PASOS.joven * 1.5; { const r = audio.createGain(); r.gain.value = .32; eco.connect(r).connect(eco); eco.connect(volumen); } sig = 0; suena = true; reloj = setInterval(programar, 150); programar(); }
    else { suena = false; clearInterval(reloj); const v = volumen; v.gain.cancelScheduledValues(0); v.gain.setTargetAtTime(0, audio.currentTime, .06); setTimeout(() => v.disconnect(), 700); }
  };
  document.addEventListener('visibilitychange', () => { if (audio) document.hidden ? audio.suspend() : audio.resume(); });
  const tocar = notas => { if (oir()) notas.forEach(([f, t, d, tipo = 'triangle', v = 1]) => nota(f, audio.currentTime + t, d, vEf * (sueno ? .4 : 1) * v, tipo, audio.destination)); };
  // Los navegadores paran el sonido al cambiar de aplicación: se recupera con el siguiente toque.
  for (const e of ['pointerdown', 'pointerup', 'keydown']) addEventListener(e, () => { if (audio && audio.state !== 'running') audio.resume().catch(() => {}); }, true);
  // De 0 a 1. La curva hace que cada paso del regulador se note igual.
  const volumenes = (m, ef) => { vMus = .86 * m ** 1.5; vEf = Math.max(.0002, .225 * ef ** 1.5); if (suena) volumen.gain.setTargetAtTime(vMus, audio.currentTime, .05); };
  return { oir, tema, cancion, titulo, ahorrar: si => { ahorro = si; }, dormir: si => { sueno = si; }, volumenes, estallar, fiesta, musica, tocar, calma, get suena() { return suena; }, get sonando() { return suena && audio?.state === 'running'; }, get audio() { return audio; } };
})();
