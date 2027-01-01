// Modo sin conexión. Generado con herramientas/empaquetar.js a partir de herramientas/sw-modelo.js.
// Cada versión guarda su propia copia completa, así que nunca se mezclan archivos de versiones distintas.
const CAJA = 'recreo-164e5b159838', VOCES = 'recreo-voces-2', BASE = ["./","privacidad.html","style.css","dibujos.js","dibujos2.js","dibujos3.js","dibujos4.js","dibujos5.js","dibujos6.js","dibujos7.js","escenas.js","nombres.js","materias.js","reparto.js","bancos.js","lectura.js","efectos.js","voz.js","carrera.js","cuadro.js","cuentas.js","piezas.js","juegos.js","juego.js","fuentes/baloo-2.woff2","fuentes/nunito.woff2","icono.svg","icono-192.png","recreo.webmanifest","voces/lista.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(CAJA).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('recreo-') && k !== CAJA && k !== VOCES).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Las frases grabadas se guardan aparte al oírlas y sirven para todas las versiones. Si se vuelve a grabar una que ya existía, hay que subir el número de VOCES.
  if (u.pathname.endsWith('.mp3')) return e.respondWith(caches.open(VOCES).then(async c => { const g = await c.match(e.request); if (g) return g; const r = await fetch(e.request); if (r.status === 200) c.put(e.request, r.clone()); return r; }));
  const clave = e.request.mode === 'navigate' && u.pathname === new URL('./', location).pathname ? './' : e.request;
  e.respondWith(caches.open(CAJA).then(async c => {
    const g = await c.match(clave, { ignoreSearch: true }); if (g) return g;
    const r = await fetch(e.request); // las preguntas y los mapas se guardan la primera vez que se usan
    if (r.ok && /\/(datos\/\w+|mapas)\.js$/.test(u.pathname)) c.put(e.request, r.clone());
    return r;
  }));
});
