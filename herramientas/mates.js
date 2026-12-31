// Preguntas de Matemáticas hechas a partir de plantillas: el enunciado es fijo y cambian los números.
// Los números están elegidos a mano y las respuestas las calcula este archivo. Lo usa montar.js.
const F = n => { const s = String(Math.round(Math.abs(n) * 1e6) / 1e6).split('.'); return (n < 0 ? '−' : '') + s[0].replace(/\B(?=(\d{3})+$)/g, '.') + (s[1] ? ',' + s[1] : ''); };
const M = {}, meter = (k, ...qs) => (M[k] ||= []).push(...qs);
// Correcta y las tres primeras opciones distintas de ella y entre sí.
const o = (bien, ...mal) => { const r = [...new Set([bien, ...mal].map(x => typeof x === 'number' ? F(x) : x))]; if (r.length < 4) throw Error('Faltan opciones: ' + r); return r.slice(0, 4); };
const u = (sufijo, bien, ...mal) => o(...[bien, ...mal].map(x => F(x) + sufijo));
const de = (k, casos, f) => meter(k, ...casos.map(c => f(...c)));
const mcd = (a, b) => b ? mcd(b, a % b) : a, mcm = (a, b) => a * b / mcd(a, b);
const fr = (a, b) => { const m = mcd(a, b); return b / m === 1 ? F(a / m) : a / m + '/' + b / m; };
const paren = n => n < 0 ? `(${F(n)})` : F(n);
const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)]).join('').replace('undefined', '⁻');

// ---------- 6 a 8 años ----------
let k = 'primaria/0';
de(k, [[5, 4], [8, 5], [7, 7], [12, 6]], (a, b) => [`¿Cuánto es ${a} + ${b}?`, o(a + b, a + b - 1, a + b + 1, a + b + 2), `Empieza en ${a} y cuenta ${b} más: ${a + b}.`]);
de(k, [[8, 3], [10, 6], [15, 5], [18, 9]], (a, b) => [`¿Cuánto es ${a} − ${b}?`, o(a - b, a - b + 1, a - b - 1, a - b + 2), `Empieza en ${a} y cuenta ${b} hacia atrás: ${a - b}.`]);
de(k, [[20, 30], [40, 20], [50, 50]], (a, b) => [`¿Cuánto es ${a} + ${b}?`, o(a + b, a + b - 10, a + b + 10, a + b - 5), `${a / 10} decenas y ${b / 10} decenas son ${(a + b) / 10} decenas.`]);
de(k, [[29], [39], [99]], n => [`¿Qué número va después del ${n}?`, o(n + 1, n - 1, n + 10, n + 2), `Después del ${n} viene el ${n + 1}.`]);
de(k, [[20], [50], [71]], n => [`¿Qué número va antes del ${n}?`, o(n - 1, n + 1, n - 10, n - 2), `Si cuentas hacia atrás desde ${n}, llegas a ${n - 1}.`]);
de(k, [[3], [4], [6]], n => ['¿Cuántas manzanas hay?', o(n, n + 1, n - 1, n + 2), `Hay ${n} manzanas.`, { img: `cont:${n}:manzana` }]);
de(k, [[2, 6], [4, 4], [6, 5], [1, 6]], (a, b) => ['¿Cuántos puntos hay en total?', o(a + b, a + b - 1, a + b + 1, a + b + 2), `${a} ${a === 1 ? 'punto' : 'puntos'} y ${b} puntos: ${a} + ${b} = ${a + b}.`, { img: `domino:${a}:${b}` }]);
de(k, [[1, 5], [3, 2], [4, 1]], (d, n) => ['Cada barra tiene 10 cubos. ¿Cuántos cubos hay?', o(10 * d + n, 10 * n + d, d + n, 10 * d), `${d === 1 ? '1 barra' : d + ' barras'} de 10 y ${n} ${n === 1 ? 'suelto' : 'sueltos'}: ${10 * d + n}.`, { img: `bloques:${d}:${n}` }]);
de(k, [[2], [6], [9], [11]], h => ['¿Qué hora es?', o(`Las ${h}`, `${h === 2 ? 'La' : 'Las'} ${h - 1}`, 'Las 12', `Las ${h} y media`), `La aguja corta señala el ${h} y la larga, el 12.`, { img: `reloj:${h}:0` }]);
de(k, [[3], [8]], h => [`¿Qué reloj marca las ${h} y media?`, 0, 'Cuando son «y media», la aguja larga señala el 6.', { imgs: [`reloj:${h}:30`, `reloj:${h}:0`, `reloj:${(h + 3) % 12 + 1}:30`, `reloj:6:0`] }]);
de(k, [[[2, 2]], [[1, 1, 2]], [[2, 2, 2]]], ms => { const t = ms.reduce((a, b) => a + b); return ['¿Cuánto dinero hay?', u(' €', t, t - 1, t + 1, t + 2), `${ms.join(' + ')} = ${t} euros.`, { img: 'moneda:' + ms.join(':') }]; });
de(k, [[5], [20], [50]], n => [`¿Qué billete es el de ${n} €?`, 0, `Este es el billete de ${n} euros.`, { imgs: [n, ...[5, 10, 20, 50].filter(x => x !== n)].map(x => 'billete:' + x) }]);
de(k, [['triángulo', 3, 'Tiene 3 lados y 3 puntas.'], ['círculo', 0, 'No tiene lados ni puntas.'], ['pentágono', 5, 'Tiene 5 lados.']], (n, f, x) => [`¿Cuál es ${n === 'círculo' ? 'la figura que no tiene puntas' : 'un ' + n}?`, 0, x, { imgs: [f, ...[3, 4, 0, 5, 6].filter(y => y !== f).slice(0, 3)].map(y => 'fig:' + y) }]);
meter(k,
  ['Sigue la serie: 5, 10, 15, 20, ___', o(25, 21, 30, 22), 'Vamos sumando 5.'], ['Sigue la serie: 10, 20, 30, ___', o(40, 31, 35, 50), 'Vamos sumando 10.'], ['Sigue la serie: 1, 3, 5, 7, ___', o(9, 8, 10, 11), 'Son los números impares: vamos sumando 2.'],
  ['Hay 9 pájaros en un árbol y se van 4. ¿Cuántos quedan?', o(5, 4, 6, 13), '9 − 4 = 5.', { img: 'pajaro' }],
  ['Eva tiene 7 globos y Leo tiene 3. ¿Cuántos más tiene Eva?', o(4, 10, 3, 5), '7 − 3 = 4.'],
  ['En el autobús van 8 personas y suben 6. ¿Cuántas hay ahora?', o(14, 2, 13, 15), '8 + 6 = 14.', { img: 'autobus' }],
  ['Compras un helado de 3 € y pagas con 5 €. ¿Cuánto te devuelven?', o('2 €', '3 €', '1 €', '8 €'), '5 − 3 = 2 euros.', { img: 'helado' }],
  ['¿Cuántas orejas tienen 3 gatos?', o(6, 3, 5, 12), 'Cada gato tiene 2: 2 + 2 + 2 = 6.', { img: 'gato' }],
  ['¿Cuántas patas tienen 2 perros?', o(8, 4, 6, 2), 'Cada perro tiene 4: 4 + 4 = 8.', { img: 'perro' }],
  ['¿Cuál es el doble de 4?', o(8, 6, 4, 44), 'El doble es dos veces: 4 + 4 = 8.'], ['¿Cuál es la mitad de 10?', o(5, 2, 20, 8), '5 y 5 son 10.'],
  ['¿Cuántas unidades son 3 decenas?', o(30, 3, 13, 33), 'Una decena son 10 unidades: 10 + 10 + 10 = 30.'],
  ['¿Qué número es «cuarenta y seis»?', o(46, 64, 406, 40), '4 decenas y 6 unidades.'], ['¿Qué número es «setenta y dos»?', o(72, 27, 702, 62), '7 decenas y 2 unidades.'],
  ['Ordenados de menor a mayor, ¿cuál va primero?', o(18, 81, 28, 80), '18 es el más pequeño: solo tiene 1 decena.'],
  ['¿Con qué medirías la longitud de una mesa?', ['Con un metro', 'Con un reloj', 'Con una báscula', 'Con un vaso'], 'El metro mide longitudes.', { img: 'mesa' }],
  ['¿Cuántas ruedas tienen en total 2 bicis?', o(4, 2, 3, 6), 'Cada bici tiene 2: 2 + 2 = 4.', { img: 'bici' }],
  ['¿Qué pesa menos?', 0, 'Una abeja pesa muchísimo menos que los demás.', { imgs: ['abeja', 'vaca', 'caballo', 'leon'] }]);

