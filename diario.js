// Repaso repartido en el tiempo y diario de lo que se juega cada día. Solo cambia los datos del jugador; no pinta nada.
const DIARIO = (() => {
  // Número del día, según la hora del dispositivo.
  const hoy = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
  // Lo fallado vuelve al día siguiente, a los 3 días y a los 7. Con tres aciertos en su día se da por aprendido.
  const ESPERA = [1, 3, 7], TOPE = 800, DIAS = 70;
  // yo.rep[id] = [paso, día en que toca]
  const fallar = (yo, f) => {
    const r = yo.rep ||= {}; delete r[f]; r[f] = [0, hoy() + ESPERA[0]];
    const k = Object.keys(r); if (k.length > TOPE) delete r[k[0]];
  };
  // Devuelve true si con este acierto queda aprendida.
  const acertar = (yo, f) => {
    const r = yo.rep?.[f]; if (!r) { if (yo.fallos.includes(f)) fallar(yo, f); return false; }
    if (r[1] > hoy()) return false;
    if (r[0] >= 2) { delete yo.rep[f]; return true; }
    r[0]++; r[1] = hoy() + ESPERA[r[0]]; return false;
  };
  const tocan = yo => Object.keys(yo.rep || {}).filter(k => yo.rep[k][1] <= hoy());
  // yo.dias[día] = { s: segundos, m: { 'curso/materia': [aciertos, respuestas] } }
  const dia = yo => {
    const d = yo.dias ||= {}, h = hoy(); if (!d[h]) { d[h] = { s: 0, m: {} }; for (const k in d) if (+k < h - DIAS) delete d[k]; } return d[h];
  };
  const apuntar = (yo, e, a, ok) => { const m = dia(yo).m, c = m[e + '/' + a] ||= [0, 0]; c[1]++; if (ok) c[0]++; };
  // Suma de varios días: desde hace «de» días hasta hace «a» días, los dos incluidos.
  const sumar = (yo, de, a = 0) => {
    const t = { s: 0, ok: 0, n: 0, dias: 0, m: {} }, h = hoy();
    for (let i = h - de; i <= h - a; i++) { const d = yo.dias?.[i]; if (!d) continue; let n = 0; t.s += d.s; for (const k in d.m) { const c = t.m[k] ||= [0, 0]; c[0] += d.m[k][0]; c[1] += d.m[k][1]; t.ok += d.m[k][0]; n += d.m[k][1]; } t.n += n; if (n || d.s > 59) t.dias++; }
    return t;
  };
  return { hoy, fallar, acertar, tocan, dia, apuntar, sumar };
})();
