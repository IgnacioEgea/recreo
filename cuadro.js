// El cuadro de los pequeños: un dibujo para colorear del animal elegido. Cada estrella y cada 3 fallos corregidos dan una pincelada.
const CUADRO = (() => {
  const C = Object.fromEntries(Object.entries(CARAS).map(([k, s]) => [k, s.match(/<(path|circle|ellipse)[^>]*\/>/g)]));
  // Cuerpo de cada animal, detrás de la cabeza: [trazado, color mágico].
  const CUERPO = {
    zorro: [['M372 262q86-10 96-84 40 60 4 118-34 52-96 30z', '#f47b45'], ['M238 236h124q36 60 20 128H218q-16-68 20-128z', '#f47b45'], ['M268 246h64q20 54 6 118h-76q-14-64 6-118z', '#fff3e6'], ['M214 352q34-22 62 12h-70zM386 352q-34-22-62 12h70z', '#5a2618']],
    buho: [['M222 236q-70 40-50 124 46-20 62-70z', '#6e4630'], ['M378 236q70 40 50 124-46-20-62-70z', '#6e4630'], ['M232 226h136q30 80-10 138H242q-40-58-10-138z', '#8a5a3b'], ['M262 250h76q16 60-10 112h-56q-26-52-10-112z', '#d9ab7c']],
    rana: [['M232 290q-84-10-82 74h96z', '#4cb04a'], ['M368 290q84-10 82 74h-96z', '#4cb04a'], ['M232 240h136q24 70 2 124H230q-22-54 2-124z', '#66c95b'], ['M260 254h80q16 56 0 110h-80q-16-54 0-110z', '#d6f2b0']],
    gato: [['M376 330q70 6 62-64-4-40 30-44-2 20 0 52 4 92-84 90z', '#4a4f68'], ['M240 236h120q36 60 20 128H220q-16-68 20-128z', '#6d7390'], ['M272 250h56q18 54 6 114h-68q-12-60 6-114z', '#ffffff'], ['M214 352q34-22 62 12h-70zM386 352q-34-22-62 12h70z', '#9aa1bd']],
    pulpo: [['M236 244q-90 10-92 84 30 24 44-6 20-20 60-10z', '#9440ab'], ['M364 244q90 10 92 84-30 24-44-6-20-20-60-10z', '#9440ab'], ['M238 262q-64 50-36 100 34 8 32-26 10-26 44-30zM362 262q64 50 36 100-34 8-32-26-10-26-44-30z', '#d796e6'], ['M264 250h72q10 70-10 114h-52q-20-44-10-114z', '#b254c9']],
    panda: [['M230 250q-74 20-62 84 34 16 74-30z', '#262b3d'], ['M370 250q74 20 62 84-34 16-74-30z', '#262b3d'], ['M238 240h124q34 62 14 124H224q-20-62 14-124z', '#ffffff'], ['M222 330q-40 4-32 34h86q0-34-54-34zM378 330q40 4 32 34h-86q0-34 54-34z', '#262b3d']]
  };
  const TIPO = { leon: ['zorro', '#b5541c', '#f7b64a', '#fff1d6', '#a8622a'], tigre: ['gato', '#10214a', '#f79a3a', '#ffffff', '#e57a1f'], perro: ['zorro', '#8a5a3b', '#eec48a', '#fff6ea', '#8a5a3b'], pajaro: ['buho', '#1f6fd0', '#1f6fd0', '#3aa0f0', '#e6f5ff'], pinguino: ['buho', '#1d2642', '#1d2642', '#2b3658', '#ffffff'], elefante: ['panda', '#8297bd', '#8297bd', '#a9bbd8', '#8297bd'] };
  for (const k in TIPO) { const [de, ...c] = TIPO[k]; CUERPO[k] = CUERPO[de].map(([d], i) => [d, c[i]]); }
  const cop = 'M88 262q-62-6-54-62 2-34 36-40 8-44 54-40 44 2 46 46 34 12 26 52-10 46-60 44z';
  const FONDO = {
    zorro: ['#bfe8fb', '#ffd034', '#ffffff', '#d7e0f2', '#9db6dd', '#8fd07c', '#2f9e4f', '#7a4b32', '#f2643d', '#6bbd62'], buho: ['#31427f', '#fff0a8', '#8794c9', '#a8b2dc', '#46579c', '#2f7a52', '#226844', '#5c3a28', '#ff8fc0', '#3b9a63'],
    rana: ['#c8f0ee', '#ffd034', '#ffffff', '#e1f4f4', '#7cc7a4', '#6cc7ee', '#38b35a', '#8a5a3b', '#ff8fc0', '#4aa9dc'], gato: ['#ffd9a8', '#f2643d', '#fff3e0', '#ffe6c9', '#e59a6c', '#b9d977', '#7fae3d', '#7a4b32', '#d6263b', '#98c456'],
    pulpo: ['#7fd0f0', '#ffe27a', '#d7f3fd', '#c2ebfa', '#4f9fd1', '#f6dfa8', '#ff8f70', '#d76a52', '#ffd034', '#e8c987'], panda: ['#d3f3dc', '#ffd034', '#ffffff', '#eafaee', '#a8d8b4', '#a6dd88', '#37a15b', '#6a8a3b', '#ff8fc0', '#7cc768']
  };
  Object.assign(FONDO, { leon: ['#ffe3a6', '#f2643d', '#fff6e0', '#ffedc4', '#e0a95e', '#e9c46a', '#8fb04a', '#8a5a3b', '#d6263b', '#d9a94e'], tigre: FONDO.rana, perro: FONDO.zorro, pajaro: FONDO.panda, pinguino: ['#bfe4fb', '#fff0a8', '#ffffff', '#eaf6ff', '#9cc9ea', '#e6f4ff', '#3b9a7a', '#7a4b32', '#ff8fc0', '#ffffff'], elefante: FONDO.gato });
  // Las 18 partes de un cuadro, de atrás adelante. Las cuatro últimas son la cabeza.
  const partes = k => {
    const f = FONDO[k], cab = C[k], fijas = cab.filter(s => /fill="[^"]+"/.test(s) && !/fill="none"/.test(s)).slice(0, 4);
    return [
      ['<path d="M0 0h600v400H0z"/>', f[0]], ['<circle cx="506" cy="82" r="44"/>', f[1]], ['<path d="M96 96a24 24 0 012-48 36 36 0 0166-8 28 28 0 0132 56z"/>', f[2]], ['<path d="M352 70a18 18 0 012-36 27 27 0 0150-6 21 21 0 0124 42z"/>', f[3]],
      ['<path d="M0 280Q110 150 240 236 380 110 600 250v60H0z"/>', f[4]], ['<path d="M0 290q160-44 320-12t280-16v138H0z"/>', f[5]], [`<path d="${cop}"/>`, f[6]], ['<path d="M104 256h30l10 92H94z"/>', f[7]],
      ['<path d="M500 330q-30-6-24-28 20-10 28 6 0-26 22-24 18 8 6 28 24-4 26 16-10 20-30 8 2 26-18 26-20-6-10-32zM512 356h10v36h-10z"/>', f[8]], ['<path d="M0 366q150-34 300-8t300-10v52H0z"/>', f[9]],
      ...CUERPO[k].map(([d, c]) => [`<path d="${d}"/>`, c]),
      ...fijas.map(s => { const c = s.match(/fill="([^"]+)"/)[1]; return [`<g transform="translate(176 8) scale(2.480)">${s.replace(/ fill="[^"]+"/, '')}</g>`, c, 1]; })
    ];
  };
  const PALETA = ['#d6263b', '#f2643d', '#ffd034', '#38b35a', '#7fd6f7', '#1f56c9', '#9a57c4', '#ff8fc0', '#8a5a3b', '#ffffff'];
  // c: { parte: color }. Con 0 se usa el color mágico (el suyo). Lo que falta por pintar queda en blanco.
  const pintar = ({ a, c }, alt = 'Mi cuadro') => {
    const P = partes(a), cab = C[a], ya = cab.filter(s => /fill="[^"]+"/.test(s) && !/fill="none"/.test(s)).slice(0, 4), resto = cab.filter(s => !ya.includes(s)).join('');
    return `<svg viewBox="0 0 600 400" role="img" aria-label="${alt}, ${Object.keys(c).length} de ${P.length} partes pintadas">${P.map(([d, m, fina], i) => `<g class="parte${i in c ? ' ya' : ''}" data-parte="${i}" fill="${i in c ? c[i] || m : '#fff'}" stroke="#10214a" stroke-width="${fina ? 1.4 : 3.5}" stroke-linejoin="round">${d}</g>`).join('')}<g transform="translate(176 8) scale(2.480)" pointer-events="none">${resto}</g></svg>`;
  };
  return { pintar, PALETA, TOTAL: 18, partes };
})();
