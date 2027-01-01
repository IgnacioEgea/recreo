// Preguntas que se responden moviendo piezas: ordenar, clasificar, unir parejas y escribir. Cada pieza se puede arrastrar o tocar.
const PIEZAS = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const mezclar = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const distinta = l => { for (let n = 0; n < 12; n++) { const m = mezclar(l); if (l.length < 2 || m.some((x, i) => x !== l[i])) return m; } return [...l].reverse(); };
  const pieza = (t, k) => `<button type="button" class="trozo" data-pz="${k}">${esc(t)}</button>`;
  const llano = (s, tildes) => { let t = s.toLowerCase().replace(/[’`´]/g, "'").replace(/[.,;:!?¿¡"«»]/g, '').replace(/\s+/g, ' ').trim(); if (!tildes) t = t.normalize('NFD').replace(/[\u0300-\u0302\u0308]/g, ''); return t; };
  const COMPROBAR = '<button type="button" class="boton comprobar" disabled>Comprobar</button>';
  const pintar = q => {
    if (q.t === 'cuenta') return CUENTAS.pintar(q);
    if (q.t === 'orden') return `<div class="tablero orden${q.junto ? ' junto' : ''}"><div class="huecos">${q.pz.map((_, i) => `<span class="sitio" data-sitio="${i}"></span>`).join('')}</div><div class="monton">${distinta(q.pz.map((_, i) => i)).map(i => pieza(q.pz[i], i)).join('')}</div>${COMPROBAR}</div>`;
    if (q.t === 'clases') { const l = q.cl.flatMap(([, v], c) => v.map(x => [x, c])); return `<div class="tablero clases"><div class="sacos">${q.cl.map(([n], i) => `<div class="saco" data-caja="${i}" role="group" aria-label="${esc(n)}"><b>${esc(n)}</b><div></div></div>`).join('')}</div><div class="monton">${mezclar(l).map(([x, c]) => pieza(x, c)).join('')}</div>${COMPROBAR}</div>`; }
    if (q.t === 'pares') return `<div class="tablero pares"><div>${mezclar(q.pr.map((_, i) => i)).map(i => `<button type="button" class="trozo" data-izq="${i}">${esc(q.pr[i][0])}</button>`).join('')}</div><div>${mezclar(q.pr.map((_, i) => i)).map(i => `<button type="button" class="trozo" data-der="${i}">${esc(q.pr[i][1])}</button>`).join('')}</div></div>`;
    return `<form class="tablero escribe"><input id="escrito" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Tu respuesta" placeholder="${q.ingles ? 'Write here' : 'Escribe aquí'}"><button class="boton comprobar" type="submit">Comprobar</button></form>`;
  };
  // Arrastrar con ratón, dedo o lápiz. Si no se llega a mover, cuenta como un toque.
  const arrastrar = (raiz, { tocar, soltar }) => {
    raiz.addEventListener('pointerdown', e => {
      const p = e.target.closest('.trozo'); if (!p || p.disabled || e.button) return;
      const x0 = e.clientX, y0 = e.clientY; let mueve = false;
      const ir = v => {
        if (v.pointerId !== e.pointerId) return; const dx = v.clientX - x0, dy = v.clientY - y0;
        if (!mueve && Math.hypot(dx, dy) < 7) return;
        if (!mueve) { mueve = true; p.classList.add('en-mano'); }
        v.preventDefault(); const z = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z')) || 1; p.style.transform = `translate(${dx / z}px,${dy / z}px) rotate(2deg)`;
      };
      const fin = v => {
        if (v.pointerId !== e.pointerId) return;
        removeEventListener('pointermove', ir); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin);
        if (!mueve) return; p.style.transform = ''; p.classList.remove('en-mano'); p.dataset.movida = 1; setTimeout(() => delete p.dataset.movida, 60);
        if (v.type === 'pointerup') { p.style.visibility = 'hidden'; const d = document.elementFromPoint(v.clientX, v.clientY); p.style.visibility = ''; if (raiz.contains(d)) soltar(p, d); }
      };
      addEventListener('pointermove', ir, { passive: false }); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
    });
    raiz.addEventListener('click', e => { const p = e.target.closest('.trozo'); if (p && p.dataset.movida) return; tocar(p, e.target); });
  };
  // fin(ok, mal): mal es lo que se ha fallado, para marcarlo.
  const montar = (raiz, q, fin) => {
    if (q.t === 'cuenta') return CUENTAS.montar(raiz, q, fin);
    const todo = s => [...raiz.querySelectorAll(s)], boton = raiz.querySelector('.comprobar'), monton = raiz.querySelector('.monton');
    const cerrar = ok => { todo('button,input').forEach(b => b.disabled = true); raiz.classList.add('hecho', ok ? 'bien' : 'mal'); fin(ok); };
    if (q.t === 'orden') {
      const sitios = todo('.sitio'), listo = () => boton.disabled = sitios.some(s => !s.firstChild);
      const poner = (p, s) => { const de = p.parentNode, hay = s.firstChild; if (hay === p) return; if (hay) (de.classList.contains('sitio') ? de : monton).append(hay); s.append(p); listo(); };
      arrastrar(raiz, {
        tocar: p => { if (!p) return; if (p.parentNode === monton) { const s = sitios.find(s => !s.firstChild); if (s) poner(p, s); } else { monton.append(p); listo(); } },
        soltar: (p, d) => { const s = d.closest('.sitio'); if (s) poner(p, s); else if (d.closest('.monton') || d === raiz) { monton.append(p); listo(); } }
      });
      boton.onclick = () => { let ok = true; sitios.forEach((s, i) => { const b = q.pz[+s.firstChild.dataset.pz] === q.pz[i]; s.classList.add(b ? 'si' : 'no'); ok &&= b; }); cerrar(ok); };
    } else if (q.t === 'clases') {
      let mano = null; const elegir = p => { mano?.classList.remove('elegida'); mano = p; p?.classList.add('elegida'); raiz.classList.toggle('eligiendo', !!p); };
      const meter = (p, c) => { c.querySelector('div').append(p); elegir(null); boton.disabled = !!monton.children.length; };
      arrastrar(raiz, {
        tocar: (p, d) => { const c = d.closest('.saco'); if (mano && c && mano !== p) return meter(mano, c); elegir(p === mano ? null : p); },
        soltar: (p, d) => { const c = d.closest('.saco'); if (c) meter(p, c); else if (d.closest('.monton')) { monton.append(p); boton.disabled = true; elegir(null); } }
      });
      boton.onclick = () => { let ok = true; todo('.saco').forEach(c => c.querySelectorAll('.trozo').forEach(p => { const b = p.dataset.pz === c.dataset.caja; p.classList.add(b ? 'si' : 'no'); if (!b) { ok = false; p.insertAdjacentHTML('beforeend', `<small>${esc(q.cl[+p.dataset.pz][0])}</small>`); } })); cerrar(ok); };
    } else if (q.t === 'pares') {
      let mano = null, hechas = 0, malas = 0; const lado = p => p.dataset.izq !== undefined ? 'izq' : 'der';
      const unir = (a, b) => {
        if (a.dataset[lado(a)] === b.dataset[lado(b)]) { hechas++; [a, b].forEach(x => { x.disabled = true; x.classList.remove('elegida'); x.classList.add('si', 'par' + hechas % 6); }); if (hechas === q.pr.length) cerrar(malas < 2); }
        else { malas++; [a, b].forEach(x => { x.classList.remove('elegida'); x.classList.add('tiembla'); setTimeout(() => x.classList.remove('tiembla'), 450); }); }
        mano = null;
      };
      arrastrar(raiz, {
        tocar: p => { if (!p || p.disabled) return; if (mano && lado(mano) !== lado(p)) return unir(mano, p); mano?.classList.remove('elegida'); mano = mano === p ? null : p; mano?.classList.add('elegida'); },
        soltar: (p, d) => { const o = d.closest('.trozo'); if (o && !o.disabled && lado(o) !== lado(p)) { mano?.classList.remove('elegida'); unir(p, o); } }
      });
    } else raiz.addEventListener('submit', e => { e.preventDefault(); const v = raiz.querySelector('input').value; if (!v.trim()) return; cerrar(q.r.some(r => llano(r, q.tildes) === llano(v, q.tildes))); });
  };
  const solucion = q => q.t === 'cuenta' ? CUENTAS.solucion(q) : q.t === 'orden' ? q.pz.join(q.junto ? ' ' : q.flecha ? ' → ' : ' ') : q.t === 'clases' ? q.cl.map(([n, l]) => `${n}: ${l.join(', ')}`).join('. ') : q.t === 'pares' ? q.pr.map(p => p.join(': ')).join('. ') : q.r[0];
  // Cierra la pregunta sin contestar, para ver la solución (modo de estudio).
  const rendirse = raiz => { raiz.querySelectorAll('button,input').forEach(b => b.disabled = true); raiz.classList.add('hecho', 'mal'); };
  return { pintar, montar, solucion, llano, mezclar, arrastrar, rendirse };
})();