// ---------- 8 a 10 años ----------
k = 'primaria/1';
de(k, [[6, 8], [9, 7], [8, 8], [5, 9], [3, 7], [6, 6], [4, 9]], (a, b) => [`¿Cuánto es ${a} × ${b}?`, o(a * b, a * (b - 1), a * (b + 1), a * b + 2), `${a} veces ${b} son ${a * b}.`]);
de(k, [[24, 6], [45, 9], [56, 8], [27, 3], [36, 4]], (a, b) => [`¿Cuánto es ${a} : ${b}?`, o(a / b, a / b + 1, a / b - 1, a / b + 2), `Porque ${b} × ${a / b} = ${a}.`]);
de(k, [[134, 52], [275, 125], [468, 41], [350, 90]], (a, b) => [`¿Cuánto es ${a} + ${b}?`, o(a + b, a + b - 10, a + b + 10, a + b - 100), `${a} + ${b} = ${a + b}.`]);
de(k, [[500, 120], [240, 60], [380, 45], [1000, 1]], (a, b) => [`¿Cuánto es ${F(a)} − ${b}?`, o(a - b, a - b + 10, a - b - 10, a - b + 100), `Compruébalo: ${F(a - b)} + ${b} = ${F(a)}.`]);
de(k, [[1, 2, 'Un medio', 'La mitad: 1 de 2 partes.'], [1, 3, 'Un tercio', '1 de 3 partes iguales.'], [3, 4, 'Tres cuartos', '3 de 4 partes iguales.'], [2, 5, 'Dos quintos', '2 de 5 partes iguales.']], (a, b, t, x) => ['¿Qué parte está pintada de naranja?', o(t, ...['Un cuarto', 'Dos tercios', 'Un quinto', 'Tres quintos'].filter(y => y !== t)), x, { img: `frac:${a}:${b}` }]);
de(k, [[1, 30], [10, 15], [5, 45], [8, 20]], (h, m) => { const t = { 15: `Las ${h} y cuarto`, 30: `La ${h} y media`, 45: `Las ${h + 1} menos cuarto`, 20: `Las ${h} y veinte` }[m]; return ['¿Qué hora es?', o(t, `Las ${h + 2} y media`, `Las ${h + 1} y cinco`, `Las ${h + 2} menos cuarto`), `La aguja larga señala el ${m / 5}: ${m} minutos.`, { img: `reloj:${h}:${m}` }]; });
de(k, [[3807, 3, 'la cifra de los millares', [8, 0, 7]], [6254, 2, 'la cifra de las centenas', [6, 5, 4]], [719, 9, 'la cifra de las unidades', [7, 1, 0]]], (n, b, c, m) => [`En el número ${F(n)}, ¿cuál es ${c}?`, o(b, ...m), 'De derecha a izquierda: unidades, decenas, centenas y millares.']);
de(k, [[3, 'metros', 'centímetros', 100], [4, 'kilos', 'gramos', 1000], [2, 'kilómetros', 'metros', 1000], [5, 'litros', 'centilitros', 100]], (n, a, b, x) => [`¿Cuántos ${b} son ${n} ${a}?`, o(n * x, n * x / 10, n * x * 10, n + x), `Se multiplica por ${F(x)}: ${n} × ${F(x)} = ${F(n * x)}.`]);
de(k, [[6, 4], [5, 2], [9, 3]], (a, b) => [`¿Cuál es el perímetro de un rectángulo de ${a} cm de largo y ${b} cm de ancho?`, u(' cm', 2 * (a + b), a + b, a * b, 2 * a + b), `Suma los 4 lados: ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}.`]);
de(k, [['hexágono', 6], ['octógono', 8], ['triángulo', 3]], (n, l) => [`¿Cuántos lados tiene un ${n}?`, o(l, l + 1, l - 1, l + 2), `Un ${n} tiene ${l} lados y ${l} vértices.`]);
de(k, [['VI', 6], ['XII', 12], ['XIV', 14], ['XX', 20]], (r, n) => [`¿Qué número es ${r} en números romanos?`, o(n, n + 1, n - 2, n + 5), 'I es 1, V es 5 y X es 10. Si una letra menor va delante, se resta.']);
meter(k,
  ['Una caja tiene 6 huevos. ¿Cuántos huevos hay en 7 cajas?', o(42, 13, 36, 48), '6 × 7 = 42.', { img: 'huevo' }], ['Hay 32 alumnos y se hacen equipos de 4. ¿Cuántos equipos salen?', o(8, 7, 9, 28), '32 : 4 = 8.'],
  ['Un libro tiene 120 páginas y ya has leído 75. ¿Cuántas te faltan?', o(45, 55, 35, 195), '120 − 75 = 45.', { img: 'libro' }], ['Compras 3 cuadernos de 2 € y un boli de 1 €. ¿Cuánto pagas?', o('7 €', '6 €', '5 €', '9 €'), '3 × 2 = 6, y 1 más son 7 euros.'],
  ['Repartes 17 canicas entre 5 niños, todas las que puedas. ¿Cuántas sobran?', o(2, 3, 5, 1), '17 : 5 = 3 y sobran 2.'], ['El tren sale a las 10:15 y llega a las 11:00. ¿Cuánto dura el viaje?', ['45 minutos', '1 hora', '15 minutos', '85 minutos'], 'De 10:15 a 11:00 van 45 minutos.', { img: 'tren' }],
  ['¿Cuál de estos números es par?', o(38, 27, 41, 53), 'Los pares acaban en 0, 2, 4, 6 u 8.'], ['¿Cuál de estos números es impar?', o(65, 80, 44, 12), 'Los impares acaban en 1, 3, 5, 7 o 9.'],
  ['¿Cuál es el doble de 35?', o(70, 60, 75, 37), '35 + 35 = 70.'], ['¿Cuál es el triple de 12?', o(36, 24, 15, 48), '3 × 12 = 36.'],
  ['Redondea 47 a la decena más cercana.', o(50, 40, 45, 48), '47 está más cerca de 50 que de 40.'], ['¿Cuántos días tienen dos semanas?', o(14, 10, 12, 15), '7 × 2 = 14.'],
  ['¿Cuántos céntimos son 2 euros?', o(200, 20, 2, 2000), '1 euro son 100 céntimos.', { img: 'moneda:2' }], ['¿Cuántas horas tiene un día completo?', o(24, 12, 20, 60), 'La aguja corta del reloj da dos vueltas.', { img: 'reloj:12:0' }],
  ['¿Qué cuerpo geométrico tiene forma de lata?', ['Cilindro', 'Cono', 'Esfera', 'Cubo'], 'Tiene dos bases redondas y una superficie curva.'], ['¿Qué cuerpo geométrico tiene forma de dado?', ['Cubo', 'Pirámide', 'Cilindro', 'Esfera'], 'Tiene 6 caras cuadradas.'],
  ['¿Qué tipo de ángulo es más pequeño que un ángulo recto?', ['Agudo', 'Obtuso', 'Llano', 'Completo'], 'El agudo mide menos de 90°.', { img: 'ang:45' }], ['Lanzas una moneda. ¿Qué puede salir?', ['Cara o cruz', 'Solo cara', 'Un 6', 'Un color'], 'Los dos resultados son igual de probables.', { img: 'moneda:1' }],
  ['En una bolsa hay 9 bolas rojas y 1 azul. Sin mirar, ¿qué es más probable sacar?', ['Una roja', 'Una azul', 'Una verde', 'Da igual'], 'Hay muchas más rojas que azules.']);

