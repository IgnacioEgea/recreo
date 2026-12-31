// Fondo en capas, confeti y música. No guarda nada: juego.js decide cuándo se usan.
const EFECTOS = (() => {
  const calma = matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- Fondo: tizas, colinas y colegio, cada capa se mueve a distinta velocidad ----------
  const tiza = (x, y, g, d) => `<g transform="translate(${x} ${y}) rotate(${g})">${d}</g>`;
  const TIZAS = `<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    ${tiza(110, 140, 0, '<circle r="34"/><path d="M0-52v-18M0 52v18M-52 0h-18M52 0h18M37-37l12-12M-37-37l-12-12M37 37l12 12M-37 37l-12 12"/>')}
    ${tiza(1060, 170, 12, '<path d="M0-60l40 54-40 66-40-66zM0-60V60M-40-6h80M0 60q-26 24 0 44t0 44"/>')}
    ${tiza(90, 520, -10, '<path d="M0-44l13 28 31 4-23 21 6 31-27-15-27 15 6-31-23-21 31-4z"/>')}
    ${tiza(1110, 520, 8, '<path d="M-46 24a24 24 0 012-48 32 32 0 0160-6 26 26 0 0124 54z"/>')}
    ${tiza(420, 70, -8, '<path d="M0 0a8 8 0 0116 0 18 18 0 01-36 0 28 28 0 0156 0 38 38 0 01-76 0"/>')}
    ${tiza(780, 90, 6, '<path d="M-30 30L0-34 30 30M-19 8h38"/>')}
    ${tiza(610, 640, 0, '<path d="M-90 0h60v60h-60zM-30 0h60v60h-60zM30-30h60v60h-60zM30 30h60v60h-60z"/>')}
    ${tiza(280, 330, 14, '<path d="M-18-26q34-14 34 10 0 14-18 15 22 1 22 18 0 26-40 14"/>')}
    ${tiza(930, 380, -12, '<path d="M0 30Q-52-4-30-28 -10-44 0-20 10-44 30-28 52-4 0 30z"/>')}</svg>`;
  const LEJOS = `<svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice"><path d="M0 130Q160 50 330 116T690 96t300 12 210-22v134H0z" fill="#1c4eb8"/></svg>`;
  const arbol = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0h12v50H-6z" fill="#113174"/><circle cy="-16" r="34" fill="#173f97"/><circle cx="-24" cy="4" r="22" fill="#173f97"/><circle cx="24" cy="4" r="22" fill="#173f97"/></g>`;
  const CERCA = `<svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice"><path d="M0 180Q300 140 620 172T1200 158v62H0z" fill="#15398a"/><path d="M850 78h170v96H850z" fill="#173f97"/><path d="M836 80l99-52 99 52z" fill="#113174"/><path d="M932 28V2h28l-8 8 8 8h-24" fill="#113174"/><g fill="#3f70d8"><path d="M868 98h26v24h-26zM976 98h26v24h-26zM920 126h30v48h-30z"/><circle cx="935" cy="64" r="11"/></g>${arbol(110, 118, 1)}${arbol(196, 134, .75)}${arbol(770, 126, .85)}${arbol(1104, 116, 1.05)}</svg>`;
  const fondo = document.createElement('div');
  fondo.id = 'fondo'; fondo.setAttribute('aria-hidden', 'true');
  fondo.innerHTML = `<div class="capa tizas">${TIZAS}</div><div class="capa lejos">${LEJOS}</div><div class="capa cerca">${CERCA}</div>`;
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
    if (calma.matches) return;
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
  const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = n => 440 * 2 ** ((SEMI[n[0]] + 12 * (+n[1] + 1) - 69) / 12);
  const VOZ = `E5 - G5 - E5 D5 C5 -  D5 - G4 - B4 - D5 -  C5 - E5 - A5 G5 E5 -  F5 - E5 D5 C5 - - -
    E5 - G5 - C6 B5 G5 -  D5 - E5 D5 B4 - G4 -  A4 C5 - F5 E5 - D5 -  C5 - - G4 C5 - - -
    A5 - F5 - A5 - C6 -  G5 - E5 - C5 - E5 -  F5 E5 D5 - A4 - D5 -  G5 - - F5 D5 - B4 -
    G5 - E5 - B4 - E5 -  A5 - G5 E5 C5 - - -  D5 - F5 - G5 F5 D5 -  C5 - E5 - C5 - - -`.trim().split(/\s+/);
  const BAJO = 'C3 G2 A2 F2 C3 G2 F2 C3 F2 C3 D3 G2 E3 A2 G2 C3'.split(' ');
  const ACORDE = { C3: 'E4 G4', G2: 'D4 G4', A2: 'E4 A4', F2: 'F4 A4', D3: 'F4 A4', E3: 'E4 G4' };
  const PASO = 60 / 108 / 2;
  let volumen, reloj, sig = 0, paso = 0, suena = false;
  const programar = () => {
    if (audio.state !== 'running') return;
    // Baja mucho mientras el juego lee en voz alta.
    volumen.gain.setTargetAtTime(window.speechSynthesis?.speaking ? .07 : .4, audio.currentTime, .15);
    if (sig < audio.currentTime) sig = audio.currentTime + .08;
    for (; sig < audio.currentTime + .5; sig += PASO, paso = (paso + 1) % VOZ.length) {
      const s = paso % 8, b = BAJO[paso >> 3], v = VOZ[paso];
      if (v !== '-') { nota(hz(v), sig, .42, .085, 'triangle', volumen); nota(hz(v) * 2, sig, .16, .018, 'sine', volumen); }
      if (s === 0 || s === 4) nota(hz(b), sig, .5, .13, 'triangle', volumen);
      if (s === 2 || s === 6) ACORDE[b].split(' ').forEach(n => nota(hz(n), sig, .2, .035, 'triangle', volumen));
    }
  };
  const musica = si => {
    if (si === suena) return;
    if (si) { if (!oir()) return; volumen = audio.createGain(); volumen.gain.value = .0001; volumen.connect(audio.destination); sig = 0; suena = true; reloj = setInterval(programar, 150); programar(); }
    else { suena = false; clearInterval(reloj); const v = volumen; v.gain.cancelScheduledValues(0); v.gain.setTargetAtTime(0, audio.currentTime, .06); setTimeout(() => v.disconnect(), 700); }
  };
  document.addEventListener('visibilitychange', () => { if (audio) document.hidden ? audio.suspend() : audio.resume(); });
  const tocar = notas => { if (oir()) notas.forEach(([f, t, d]) => nota(f, audio.currentTime + t, d, .16, 'triangle', audio.destination)); };
  return { estallar, fiesta, musica, tocar, calma, get suena() { return suena; }, get audio() { return audio; } };
})();
