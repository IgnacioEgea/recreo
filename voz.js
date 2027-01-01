// Voz que lee. Elige la voz más natural del dispositivo para el idioma y la persona pedidos (mujer u hombre).
const HABLA = (() => {
  const puede = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const NOMBRES = {
    mujer: /elvira|abril|ximena|irene|estrella|triana|vera|m[oó]nica|marisol|conchita|luc[ií]a|helena|laura|google español|sonia|libby|maisie|kate|serena|martha|hazel|susan|stephanie|female|mujer|femenin/i,
    hombre: /[aá]lvaro|arnau|dar[ií]o|el[ií]as|sa[uú]l|teo\b|jorge|pablo|enrique|diego|ryan|thomas|daniel|arthur|oliver|george|\bmale|hombre|masculin/i
  };
  const BUENA = /natural|neural|online|premium|enhanced|mejorad|siri/i, RARA = /eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|espeak/i;
  const lengua = v => v.lang.replace('_', '-').toLowerCase();
  const elegir = (l, quien) => {
    const otra = quien === 'mujer' ? 'hombre' : 'mujer';
    const puntos = v => (lengua(v) === l.toLowerCase() ? 200 : 0) + (NOMBRES[quien].test(v.name) ? 60 : NOMBRES[otra].test(v.name) ? -40 : 0) + (BUENA.test(v.name) ? 35 : 0) + (/google/i.test(v.name) ? 20 : 0) - (RARA.test(v.name) ? 70 : 0);
    return speechSynthesis.getVoices().filter(v => lengua(v).startsWith(l.slice(0, 2))).map(v => [puntos(v), v]).sort((a, b) => b[0] - a[0])[0]?.[1] || null;
  };
  const conMaquina = (t, l, quien, volumen) => {
    if (!puede) return;
    const u = new SpeechSynthesisUtterance(t), v = elegir(l, quien) || (/^(ca|eu|gl)/.test(l) ? elegir('es-ES', quien) : null), suya = v && NOMBRES[quien].test(v.name);
    u.lang = v ? v.lang.replace('_', '-') : l; if (v) u.voice = v; // sin voz en catalán, euskera o gallego, lo lee la de castellano
    u.volume = volumen; u.rate = .92;
    u.pitch = quien === 'mujer' ? 1.12 : suya ? 1 : .75; // si no hay voz de hombre, se hace más grave la que haya
    speechSynthesis.speak(u);
  };

  // ---------- Voces grabadas (voces/) ----------
  // lista.json dice qué frases hay de cada voz. Si falta una frase o no se puede descargar, la lee la voz del dispositivo.
  let grabadas = {}, turno = 0, cola = [], ocupada = false, fuente = null;
  // Se pide cuando la página ya ha cargado, para no retrasar el menú.
  const lista = new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', () => setTimeout(r, 400))).then(() => fetch('voces/lista.json')).then(r => r.ok ? r.json() : {}).then(j => { for (const q in j) grabadas[q] = { carpeta: j[q].carpeta, hay: new Set(j[q].frases.match(/.{7}/g)) }; }).catch(() => {});
  const sonidos = new Map(); // las últimas frases descargadas
  const ruta = (t, l, quien) => { const g = grabadas[quien], h = LECTURA.clave(t, l); return g?.hay.has(h) ? `voces/${g.carpeta}/${h}.mp3` : ''; };
  const bajar = r => {
    if (!sonidos.has(r)) {
      const p = fetch(r).then(x => { if (!x.ok) throw 0; return x.arrayBuffer(); }).then(b => EFECTOS.oir().decodeAudioData(b)); p.catch(() => sonidos.delete(r));
      sonidos.set(r, p); if (sonidos.size > 40) sonidos.delete(sonidos.keys().next().value);
    }
    return sonidos.get(r);
  };
  const seguir = async () => {
    if (ocupada) return; ocupada = true; const mio = turno;
    while (cola.length && mio === turno) {
      const [t, l, quien, volumen] = cola.shift(), r = ruta(t, l, quien);
      if (!r) { conMaquina(t, l, quien, volumen); continue; }
      try {
        const b = await bajar(r); if (mio !== turno) return;
        await new Promise(fin => {
          const a = EFECTOS.oir(), g = a.createGain(); g.gain.value = volumen; g.connect(a.destination);
          fuente = a.createBufferSource(); fuente.buffer = b; fuente.onended = fin; fuente.connect(g); fuente.start();
        });
        fuente = null;
      } catch { if (mio === turno) conMaquina(t, l, quien, volumen); }
    }
    if (mio === turno) ocupada = false;
  };
  const decir = (...f) => { cola.push(f); seguir(); };
  // Descarga antes de tiempo lo que se va a decir después, para que suene sin esperar.
  const preparar = (frases, quien) => lista.then(() => frases.forEach(([t, l]) => { const r = ruta(t, l, quien); if (r) bajar(r).catch(() => {}); }));
  const callar = () => { turno++; cola = []; ocupada = false; if (fuente) { try { fuente.stop(); } catch {} fuente = null; } if (puede) speechSynthesis.cancel(); };
  const hablando = () => !!fuente || (puede && speechSynthesis.speaking);
  // Algunas máquinas cargan la lista de voces tarde: mientras está vacía se supone que habrá.
  const hay = () => !!grabadas.mujer || puede && (!speechSynthesis.getVoices().length || speechSynthesis.getVoices().some(v => /^es/i.test(v.lang)));
  if (puede) speechSynthesis.getVoices();
  return { puede, decir, preparar, callar, hablando, hay, elegir };
})();