// ---------- 10 a 12 años ----------
k = 'primaria/2';
de(k, [[125, 8], [36, 25], [48, 11], [15, 12], [240, 5]], (a, b) => [`¿Cuánto es ${a} × ${b}?`, o(a * b, a * b - 10, a * b + 20, a * (b + 1)), `${a} × ${b} = ${F(a * b)}.`]);
de(k, [[144, 12], [500, 25], [630, 7], [1000, 8]], (a, b) => [`¿Cuánto es ${F(a)} : ${b}?`, o(a / b, a / b + 5, a / b - 2, a / b * 2), `Porque ${b} × ${F(a / b)} = ${F(a)}.`]);
de(k, [[2.5, 1.7], [0.8, 0.45], [3.25, 4.5]], (a, b) => [`¿Cuánto es ${F(a)} + ${F(b)}?`, o(a + b, a + b + .1, a + b - .2, a + b + 1), 'Se suman unidades con unidades, décimas con décimas y centésimas con centésimas.']);
de(k, [[6, 2.4], [5.5, 3.8], [10, 0.25]], (a, b) => [`¿Cuánto es ${F(a)} − ${F(b)}?`, o(a - b, a - b + .1, a - b + 1, a - b - .5), `Compruébalo: ${F(a - b)} + ${F(b)} = ${F(a)}.`]);
de(k, [[10, 90], [25, 80], [20, 45], [75, 40], [5, 200]], (p, n) => [`¿Cuánto es el ${p} % de ${n}?`, o(p * n / 100, p * n / 100 + 5, p * n / 200, p, n / 2 + 1), `${n} × ${p} : 100 = ${F(p * n / 100)}.`]);
de(k, [[1, 5, 3, 5], [2, 7, 3, 7], [1, 3, 1, 6], [1, 2, 3, 8]], (a, b, c, d) => [`¿Cuánto es ${a}/${b} + ${c}/${d}?`, o(fr(a * d + c * b, b * d), `${a + c}/${b + d}`, fr(a * d + c * b + d, b * d), `${a * c}/${b * d}`), b === d ? 'Con el mismo denominador se suman los numeradores.' : `Primero se pasa a denominador ${mcm(b, d)}.`]);
de(k, [[3, 4, 20], [2, 5, 35], [5, 6, 30], [3, 10, 50]], (a, b, n) => [`¿Cuánto es ${a}/${b} de ${n}?`, o(a * n / b, n / b, a * n / b + a, n - n / b + 1), `${n} : ${b} = ${n / b}, y ${n / b} × ${a} = ${a * n / b}.`]);
de(k, [[1, 3], [3, 8], [4, 6], [7, 10]], (a, b) => ['¿Qué fracción está pintada de naranja?', o(`${a}/${b}`, `${b - a}/${b}`, `${a}/${b + 1}`, `${b}/${a}`, `${a + 1}/${b}`), `Hay ${b} partes iguales y ${a} ${a === 1 ? 'pintada' : 'pintadas'}.`, { img: `frac:${a}:${b}` }]);
de(k, [[6, 9], [5, 12], [8, 10]], (a, b) => [`¿Cuál es el área de un rectángulo de ${b} cm por ${a} cm?`, u(' cm²', a * b, a + b, 2 * (a + b), a * b + b), `Base por altura: ${b} × ${a} = ${a * b}.`]);
de(k, [[8, 5], [12, 4]], (a, b) => [`¿Cuál es el área de un triángulo de base ${a} cm y altura ${b} cm?`, u(' cm²', a * b / 2, a * b, a + b, a * b / 2 + 4), `Base por altura entre 2: ${a} × ${b} : 2 = ${a * b / 2}.`]);
de(k, [[40, 'Agudo', 'menos de 90°'], [130, 'Obtuso', 'más de 90° y menos de 180°'], [180, 'Llano', 'justo 180°']], (g, n, x) => ['¿Qué tipo de ángulo es este?', o(n, ...['Agudo', 'Recto', 'Obtuso', 'Llano'].filter(y => y !== n)), `Mide ${x}.`, { img: 'ang:' + g }]);
de(k, [[[3, 5, 10]], [[8, 9, 10, 13]], [[2, 4, 4, 6]]], l => { const s = l.reduce((a, b) => a + b); return [`¿Cuál es la media de ${l.slice(0, -1).join(', ')} y ${l.at(-1)}?`, o(s / l.length, s, s / l.length + 1, s / l.length - 1), `Suman ${s}, y ${s} : ${l.length} = ${s / l.length}.`]; });
de(k, [[3.5, 'kilómetros', 'metros', 1000], [0.75, 'kilos', 'gramos', 1000], [1.2, 'metros', 'centímetros', 100], [3, 'horas', 'minutos', 60]], (n, a, b, x) => [`¿Cuántos ${b} son ${F(n)} ${a}?`, o(n * x, n * x / 10, n * x * 10, n * x + x), `Se multiplica por ${F(x)}: ${F(n)} × ${F(x)} = ${F(n * x)}.`]);
de(k, [[7, [35, 34, 45, 52]], [4, [28, 30, 26, 42]], [9, [63, 64, 39, 49]]], (n, l) => [`¿Cuál de estos números es múltiplo de ${n}?`, o(...l), `${n} × ${l[0] / n} = ${l[0]}.`]);
de(k, [[4, 10], [6, 8]], (a, b) => [`¿Cuál es el mínimo común múltiplo de ${a} y ${b}?`, o(mcm(a, b), a * b, mcd(a, b), mcm(a, b) * 3), `Es el primer número que está en la tabla del ${a} y en la del ${b}.`]);
meter(k,
  ['Un pantalón de 40 € tiene un 20 % de descuento. ¿Cuánto pagas?', o('32 €', '20 €', '38 €', '8 €'), 'El 20 % de 40 es 8, y 40 − 8 = 32.'], ['Para 4 personas hacen falta 200 g de arroz. ¿Cuántos gramos hacen falta para 6?', o(300, 250, 400, 206), 'Para una persona son 50 g: 50 × 6 = 300.'],
  ['Un coche va a 90 km/h. ¿Cuántos kilómetros recorre en 2 horas?', o(180, 45, 92, 270), '90 × 2 = 180.', { img: 'coche' }], ['Al lanzar un dado, ¿qué probabilidad hay de sacar un 4?', ['1 de 6', '4 de 6', '1 de 4', '1 de 2'], 'Hay 6 caras y solo una es el 4.'],
  ['¿Cuánto es 10 − 2 × 3?', o(4, 24, 6, 5), 'Primero la multiplicación: 2 × 3 = 6, y 10 − 6 = 4.'], ['¿Cuánto es 4²?', o(16, 8, 6, 42), '4 × 4 = 16.'],
  ['¿Cuál de estos números es primo?', o(13, 9, 15, 21), 'Solo se puede dividir entre 1 y entre 13.'], ['¿Cuál es el diámetro de un círculo de 6 cm de radio?', o('12 cm', '3 cm', '6 cm', '36 cm'), 'El diámetro es el doble del radio.', { img: 'fig:0' }],
  ['¿Qué número es mayor?', o(0.7, 0.65, 0.07, 0.507), '0,7 son 7 décimas; los demás tienen menos.'], ['¿Cómo se escribe «dos millones quinientos mil»?', o(2500000, 250000, 2005000, 25000000), '2 millones y medio.'],
  ['En un termómetro, ¿qué temperatura es más baja?', ['−6 °C', '−2 °C', '0 °C', '4 °C'], 'Cuanto más lejos por debajo de cero, más frío.'], ['¿Cuántos ejes de simetría tiene un cuadrado?', o(4, 2, 1, 8), 'Dos por el centro de los lados y dos por las diagonales.', { img: 'fig:4' }]);

