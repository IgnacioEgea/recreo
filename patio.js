// Portada del menú principal: el colegio, el patio y la rayuela. El personaje se coloca en <!--ficha-->.
{
  const nube = (x, y, s, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-24" r="18"/><circle cy="-10" r="25"/><circle cx="26" r="19"/><rect x="-40" y="-2" width="84" height="20" rx="10"/></g>`;
  const cop = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r})"><path d="M-7 0h14v66H-7z" fill="#7a4b32"/><circle cy="-24" r="40" fill="#2f9e4f"/><circle cx="-28" cy="2" r="27" fill="#2f9e4f"/><circle cx="28" cy="2" r="27" fill="#238243"/><circle cx="-12" cy="-34" r="16" fill="#5cc46f"/></g>`;
  const vent = (x, y) => `<path d="M${x} ${y}h38v44h-38z" fill="#fff"/><path d="M${x + 4} ${y + 4}h13v16h-13zM${x + 21} ${y + 4}h13v16h-13zM${x + 4} ${y + 24}h13v16h-13zM${x + 21} ${y + 24}h13v16h-13z" fill="#7fd6f7"/>`;
  // Casillas en perspectiva: cada una es [izquierda, derecha, arriba, abajo] y los lados convergen hacia x = 300.
  const px = (u, y) => 300 + u * (y - 180) / 260, cas = (u1, u2, y1, y2, c) => `<path d="M${px(u1, y1)} ${y1}L${px(u2, y1)} ${y1} ${px(u2, y2)} ${y2} ${px(u1, y2)} ${y2}z" fill="${c}"/>`;
  globalThis.PATIO = `<svg viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="460" fill="#8fd5f3"/><circle cx="508" cy="78" r="42" fill="#ffd034"/><circle cx="508" cy="78" r="60" fill="#ffd034" opacity=".25"/>${nube(96, 84, 1.2)}${nube(396, 52, .9)}
    <path d="M0 230Q120 150 300 206T600 176v110H0z" fill="#8fd07a"/><path d="M0 256Q200 206 600 248v50H0z" fill="#5fb35a"/>
    <path d="M128 142h344v132H128z" fill="#f7bd5b"/><path d="M128 142h344v14H128z" fill="#e39b34"/><path d="M116 144l22-34h324l22 34z" fill="#d6503a"/><path d="M236 104h128v170H236z" fill="#ffd68a"/><path d="M222 108l78-62 78 62z" fill="#f2643d"/><path d="M300 46V16h38l-10 10 10 10h-38" fill="#ffd034" stroke="#7a4b32" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="300" cy="92" r="19" fill="#fff" stroke="#1847aa" stroke-width="5"/><path d="M300 92V80M300 92l8 5" stroke="${T}" stroke-width="4" stroke-linecap="round"/><path d="M248 128h104v28H248z" fill="#1847aa" /><text x="300" y="149" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="21" fill="#fff">RECREO</text>
    <path d="M272 274v-68a28 28 0 0156 0v68z" fill="#7a4b32"/><path d="M300 178v96" stroke="#5a2f1c" stroke-width="4"/>${vent(144, 182)}${vent(188, 182)}${vent(374, 182)}${vent(418, 182)}
    ${cop(64, 208, 1)}${cop(540, 204, 1.08)}
    <path d="M0 270h600v190H0z" fill="#1f56c9"/><path d="M0 270h600v10H0z" fill="#1847aa"/><path d="M-20 452L118 280M620 452L482 280" stroke="#fff" stroke-width="6" opacity=".75"/>
    <g stroke="#fff" stroke-width="5" stroke-linejoin="round">${cas(-72, 72, 286, 300, '#1847aa')}${cas(-144, 0, 300, 318, '#ff8fc0')}${cas(0, 144, 300, 318, '#38b35a')}${cas(-72, 72, 318, 340, '#ffd034')}${cas(-144, 0, 340, 370, '#7fd6f7')}${cas(0, 144, 340, 370, '#f2643d')}${cas(-72, 72, 370, 420, '#1847aa')}</g>
    <ellipse cx="300" cy="402" rx="38" ry="9" fill="${T}" opacity=".45"/><g class="bote"><g transform="translate(250 302) scale(1)"><!--ficha--></g></g></svg>`;
}
