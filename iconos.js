// Un icono y dos colores para cada materia. Se usan en el diseño de mayores y en los mapas mentales.
const ICONO_M = {
  naturales: ['<path d="M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19l8-8"/>', '#1fbf8f', '#0d7a6a'],
  biologia: ['<path d="M7 2c0 7 10 8 10 20M17 2c0 7-10 8-10 20M8 6h8M8 18h8M10 9.500h4M10 14.500h4"/>', '#2bc48a', '#0b6d62'],
  geologia: ['<path d="M2 20L9 7l4 7 3-4 6 10zM7 11l2 1.500 2-1.500"/>', '#e08a4b', '#8a4226'],
  fisica: ['<circle cx="12" cy="12" r="1.600"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>', '#5b8cff', '#2b3fb0'],
  quimica: ['<path d="M9 2.500h6M10 2.500V9l-6 10a2 2 0 001.700 3h12.600A2 2 0 0020 19L14 9V2.500M7 15h10"/><circle cx="11" cy="18.500" r=".6"/>', '#c065f2', '#6a2aa8'],
  mates: ['<path d="M7 3v8M3 7h8M14 7h7M4 15l6 6M10 15l-6 6M14 16h7M14 20h7"/>', '#4f7dff', '#2a2f9e'],
  matesl: ['<path d="M3 3v18h18M7 16l4-5 4 3 6-8"/>', '#3fa9f5', '#1f4fa8'],
  lengua: ['<path d="M4 20l1-5L16.500 3.500a2 2 0 013 0l1 1a2 2 0 010 3L9 19zM14 6l4 4M12 21h9"/>', '#ff6f91', '#a82a5e'],
  literatura: ['<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2zM12 6v15"/>', '#ff8a5c', '#a83a3a'],
  geografia: ['<circle cx="12" cy="12" r="9.500"/><path d="M2.500 12h19M12 2.500q-7 9.500 0 19M12 2.500q7 9.500 0 19"/>', '#22b8cf', '#14618a'],
  historia: ['<path d="M3 21h18M4 9h16L12 3zM6 9v9M10 9v9M14 9v9M18 9v9M4 18h16"/>', '#f2a33a', '#a0521a'],
  arte: ['<path d="M12 2.500a9.500 9.500 0 100 19c2 0 2-1.500 1.500-2.500-.8-1.600.2-3 2-3H18a3.500 3.500 0 003.500-3.500c0-5.500-4.300-10-9.500-10z"/><circle cx="7.500" cy="11" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="8" r="1"/>', '#f45d9c', '#8a2a86'],
  filosofia: ['<path d="M9 18h6M10 21.500h4M12 2.500a6.500 6.500 0 00-4 11.600c.8.700 1 1.500 1 2.400h6c0-.9.2-1.700 1-2.400a6.500 6.500 0 00-4-11.600z"/>', '#9a7bff', '#4b32a8'],
  latin: ['<path d="M7 3Q1 9 5 16q3 4 7 5 4-1 7-5 4-7-2-13M5 8l3 1M4 12l4 .5M6 16l3-1M19 8l-3 1M20 12l-4 .5M18 16l-3-1"/>', '#d9a441', '#7d4a1a'],
  griego: ['<path d="M4 20h5v-2.500A7.500 7.500 0 1115 17.500V20h5"/>', '#4cc3ff', '#1f5fa8'],
  economia: ['<ellipse cx="9" cy="6" rx="6.500" ry="3"/><path d="M2.500 6v5c0 1.700 3 3 6.500 3s6.500-1.300 6.500-3V6M8.500 17c0 1.700 3 3 6.500 3s6.500-1.300 6.500-3v-5c0-1.300-2-2.500-4.500-2.900"/>', '#3ccf91', '#14705a'],
  ingles: ['<path d="M3 4h13v10H9l-4 3.500V14H3zM19 8h2v10h-2v3l-4-3h-4"/>', '#ff7a5c', '#b0304a'],
  vocabulario: ['<path d="M3 18L8 5l5 13M5 13.500h6M15 18v-6a3 3 0 016 0v6M15 15h6"/>', '#4f9dff', '#2b4bb0'],
  gramatica: ['<path d="M4 6h16M4 12h10M4 18h7M17 13l4 4-4 4"/>', '#8f7bff', '#4a35a8'],
  expresiones: ['<path d="M3 4h18v12h-8l-5 4.500V16H3zM8 10h.1M12 10h.1M16 10h.1"/>', '#ff8a5c', '#b03a4a'],
  escucha: ['<path d="M4 15v-3a8 8 0 0116 0v3M4 14h3v6H5a1 1 0 01-1-1zM20 14h-3v6h2a1 1 0 001-1z"/>', '#22c3b5', '#12687f'],
  lectura: ['<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2zM12 6v15"/>', '#f2a33a', '#a84a24'],
  empresa: ['<path d="M3 8h18v12H3zM8 8V4h8v4M3 13h18M12 12v2"/>', '#5b8cff', '#2b3fa0'],
  correos: ['<path d="M3 5h18v14H3zM3 6l9 7 9-7"/>', '#ff6f91', '#a82a6e'],
  entrevista: ['<circle cx="8" cy="8" r="3.500"/><path d="M2 20q1-6 6-6t6 6M16 4.500a3.500 3.500 0 010 7M17 14q4 .8 5 6"/>', '#9a7bff', '#4b32a8'],
  viajes: ['<path d="M2 14l20-9-6 16-4-6zM12 15l10-10"/>', '#3fb6f5', '#1c5aa8'],
  tecnologia: ['<path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>', '#22c3b5', '#15607a'],
  salud: ['<path d="M12 21C4 15 2 11 2 8a5 5 0 0110-1.500A5 5 0 0122 8c0 3-2 7-10 13zM6 11h3l1.500-3 2 5 1.500-2h4"/>', '#ff6b7d', '#a82a4e']
};
const iconoDe = (a, color = 'currentColor') => `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(ICONO_M[a] || ICONO_M.lengua)[0]}</svg>`;
// Cartel de una materia en el diseño de mayores.
const CARTEL = a => { const [d, c1, c2] = ICONO_M[a] || ICONO_M.lengua, id = 'deg-' + a; return `<svg class="cartel" viewBox="0 0 300 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x2="1" y2="1"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="300" height="130" fill="url(#${id})"/><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(168 -34) scale(8)" stroke-width="1.100" opacity=".16">${d}</g><g transform="translate(24 31) scale(2.800)" stroke-width="1.700">${d}</g></g></svg>`; };