// ---------- 1º de ESO: ocho más por nivel ----------
k = 'eso/0';
de(k, [[8, -12], [-5, -7]], (a, b) => [`¿Cuánto es ${F(a)} + ${paren(b)}?`, o(a + b, -(a + b), a - b, a + b - 2), `El resultado es ${F(a + b)}: ${a * b < 0 ? 'signos distintos se restan y queda el signo del mayor' : 'mismo signo, se suman y se conserva'}.`]);
de(k, [[24, 36], [15, 20]], (a, b) => [`¿Cuál es el máximo común divisor de ${a} y ${b}?`, o(mcd(a, b), mcm(a, b), mcd(a, b) / (a === 24 ? 2 : 5), a - 1), `Es el mayor número que divide a los dos: ${mcd(a, b)}.`]);
meter(k, ['¿Cuánto es 20 − (3 + 5) × 2?', o(4, 24, 9, 30), 'Primero el paréntesis: 8. Luego 8 × 2 = 16, y 20 − 16 = 4.'], ['¿Cuánto es 10³?', o(1000, 30, 100, 10000), '10 × 10 × 10 = 1.000.'],
  ['¿Cuánto es (−15) : 3?', o(-5, 5, -12, -18), 'Signos distintos: el resultado es negativo.'], ['¿Cuál es la raíz cuadrada de 121?', o(11, 12, 60.5, 21), '11 × 11 = 121.']);
