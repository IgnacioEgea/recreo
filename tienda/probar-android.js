// Se conecta a la página de la app dentro del emulador (solo funciona con la versión de prueba).
(async () => {
  const p = (await (await fetch('http://localhost:9222/json')).json()).find(x => x.type === 'page');
  const ws = new WebSocket(p.webSocketDebuggerUrl); await new Promise((si, no) => { ws.onopen = si; ws.onerror = no; });
  let n = 0; const ver = e => new Promise(si => { const id = ++n; ws.addEventListener('message', function f(m) { const d = JSON.parse(m.data); if (d.id === id) { ws.removeEventListener('message', f); si(d.result.result?.value ?? JSON.stringify(d.result)); } }); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: e, awaitPromise: true, returnByValue: true } })); });
  const texto = await ver('document.body.innerText.replace(/\\s+/g, " ").slice(0, 120)');
  const pantalla = await ver('innerWidth + "x" + innerHeight + ", ancho sobrante " + (document.documentElement.scrollWidth - innerWidth) + ", Chrome " + navigator.userAgent.match(/Chrome.(\\d+)/)[1]');
  const datos = await ver('cargar("infantil").then(() => "preguntas cargadas", e => "ERROR " + e)');
  const voz = await ver('Promise.race([Capacitor.nativePromise("TextToSpeech", "speak", { text: "Hola", lang: "es-ES", rate: 1, volume: 1, pitch: 1, queueStrategy: 0 }).then(() => "leída", e => "aviso: " + (e.message || e)), new Promise(r => setTimeout(() => r("sin respuesta en 15 s"), 15000))])');
  console.log(`::notice title=Android::${texto} | ${pantalla} | ${datos} | voz ${voz}`);
  process.exit(/Recreo|juegas|apodo/i.test(texto) && datos === 'preguntas cargadas' ? 0 : 1);
})().catch(e => { console.log('::error title=Android::' + (e.message || e)); process.exit(1); });
