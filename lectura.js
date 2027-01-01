// Qué se lee en voz alta en cada pregunta. Lo usan el juego y herramientas/frases.js, que saca la lista de frases que hay que grabar.
// Cada frase es [texto, idioma]. Si cambias un texto, vuelve a grabarlo (ver herramientas/voces/LEEME.md); mientras, lo lee la voz del dispositivo.
const LECTURA = (() => {
  const ES = 'es-ES', EN = 'en-GB';
  const clave = (t, l) => { let h = 2166136261; for (const c of new TextEncoder().encode(l + t)) h = Math.imul(h ^ c, 16777619) >>> 0; return h.toString(36).padStart(7, '0'); };
  const SALUDO = '¡Hola! Vamos a aprender jugando.', BIEN = '¡Muy bien!';
  const casi = nombre => nombre ? `Casi. Has tocado ${nombre}. Mira, es este.` : 'Casi. Mira, es este.';
  const antes = (q, { mini, ingles, orden = [], nuevo = '' }) => {
    if (mini) return q.en ? [['Toca', ES], [q.en, EN]] : [[q.p, ES]];
    if (q.en) return [[q.en, EN]];
    if (nuevo) return /^(Ordena|Une|Escribe|Completa|Clasifica|En |¿)|[áéíóúñ]/.test(q.p) ? [[q.p.replace('___', ', hueco, '), ES]] : [[q.p.replace('___', '...'), EN], ...(q.o ? orden.map(k => [q.o[k], EN]) : [])];
    if (ingles && /^(«[^»]*[a-z]|One)/.test(q.p)) return [[q.p.replace('___', '...'), EN]]; // frases en inglés con hueco
    return [[q.p.replace('___', ', hueco, '), ES], ...(q.o && !ingles ? orden.map(k => [q.o[k], ES]) : [])];
  };
  // En Infantil se dice también si ha acertado y qué dibujo ha tocado.
  const despues = (q, { mini, acierto, nombre, nuevo = '' }) => mini
    ? [[acierto ? BIEN : casi(nombre), ES], q.en ? [q.en, EN] : [q.x, ES]]
    : [[q.x, /^enc/.test(nuevo) ? EN : ES], ...(q.m ? [[q.m, /^enc/.test(nuevo) ? EN : ES]] : [])];
  return { clave, SALUDO, BIEN, casi, antes, despues };
})();