k = 'eso/1';
de(k, [[3, 5, 40], [7, 10, 60]], (a, b, n) => [`¿Cuánto es ${a}/${b} de ${n}?`, o(a * n / b, n / b, a * n / b + 4, n - a), `${n} : ${b} = ${n / b}, y ${n / b} × ${a} = ${a * n / b}.`]);
de(k, [[30, 70], [15, 60]], (p, n) => [`¿Cuánto es el ${p} % de ${n}?`, o(p * n / 100, p * n / 100 + 3, p * n / 50, p, n / 2), `${n} × ${p} : 100 = ${F(p * n / 100)}.`]);
meter(k, ['¿Cuánto es 3/4 − 1/2?', o('1/4', '2/2', '2/4', '3/8'), '1/2 es 2/4, y 3/4 − 2/4 = 1/4.'], ['¿Cuánto es 2/3 × 3/5?', o('2/5', '5/8', '10/9', '3/5'), 'Se multiplica en línea: 6/15, que simplificado es 2/5.'],
  ['¿Qué porcentaje es 1/4?', o('25 %', '40 %', '14 %', '4 %'), '1 : 4 = 0,25, que es el 25 %.'], ['Si 6 kg de naranjas cuestan 9 €, ¿cuánto cuestan 10 kg?', o('15 €', '13 €', '12 €', '18 €'), 'Cada kilo cuesta 1,50 €.']);
k = 'eso/2';
de(k, [[5, 9, 32, 7], [3, 4, 25, 7]], (a, b, c) => { const x = a === 5 ? (32 - 7) / 5 : (25 - 4) / 3, t = a === 5 ? 7 : 4; return [`Si ${a}x + ${t} = ${c}, ¿cuánto vale x?`, o(x, x + 1, x - 1, c - t), `Se resta ${t}: ${a}x = ${c - t}. Se divide entre ${a}: x = ${x}.`]; });
meter(k, ['Dos ángulos de un triángulo miden 50° y 60°. ¿Cuánto mide el tercero?', o('70°', '110°', '80°', '90°'), 'Los tres suman 180°: 180 − 110 = 70.', { img: 'fig:3' }], ['¿Cómo se llama un triángulo con un ángulo de 90°?', ['Rectángulo', 'Equilátero', 'Obtusángulo', 'Acutángulo'], 'Los lados que forman el ángulo recto se llaman catetos.', { img: 'ang:90' }],
  ['¿Cuál es la longitud aproximada de una circunferencia de 10 cm de diámetro?', o('31,4 cm', '20 cm', '78,5 cm', '15,7 cm'), 'Longitud = π × diámetro, unos 3,14 × 10.', { img: 'fig:0' }], ['¿Cuál es el volumen de un cubo de 3 cm de arista?', o('27 cm³', '9 cm³', '18 cm³', '54 cm³'), '3 × 3 × 3 = 27.'],
  ['¿Cuál es la moda de 3, 5, 5, 6 y 9?', o(5, 6, 3, 9), 'La moda es el valor que más se repite.'], ['Simplifica: 4a + 3a', ['7a', '12a', '7a²', '1a'], 'Son términos semejantes: se suman los números.']);

