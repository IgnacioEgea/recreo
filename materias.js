// Cursos y materias: qué materias tiene cada curso, cómo se llaman y de qué banco salen sus preguntas.
// Los bancos nuevos empiezan por «x» y se escriben en preguntas/cursos/. Los antiguos (naturales, lengua…) conservan sus claves, porque el progreso guardado las usa.
const ORD = ['1º', '2º', '3º', '4º', '5º', '6º'];
// curso: [etapa, número grande del botón, nombre completo, subtítulo]. En Infantil el número es la edad.
const CURSOS = { infantil: ['Infantil', '4', 'Infantil, 4 años', '2º de Infantil'], infantil5: ['Infantil', '5', 'Infantil, 5 años', '3º de Infantil'],
  ...Object.fromEntries(ORD.map((o, i) => ['p' + (i + 1), ['Primaria', o, o + ' de Primaria', `${i + 6} y ${i + 7} años`]])),
  eso: ['ESO', '1º', '1º de ESO', '12 y 13 años'], eso2: ['ESO', '2º', '2º de ESO', '13 y 14 años'], eso3: ['ESO', '3º', '3º de ESO', '14 y 15 años'],
  eso4c: ['ESO', '4º', '4º de ESO, ciencias', 'Ciencias'], eso4l: ['ESO', '4º', '4º de ESO, letras', 'Letras'],
  bach1c: ['Bachillerato', '1º', '1º de Bachillerato, ciencias', 'Ciencias'], bach1l: ['Bachillerato', '1º', '1º de Bachillerato, letras', 'Letras'],
  bach2c: ['Bachillerato', '2º', '2º de Bachillerato, ciencias', 'Ciencias'], bach2l: ['Bachillerato', '2º', '2º de Bachillerato, letras', 'Letras'],
  enb1: ['Inglés', 'B1', 'Inglés B1', 'Intermedio'], enb2: ['Inglés', 'B2', 'Inglés B2', 'Intermedio alto'], enc1: ['Inglés', 'C1', 'Inglés C1', 'Avanzado'], enc2: ['Inglés', 'C2', 'Inglés C2', 'Dominio'], enpro: ['Inglés', 'PRO', 'Inglés profesional', 'Para trabajar'] };
const ETAPAS = { Infantil: 'Se juega sin leer, tocando dibujos', Primaria: 'De 6 a 12 años', ESO: 'De 12 a 16 años. En 4º se separan ciencias y letras', Bachillerato: 'De 16 a 18 años, de ciencias o de letras', Inglés: 'Un camino aparte, del nivel B1 al C2 y al inglés del trabajo' };
const NOMBRE_MATERIA = { naturales: 'Naturales', biologia: 'Biología', geologia: 'Geología', fisica: 'Física', quimica: 'Química', mates: 'Matemáticas', matesl: 'Matemáticas aplicadas', lengua: 'Lengua', literatura: 'Literatura', geografia: 'Geografía', historia: 'Historia', arte: 'Historia del Arte', filosofia: 'Filosofía', latin: 'Latín', griego: 'Griego', economia: 'Economía', ingles: 'Inglés',
  vocabulario: 'Vocabulary', gramatica: 'Grammar', expresiones: 'Idioms', escucha: 'Listening', lectura: 'Reading', empresa: 'Business', correos: 'Emails', entrevista: 'Job interviews', viajes: 'Tourism', tecnologia: 'Technology', salud: 'Healthcare' };
const ALIAS = { 'eso/geologia': 'Geología y Astronomía', 'eso4l/mates': 'Matemáticas A', 'eso4c/mates': 'Matemáticas B', 'bach1l/historia': 'Historia Contemporánea', 'bach2c/historia': 'Historia de España', 'bach2l/historia': 'Historia de España', 'bach2c/filosofia': 'Historia de la Filosofía', 'bach2l/filosofia': 'Historia de la Filosofía', 'bach2l/economia': 'Empresa' };
const PLAN = (() => {
  const l = s => s.split(' '), en = l('vocabulario gramatica expresiones escucha lectura'), prim = l('naturales lengua mates ingles geografia historia');
  return { ...Object.fromEntries(ORD.map((_, i) => ['p' + (i + 1), prim])),
    eso: l('biologia geologia lengua mates ingles geografia historia'), eso2: l('fisica quimica lengua mates ingles geografia historia'),
    eso3: l('biologia geologia fisica quimica lengua mates ingles geografia historia'),
    eso4c: l('biologia geologia fisica quimica mates lengua historia ingles'), eso4l: l('latin economia matesl lengua historia filosofia ingles'),
    bach1c: l('mates fisica quimica biologia geologia lengua filosofia ingles'), bach1l: l('historia latin griego economia matesl literatura lengua filosofia ingles'),
    bach2c: l('mates fisica quimica biologia geologia lengua historia filosofia ingles'), bach2l: l('geografia arte latin griego economia matesl lengua historia filosofia ingles'),
    enb1: en, enb2: en, enc1: en, enc2: en, enpro: l('empresa correos entrevista viajes tecnologia salud') };
})();
// Ciencias y letras comparten banco: lo que tienen en común se escribe una sola vez.
const bancoDe = e => 'x' + e.replace(/^(eso4|bach\d)[cl]$/, '$1');
// Materias que se separaron después: toman sus preguntas de la materia antigua. [materia antigua, [nivel, desde, hasta]…]
const SEPARADAS = { 'eso/biologia': ['naturales', [2, 0, 99]], 'eso/geologia': ['naturales', [0, 0, 99], [1, 0, 99]], 'eso2/fisica': ['naturales', [1, 0, 99], [2, 0, 23]], 'eso2/quimica': ['naturales', [0, 0, 99], [2, 24, 99]] };
// Estrellas que ya tenía quien jugó antes de separarlas: clave nueva ← clave antigua.
const HEREDA = { 'geologia-0': 'naturales-0', 'geologia-1': 'naturales-1', 'biologia-0': 'naturales-2', 's-quimica-0': 's-naturales-0', 's-fisica-0': 's-naturales-1', 's-fisica-1': 's-naturales-2' };
// Cursos que aún se están escribiendo: no se enseñan.
for (const e of ['eso3', 'eso4c', 'eso4l', 'bach1c', 'bach1l', 'bach2c', 'bach2l', 'enb1', 'enb2', 'enc1', 'enc2', 'enpro']) delete CURSOS[e];
