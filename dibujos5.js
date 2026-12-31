// Dibujos con parámetros para 5 años: letras, palabras, grupos hasta 10, cuerpos geométricos, trenes para el orden y flechas.
{
const T = '#14213d', ROJO = '#d6263b', AZUL = '#1f56c9', AMAR = '#ffd034', VERDE = '#38b35a';
const f = c => `<path d="M0 0h320v200H0z" fill="${c}"/>`;
const texto = (t, y, tam, c) => `<text x="160" y="${y}" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="${tam}" fill="${c}" text-anchor="middle">${t}</text>`;
const uno = {
  estrella: '<path d="M0-24l7 15 17 2-12 12 3 17-15-8-15 8 3-17-12-12 17-2z" fill="#ffd034" stroke="#c99500" stroke-width="2"/>',
  pez: '<path d="M10 0l18-15v30z" fill="#d94f27"/><ellipse cx="-5" rx="22" ry="15" fill="#f47b1f"/><circle cx="-15" cy="-4" r="3.500" fill="#14213d"/>',
  flor: [0, 72, 144, 216, 288].map(a => `<circle cy="-13" r="10" fill="#e2558a" transform="rotate(${a})"/>`).join('') + '<circle r="9" fill="#ffd034"/>',
  manzana: '<path d="M0-10q-22-12-24 8 0 22 16 26 8 0 8-2 0 2 8 2 16-4 16-26-2-20-24-8z" fill="#d6263b"/><path d="M0-10q0-10 6-14" stroke="#7a4b32" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M4-17q10-9 17-3-7 9-17 3z" fill="#38b35a"/>'
};
const forma = { 0: '<circle r="24"/>', 3: '<path d="M0-26l27 48h-54z"/>', 4: '<path d="M-22-22h44v44h-44z"/>' }, tinta = { 0: AZUL, 3: ROJO, 4: VERDE };
const CUERPOS = {
  esfera: `<circle cx="160" cy="100" r="74" fill="${ROJO}"/><ellipse cx="134" cy="70" rx="22" ry="14" fill="#fff" opacity=".45" transform="rotate(-35 134 70)"/><path d="M196 164a74 74 0 0038-64q-8 44-38 64z" fill="#a31a2b"/>`,
  cubo: `<path d="M96 72h96v96H96z" fill="${AZUL}"/><path d="M96 72l34-36h96l-34 36z" fill="#7fa6f2"/><path d="M192 72l34-36v96l-34 36z" fill="#153c8f"/>`,
  cilindro: `<path d="M100 48v104a60 22 0 00120 0V48z" fill="${VERDE}"/><path d="M184 50v122a60 22 0 0036-20V48z" fill="#26803f"/><ellipse cx="160" cy="48" rx="60" ry="22" fill="#8fe0a8"/>`,
  cono: `<path d="M160 22l66 134a66 22 0 01-132 0z" fill="#f58a1f"/><path d="M160 22l66 134a66 22 0 01-40 20z" fill="#c9660a"/>`,
  piramide: `<path d="M150 24l-80 128 104 26z" fill="${AMAR}"/><path d="M150 24l24 154 76-46z" fill="#d39a10"/>`
};
Object.assign(FIGURAS, {
  letra: l => ['Una letra', f('#e6d9f5') + texto(l, 162, 180, '#5b2a9d')],
  palabra: p => ['Una palabra escrita', f('#fff4dc') + '<rect x="22" y="44" width="276" height="112" rx="16" fill="#fff" stroke="#14213d" stroke-width="5"/>' + texto(p, 124, p.length > 6 ? 50 : p.length > 5 ? 62 : 76, T)],
  grupo: (n, k) => ['Varios dibujos iguales para contar', f({ pez: '#bfe8f7', estrella: '#1847aa', flor: '#d9f2c0', manzana: '#ffe9c9' }[k]) + Array.from({ length: +n }, (_, i) => { const arriba = n > 5 ? 5 : +n, fila = i < 5 ? 0 : 1, en = fila ? n - 5 : arriba; return `<g transform="translate(${160 + (i % 5 - (en - 1) / 2) * 60} ${n > 5 ? 56 + fila * 88 : 100})">${uno[k]}</g>`; }).join('')],
  cuerpo: k => ['Un cuerpo geométrico', f('#eef2fb') + CUERPOS[k]],
  vagon: n => ['Tren con cinco vagones, uno de ellos rojo', f('#cfe3fb') + '<path d="M0 156h320v44H0z" fill="#c9b08a"/><path d="M0 150h320v7H0z" fill="#6b5a45"/><path d="M8 98h22V76h24v66H8z" fill="#14213d"/><path d="M12 78h8v20h-8z" fill="#14213d"/><path d="M34 82h14v16H34z" fill="#bfe8f7"/><circle cx="20" cy="144" r="8" fill="#5a6782"/><circle cx="42" cy="144" r="8" fill="#5a6782"/>' + [1, 2, 3, 4, 5].map(i => { const x = 6 + i * 52; return `<path d="M${x - 6} 132h8" stroke="${T}" stroke-width="4"/><rect x="${x}" y="96" width="46" height="42" rx="5" fill="${i == n ? ROJO : '#fff'}" stroke="${T}" stroke-width="3"/><circle cx="${x + 12}" cy="144" r="7" fill="${T}"/><circle cx="${x + 34}" cy="144" r="7" fill="${T}"/>`; }).join('')],
  fila: (...c) => ['Fila de figuras con un hueco al final', f('#f1f5fe') + c.map((x, i) => `<g transform="translate(${36 + i * 62} 100)" fill="${tinta[x]}">${forma[x]}</g>`).join('') + `<circle cx="${36 + c.length * 62}" cy="100" r="25" fill="#fff" stroke="${T}" stroke-width="4" stroke-dasharray="9 7"/><text x="${36 + c.length * 62}" y="114" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="38" fill="${T}" text-anchor="middle">?</text>`],
  cinta: n => ['Una cinta', f('#ffe1ea') + `<rect x="24" y="76" width="${n * 27}" height="44" rx="8" fill="#b254c9"/><path d="M${24 + n * 27 - 14} 76l14 22-14 22" fill="#ffe1ea"/>`],
  flecha: d => ['Una flecha', f('#d9f2c0') + `<path d="M60 78h110V40l90 60-90 60v-38H60z" fill="${AZUL}" transform="${{ derecha: '', izquierda: 'rotate(180 160 100)', arriba: 'rotate(-90 160 100) translate(24 15) scale(.85)', abajo: 'rotate(90 160 100) translate(24 15) scale(.85)' }[d]}"/>`]
});
}