// ---------- 2º de ESO: 28 por nivel ----------
k = 'eso2/0'; // Enteros, fracciones y potencias
de(k, [[-8, 3], [-6, -9]], (a, b) => [`¿Cuánto es ${F(a)} ${b < 0 ? '−' : '+'} ${b < 0 ? paren(b) : b}?`, b < 0 ? o(a - b, a + b, -(a - b), a - b + 9) : o(a + b, a - b, -(a + b), -a + b), b < 0 ? 'Restar un negativo es sumar: −6 + 9 = 3.' : 'Signos distintos: se restan y queda el signo del mayor.']);
de(k, [[-7, 6], [-9, -4]], (a, b) => [`¿Cuánto es ${paren(a)} × ${paren(b)}?`, o(a * b, -a * b, a + b, a - b), `${a * b < 0 ? 'Signos distintos dan negativo' : 'Dos negativos dan positivo'}.`]);
de(k, [['3²', '3⁴', 2, 4, 3, 1], ['5³', '5²', 3, 2, 5, 1]], (a, b, m, n, c) => [`Escribe como una sola potencia: ${a} × ${b}`, [`${c}${sup(m + n)}`, `${c}${sup(m * n === m + n ? m * n + 1 : m * n)}`, `${c * c}${sup(m + n)}`, `${c}${sup(Math.abs(m - n))}`], `Misma base: se suman los exponentes, ${m} + ${n} = ${m + n}.`]);
meter(k,
  ['Escribe como una sola potencia: 7⁶ : 7²', ['7⁴', '7³', '7⁸', '1⁴'], 'Al dividir potencias de la misma base se restan los exponentes.'],
  ['Escribe como una sola potencia: (2³)⁴', ['2¹²', '2⁷', '8⁷', '6⁴'], 'Potencia de una potencia: se multiplican los exponentes.'],
  ['¿Cuánto vale 2⁻³?', ['1/8', '−8', '−6', '1/6'], 'Un exponente negativo es el inverso: 1/2³ = 1/8.'], ['¿Cuánto es (−2)³?', o(-8, 8, -6, 6), '(−2) × (−2) × (−2) = −8: exponente impar, resultado negativo.'],
  ['¿Cuánto es (−3)²?', o(9, -9, -6, 6), '(−3) × (−3) = 9: exponente par, resultado positivo.'], ['¿Cuál es la raíz cuadrada de 196?', o(14, 13, 16, 98), '14 × 14 = 196.'],
  ['¿Entre qué dos números enteros está la raíz cuadrada de 50?', ['7 y 8', '6 y 7', '8 y 9', '24 y 26'], '7² = 49 y 8² = 64.'], ['¿Cómo se escribe 47.000 en notación científica?', ['4,7 × 10⁴', '47 × 10²', '4,7 × 10³', '0,47 × 10⁶'], 'La coma se mueve 4 lugares.'],
  ['¿Cómo se escribe 0,003 en notación científica?', ['3 × 10⁻³', '3 × 10³', '3 × 10⁻²', '0,3 × 10⁻³'], 'La coma se mueve 3 lugares a la derecha: exponente negativo.'], ['¿Qué número es 6,2 × 10³?', o(6200, 620, 62000, 0.0062), 'La coma se mueve 3 lugares a la derecha.'],
  ['¿Cuánto es 2/3 + 3/4?', ['17/12', '5/7', '5/12', '6/12'], 'Con denominador 12: 8/12 + 9/12 = 17/12.'], ['¿Cuánto es 5/6 − 1/4?', ['7/12', '4/2', '1/3', '5/24'], 'Con denominador 12: 10/12 − 3/12 = 7/12.'],
  ['¿Cuánto es 3/5 : 2/7?', ['21/10', '6/35', '10/21', '5/12'], 'Se multiplica en cruz: 3 × 7 y 5 × 2.'], ['¿Cuánto es (2/3)²?', ['4/9', '4/6', '4/3', '2/9'], 'Se elevan el numerador y el denominador.'],
  ['¿Cuál es la fracción irreducible de 45/60?', ['3/4', '9/12', '4/5', '15/20'], 'Se divide todo entre 15.'], ['¿Cuánto es 1 − 2/5 − 1/3?', ['4/15', '2/8', '11/15', '1/5'], '15/15 − 6/15 − 5/15 = 4/15.'],
  ['¿Qué tipo de decimal es 1/3?', ['Periódico puro', 'Exacto', 'Periódico mixto', 'Entero'], '1 : 3 = 0,333…'], ['¿Qué fracción es 0,35?', ['7/20', '35/10', '3/5', '1/35'], '35/100 simplificado entre 5 es 7/20.'],
  ['¿Cuál es la descomposición de 84 en factores primos?', ['2² × 3 × 7', '2 × 3 × 14', '4 × 21', '2 × 3² × 7'], '4 × 3 × 7 = 84, y 4 = 2².'], ['Dos autobuses coinciden a las 8:00. Uno pasa cada 12 minutos y el otro cada 18. ¿Cuándo vuelven a coincidir?', ['A las 8:36', 'A las 8:30', 'A las 8:18', 'A las 8:54'], 'El mínimo común múltiplo de 12 y 18 es 36.', { img: 'autobus' }],
  ['Con 48 rosas y 36 lirios se hacen ramos iguales sin que sobre nada. ¿Cuántos ramos como máximo?', o(12, 6, 4, 144), 'El máximo común divisor de 48 y 36 es 12.', { img: 'flor' }], ['¿Cuánto es −2 × (5 − 8) + 1?', o(7, -5, -17, -7), '5 − 8 = −3; −2 × −3 = 6; 6 + 1 = 7.'],
  ['¿Cuál es el valor absoluto de −15?', o(15, -15, 0, 1.5), 'Es la distancia al cero, siempre positiva o cero.'], ['Un depósito gasta 1/4 por la mañana y 2/5 por la tarde. ¿Qué fracción queda?', ['7/20', '13/20', '3/9', '6/9'], '1/4 + 2/5 = 13/20, y quedan 7/20.'],
  ['¿Cuál es el resultado de 5 + 3²?', o(14, 64, 11, 16), 'Primero la potencia: 3² = 9, y 5 + 9 = 14.'], ['¿Cuánto es 0,4 × 0,05?', o(0.02, 0.2, 0.002, 2), '4 × 5 = 20, con tres decimales: 0,020.']);
