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
  const decir = (t, l, quien, volumen) => {
    if (!puede) return;
    const u = new SpeechSynthesisUtterance(t), v = elegir(l, quien), suya = v && NOMBRES[quien].test(v.name);
    u.lang = l; if (v) u.voice = v; u.volume = volumen; u.rate = .92;
    u.pitch = quien === 'mujer' ? 1.12 : suya ? 1 : .75; // si no hay voz de hombre, se hace más grave la que haya
    speechSynthesis.speak(u);
  };
  const callar = () => { if (puede) speechSynthesis.cancel(); };
  // Algunas máquinas cargan la lista de voces tarde: mientras está vacía se supone que habrá.
  const hay = () => puede && (!speechSynthesis.getVoices().length || speechSynthesis.getVoices().some(v => /^es/i.test(v.lang)));
  if (puede) speechSynthesis.getVoices();
  return { puede, decir, callar, hay, elegir };
})();