k = 'eso2/1'; // Álgebra y proporcionalidad
de(k, [[4, 3, 2, 11], [7, -5, 3, 15], [5, 2, 1, 18]], (a, b, c, d) => { const x = (d - b) / (a - c); return [`Resuelve: ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${c === 1 ? '' : c}x + ${d}`, o(...[x, x + 1, -x, x - 2].map(y => `x = ${F(y)}`)), `Se juntan las x: ${a - c}x = ${d - b}. Entonces x = ${F(x)}.`]; });
de(k, [[20, 60], [35, 80]], (p, n) => [`Un artículo de ${n} € se rebaja un ${p} %. ¿Cuánto cuesta ahora?`, u(' €', n * (1 - p / 100), n * p / 100, n - p, n * (1 + p / 100)), `Se paga el ${100 - p} %: ${n} × ${F(1 - p / 100)} = ${F(n * (1 - p / 100))}.`]);
meter(k,
  ['¿Cuál es el grado del monomio 5x³?', o(3, 5, 15, 8), 'El grado es el exponente de la letra.'], ['¿Cuál es el coeficiente del monomio −4x²?', o(-4, 2, 4, -8), 'Es el número que multiplica a la letra.'],
  ['¿Cuánto es 3x² + 5x²?', ['8x²', '8x⁴', '15x²', '15x⁴'], 'Monomios semejantes: se suman los coeficientes.'], ['¿Cuánto es 2x · 6x²?', ['12x³', '12x²', '8x³', '8x²'], 'Se multiplican los números y se suman los exponentes.'],
  ['Desarrolla: 3(x + 4)', ['3x + 12', '3x + 4', 'x + 12', '3x + 7'], 'El 3 multiplica a los dos términos.'], ['Saca factor común: 6x + 9', ['3(2x + 3)', '6(x + 9)', '3(2x + 9)', '2(3x + 3)'], '3 divide a 6 y a 9.'],
  ['Desarrolla: (x + 3)²', ['x² + 6x + 9', 'x² + 9', 'x² + 3x + 9', '2x + 6'], 'Cuadrado del primero, más el doble del primero por el segundo, más cuadrado del segundo.'], ['Desarrolla: (x + 5)(x − 5)', ['x² − 25', 'x² + 25', 'x² − 10', '2x − 25'], 'Suma por diferencia es diferencia de cuadrados.'],
  ['Desarrolla: (x − 2)²', ['x² − 4x + 4', 'x² − 4', 'x² + 4', 'x² − 2x + 4'], 'El término del medio es el doble de x por 2, con signo menos.'], ['¿Cuánto vale 2x² − x si x = 3?', o(15, 33, 9, 12), '2 × 9 − 3 = 15.'],
  ['¿Cuánto vale x² + 2x si x = −1?', o(-1, 3, 1, -3), '1 − 2 = −1.'], ['¿Cuáles son las soluciones de x² = 49?', ['7 y −7', 'Solo 7', '24,5', 'No tiene'], '7² y (−7)² valen 49.'],
  ['¿Cuáles son las soluciones de x² − 5x + 6 = 0?', ['2 y 3', '−2 y −3', '1 y 6', '5 y 6'], '2 + 3 = 5 y 2 × 3 = 6.'], ['Resuelve el sistema: x + y = 10, x − y = 4', ['x = 7, y = 3', 'x = 6, y = 4', 'x = 3, y = 7', 'x = 8, y = 2'], 'Al sumar las dos: 2x = 14.'],
  ['Resuelve: x/3 = 6', ['x = 18', 'x = 2', 'x = 9', 'x = 3'], 'Se multiplica por 3 en los dos lados.'], ['La suma de tres números seguidos es 33. ¿Cuál es el menor?', o(10, 11, 9, 12), 'x + (x + 1) + (x + 2) = 33, así que x = 10.'],
  ['¿Cómo se escribe «el triple de un número menos 5»?', ['3x − 5', '3(x − 5)', 'x³ − 5', '5 − 3x'], 'Primero el triple, 3x, y luego se resta 5.'], ['6 obreros tardan 10 días. Al mismo ritmo, ¿cuánto tardan 4?', ['15 días', '12 días', '8 días', '20 días'], 'Proporcionalidad inversa: 6 × 10 = 60, y 60 : 4 = 15.'],
  ['8 cuadernos cuestan 12 €. ¿Cuánto cuestan 5?', ['7,50 €', '9 €', '6 €', '8,50 €'], 'Cada uno cuesta 1,50 €.'], ['Se reparten 120 € en partes proporcionales a 1 y 3. ¿Cuánto recibe quien tiene más?', ['90 €', '30 €', '80 €', '60 €'], 'Hay 4 partes de 30 €: 3 × 30 = 90.'],
  ['Un precio pasa de 50 € a 60 €. ¿Qué porcentaje ha subido?', ['20 %', '10 %', '16 %', '120 %'], 'Sube 10 sobre 50: 10/50 = 0,20.'], ['Si x/4 = 9/12, ¿cuánto vale x?', o(3, 4, 27, 6), 'Productos cruzados: 12x = 36.'],
  ['Un mapa tiene escala 1:50.000. ¿Cuánto son en la realidad 4 cm?', ['2 km', '20 km', '200 m', '12,5 km'], '4 × 50.000 = 200.000 cm, que son 2 km.']);
k = 'eso2/2'; // Geometría, funciones y estadística
de(k, [[3, 4, 5], [6, 8, 10], [5, 12, 13]], (a, b, c) => [`Los catetos de un triángulo rectángulo miden ${a} cm y ${b} cm. ¿Cuánto mide la hipotenusa?`, u(' cm', c, a + b, c + 1, c * c), `Pitágoras: ${a * a} + ${b * b} = ${c * c}, y su raíz es ${c}.`]);
meter(k,
  ['La hipotenusa mide 10 cm y un cateto, 6 cm. ¿Cuánto mide el otro cateto?', ['8 cm', '4 cm', '16 cm', '7 cm'], '100 − 36 = 64, y su raíz es 8.'], ['¿En qué triángulos se cumple el teorema de Pitágoras?', ['En los rectángulos', 'En todos', 'En los equiláteros', 'En los obtusángulos'], 'Necesita un ángulo de 90°.', { img: 'ang:90' }],
  ['Un poste de 2 m proyecta una sombra de 3 m. A la misma hora, un árbol proyecta una sombra de 12 m. ¿Cuánto mide el árbol?', ['8 m', '6 m', '18 m', '11 m'], 'Triángulos semejantes: 2/3 = x/12.', { img: 'arbol' }], ['Dos cuadrados tienen razón de semejanza 3. ¿Cuántas veces mayor es el área del grande?', o(9, 3, 6, 27), 'Las áreas van con el cuadrado de la razón: 3² = 9.'],
  ['¿Cuál es el volumen de una caja de 5 × 4 × 3 cm?', ['60 cm³', '12 cm³', '47 cm³', '94 cm³'], 'Largo × ancho × alto.'], ['¿Cuál es el volumen de un cilindro de 2 cm de radio y 5 cm de altura? (π ≈ 3,14)', ['62,8 cm³', '31,4 cm³', '20 cm³', '125,6 cm³'], 'π × r² × h = 3,14 × 4 × 5.'],
  ['¿Cuál es el área total de un cubo de 2 cm de arista?', ['24 cm²', '8 cm²', '12 cm²', '16 cm²'], '6 caras de 4 cm² cada una.'], ['Una pirámide y un prisma tienen la misma base y la misma altura. ¿Qué parte del volumen del prisma ocupa la pirámide?', ['1/3', '1/2', '1/4', '2/3'], 'El volumen de la pirámide es base por altura entre 3.', { img: 'piramides' }],
  ['¿Cuál es el área de un círculo de 10 cm de radio? (π ≈ 3,14)', ['314 cm²', '62,8 cm²', '31,4 cm²', '100 cm²'], 'π × r² = 3,14 × 100.', { img: 'fig:0' }], ['¿Qué cuerpo se obtiene al girar un rectángulo alrededor de un lado?', ['Un cilindro', 'Un cono', 'Una esfera', 'Un prisma'], 'Al girar un triángulo rectángulo se obtiene un cono.'],
  ['¿Qué cuerpo tiene 6 caras cuadradas iguales?', ['Cubo', 'Tetraedro', 'Octaedro', 'Cono'], 'También se llama hexaedro regular.'], ['¿Cuántas aristas tiene un cubo?', o(12, 8, 6, 24), 'Tiene 6 caras, 8 vértices y 12 aristas.'],
  ['En la función y = 2x + 1, ¿cuánto vale y si x = 4?', o(9, 7, 8, 25), '2 × 4 + 1 = 9.'], ['¿Cuál es la pendiente de la recta y = −3x + 2?', o(-3, 2, 3, -1), 'La pendiente es el número que multiplica a x.'],
  ['¿En qué punto corta la recta y = 5x − 4 al eje vertical?', ['(0, −4)', '(−4, 0)', '(0, 5)', '(5, −4)'], 'Cuando x = 0, y = −4.'], ['¿Qué función pasa siempre por el origen (0, 0)?', ['y = 4x', 'y = x + 4', 'y = 4', 'y = 4x − 1'], 'Es una función de proporcionalidad directa: y = mx.'],
  ['Un taxi cobra 3 € fijos y 2 € por kilómetro. ¿Qué función da el precio?', ['y = 2x + 3', 'y = 3x + 2', 'y = 5x', 'y = 2x − 3'], 'Lo que cambia con los kilómetros es 2x.', { img: 'coche' }], ['Si al aumentar x también aumenta y, la función es…', ['creciente', 'decreciente', 'constante', 'periódica'], 'Su gráfica sube de izquierda a derecha.'],
  ['¿Qué rectas son paralelas?', ['y = 2x + 1 e y = 2x − 5', 'y = 2x e y = −2x', 'y = x e y = 3x', 'y = 4 e y = 4x'], 'Tienen la misma pendiente.'], ['¿Cuál es la mediana de 4, 8, 6, 2 y 10?', o(6, 8, 5, 2), 'Ordenados: 2, 4, 6, 8, 10. El del centro es 6.'],
  ['¿Cuál es la mediana de 3, 5, 7 y 9?', o(6, 5, 7, 24), 'Con un número par de datos, es la media de los dos centrales: (5 + 7) : 2.'], ['¿Cuál es el rango de 12, 7, 15 y 9?', o(8, 15, 7, 3), 'Es el mayor menos el menor: 15 − 7.'],
  ['¿Cuál es la media de 5, 5, 6, 8 y 11?', o(7, 5, 6, 35), 'Suman 35, y 35 : 5 = 7.'], ['Al lanzar un dado, ¿cuál es la probabilidad de sacar un número par?', ['1/2', '1/6', '1/3', '2/3'], 'Hay 3 pares entre 6 caras: 3/6 = 1/2.'],
  ['Una bolsa tiene 3 bolas rojas y 7 verdes. ¿Cuál es la probabilidad de sacar una roja?', ['3/10', '3/7', '1/3', '7/10'], 'Hay 3 casos favorables entre 10 posibles.']);
module.exports = M;
if (require.main === module) for (const c in M) console.log(c, M[c].length);
