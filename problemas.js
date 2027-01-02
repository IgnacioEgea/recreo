// Problemas paso a paso. Cada uno se crea con números nuevos y el ordenador hace las cuentas, así que la solución siempre cuadra.
// Problema: { id, c: cursos, a: materia, t: título, f: () => ({ e: enunciado, fin: respuesta completa, pasos: [[pregunta, correcta, [tres malas], pista, explicación]…] }) }
const PROBLEMA = (() => {
  // Número escrito a la española: coma decimal y punto de millares a partir de cinco cifras.
  const n = (x, d = 2) => { const r = Math.round(x * 10 ** d) / 10 ** d, [e, f] = String(Math.abs(r)).split('.'); return (r < 0 ? '−' : '') + (e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '.') : e) + (f ? ',' + f : ''); };
  const az = (a, b, s = 1) => a + s * Math.floor(Math.random() * (Math.floor((b - a) / s) + 1)), de = l => l[Math.floor(Math.random() * l.length)];
  // Con signo para escribir detrás de otra cosa: «+ 3», «− 3».
  const sg = x => (x < 0 ? '− ' : '+ ') + n(Math.abs(x)), mcd = (a, b) => b ? mcd(b, a % b) : Math.abs(a);
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = e => (e < 0 ? '⁻' : '') + [...String(Math.abs(e))].map(c => SUP[c]).join('');
  const cien = (x, d = 2) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (Math.abs(Math.round(m * 10 ** d) / 10 ** d) >= 10) { m /= 10; e++; } return `${n(m, d)} · 10${sup(e)}`; };
  // Si dos opciones salen iguales, devuelve null y se prueba con otros números.
  const crear = p => { const g = p.f(); if (!g) return null; const pasos = g.pasos.map(([q, ok, malas, pista, x]) => ({ p: q, o: [ok, ...malas], pista, x })); return pasos.some(s => s.o.length !== 4 || new Set(s.o).size < 4 || s.o.some(o => /NaN|undefined|Infinity/.test(o))) ? null : { e: g.e, fin: g.fin, pasos }; };
  return { crear, n, az, de, sg, mcd, sup, cien };
})();
const PROBLEMAS = (() => {
  const { n, az, de, sg, mcd, sup, cien } = PROBLEMA;
  return [
    // ---------- Primaria ----------
    { id: 'excursion', c: ['p5', 'p6'], a: 'mates', t: 'La excursión de la clase', f() {
      const a = az(18, 27), e = az(4, 9), b = az(60, 150, 10), h = az(200, 400, 50), t = a * e, g = t + b; if (h <= 0) return null;
      return { e: `Van de excursión ${a} alumnos. Cada entrada al museo cuesta ${e} € y el autobús, ${b} € en total. La clase tiene ahorrados ${h} €. ¿Le falta dinero o le sobra? ¿Cuánto?`, fin: g > h ? `A la clase le faltan ${g - h} €.` : `A la clase le sobran ${h - g} €.`, pasos: [
        ['¿Cuánto cuestan todas las entradas?', `${t} €`, [`${a + e} €`, `${t + a} €`, `${t - 10} €`], 'Hay una entrada por alumno: multiplica.', `${a} × ${e} = ${t} €.`],
        ['¿Cuánto cuesta la excursión en total?', `${g} €`, [`${g + 10} €`, `${g - 20} €`, `${t + h} €`], 'Suma el autobús a las entradas.', `${t} + ${b} = ${g} €.`],
        ['¿Qué operación te dice si falta o sobra dinero?', 'Una resta', ['Una suma', 'Una multiplicación', 'Una división'], 'Hay que comparar dos cantidades.', 'Para comparar lo que cuesta con lo ahorrado, se resta.'],
        ['¿Y cuál es la respuesta?', g > h ? `Faltan ${g - h} €` : `Sobran ${h - g} €`, [g > h ? `Sobran ${g - h} €` : `Faltan ${h - g} €`, `Faltan ${g + h} €`, `Sobran ${t} €`], 'Mira qué es mayor: el gasto o los ahorros.', g > h ? `${g} − ${h} = ${g - h} €, y el gasto es mayor.` : `${h} − ${g} = ${h - g} €, y los ahorros son mayores.`]] }; } },
    { id: 'libro', c: ['p5', 'p6', 'eso'], a: 'mates', t: 'El libro que estoy leyendo', f() {
      const d = de([4, 5, 6, 8]), k = az(2, d - 1), u = az(12, 30), p = d * u, l = k * u, dd = [3, 4, 5, 6].filter(x => !((p - l) % x)), dias = dd.length ? de(dd) : 7; if ((p - l) % dias || mcd(k, d) > 1) return null;
      return { e: `Un libro tiene ${p} páginas. Ya he leído ${k}/${d} del libro. El resto quiero leerlo en ${dias} días, las mismas páginas cada día. ¿Cuántas páginas tengo que leer al día?`, fin: `Tengo que leer ${(p - l) / dias} páginas al día.`, pasos: [
        [`¿Cuántas páginas son 1/${d} del libro?`, n(u), [n(u * k), n(p - d), n(u + d)], `Divide el libro en ${d} partes iguales.`, `${p} : ${d} = ${u}.`],
        [`¿Cuántas páginas he leído ya?`, n(l), [n(p - l), n(u + k), n(l + u)].map((x, i) => i || p - l !== l ? x : n(l + d)), `He leído ${k} de esas partes.`, `${u} × ${k} = ${l}.`],
        ['¿Cuántas páginas me quedan?', n(p - l), [n(p + l), n(p - u), n(l + 1)], 'Quita del total las que ya he leído.', `${p} − ${l} = ${p - l}.`],
        ['¿Cuántas tengo que leer cada día?', n((p - l) / dias), [n((p - l) / dias + 2), n((p - l) * dias), n((p - l) / dias + dias)], `Reparte lo que queda entre ${dias} días.`, `${p - l} : ${dias} = ${(p - l) / dias}.`]] }; } },
    { id: 'rebajas', c: ['p6', 'eso', 'eso2'], a: 'mates', t: 'Unas zapatillas rebajadas', f() {
      const p = az(40, 120, 20), d = de([10, 15, 20, 25, 30, 40]), r = p * d / 100, f = p - r, pago = f > 50 ? 100 : 50; if (r % 1) return null; if (f === pago) return null;
      return { e: `Unas zapatillas cuestan ${p} € y tienen un ${d} % de descuento. Pago con un billete de ${pago} €. ¿Cuánto me devuelven?`, fin: `Me devuelven ${n(pago - f)} €.`, pasos: [
        [`¿Qué significa «${d} %»?`, `${d} de cada 100`, [`${d} de cada 10`, `1 de cada ${d}`, `${d} euros menos`], 'La palabra «ciento» está dentro de «por ciento».', `${d} % es lo mismo que ${d}/100.`],
        ['¿Cuántos euros me descuentan?', `${n(r)} €`, [`${d} €`, `${n(p / d)} €`, `${n(r + 5)} €`], `Multiplica ${p} por ${d} y divide entre 100.`, `${p} × ${d} : 100 = ${n(r)} €.`],
        ['¿Cuánto cuestan ahora?', `${n(f)} €`, [`${n(p + r)} €`, `${n(p - d / 2)} €`, `${n(f - 10)} €`], 'Resta el descuento al precio de antes.', `${p} − ${n(r)} = ${n(f)} €.`],
        ['¿Cuánto me devuelven?', `${n(pago - f)} €`, [`${n(pago - r)} €`, `${n(pago + f)} €`, `${n(pago - f + 10)} €`], `Resta lo que cuestan a los ${pago} €.`, `${pago} − ${n(f)} = ${n(pago - f)} €.`]] }; } },
    // ---------- Matemáticas: ESO ----------
    { id: 'valla', c: ['p6', 'eso'], a: 'mates', t: 'La valla del huerto', f() {
      const b = az(8, 20), h = az(5, b - 2), m = az(3, 9), P = 2 * (b + h), A = b * h;
      return { e: `Un huerto rectangular mide ${b} m de largo y ${h} m de ancho. Queremos rodearlo con una valla que cuesta ${m} € el metro y sembrarlo entero. ¿Cuánto cuesta la valla y cuántos metros cuadrados se siembran?`, fin: `La valla cuesta ${P * m} € y se siembran ${A} m².`, pasos: [
        ['¿Qué hay que calcular para saber los metros de valla?', 'El perímetro', ['El área', 'El volumen', 'La diagonal'], 'La valla va por el borde.', 'El perímetro es la medida del borde de la figura.'],
        ['¿Cuántos metros de valla hacen falta?', `${P} m`, [`${A} m`, `${b + h} m`, `${P + b} m`], 'Suma los cuatro lados.', `2 · (${b} + ${h}) = ${P} m.`],
        ['¿Cuánto cuesta la valla?', `${P * m} €`, [`${P + m} €`, `${A * m} €`, `${(b + h) * m} €`], 'Cada metro tiene el mismo precio.', `${P} · ${m} = ${P * m} €.`],
        ['¿Qué superficie se siembra?', `${A} m²`, [`${P} m²`, `${n(A / 2)} m²`, `${A + P} m²`], 'El área de un rectángulo es base por altura.', `${b} · ${h} = ${A} m².`]] }; } },
    { id: 'edades', c: ['eso', 'eso2'], a: 'mates', t: 'Las edades de dos hermanas', f() {
      const x = az(7, 16), d = az(2, 7), s = 2 * x + d;
      return { e: `Lucía tiene ${d} años más que su hermana Marta. Entre las dos suman ${s} años. ¿Qué edad tiene cada una?`, fin: `Marta tiene ${x} años y Lucía, ${x + d}.`, pasos: [
        ['Si Marta tiene x años, ¿cómo se escribe la edad de Lucía?', `x + ${d}`, [`x − ${d}`, `${d}x`, `${s} + x`], 'Lucía es la mayor.', `«${d} años más que x» es x + ${d}.`],
        ['¿Qué ecuación resume el problema?', `x + x + ${d} = ${s}`, [`x + ${d} = ${s}`, `x · (x + ${d}) = ${s}`, `x + x − ${d} = ${s}`], 'La suma de las dos edades es el dato que falta por usar.', `Marta (x) más Lucía (x + ${d}) suman ${s}.`],
        ['Agrupa y pasa el número al otro lado. ¿Qué queda?', `2x = ${s - d}`, [`2x = ${s + d}`, `x = ${s - d}`, `2x = ${s}`], `El ${d} que suma pasa restando.`, `2x = ${s} − ${d} = ${s - d}.`],
        ['¿Cuánto vale x?', n(x), [n(s - d), n(x + d), n(2 * (s - d))], 'Divide entre 2.', `x = ${s - d} : 2 = ${x}. Marta tiene ${x} años y Lucía, ${x + d}.`]] }; } },
    { id: 'pintores', c: ['eso2', 'eso3'], a: 'mates', t: 'Pintores y días', f() {
      const a = de([2, 3, 4, 6]), t = de([6, 8, 9, 10, 12, 15]), b = de([2, 3, 4, 5, 6, 8]), w = a * t; if (a === b || w % b) return null;
      return { e: `${a} pintores tardan ${t} días en pintar un colegio. Si todos trabajan al mismo ritmo, ¿cuántos días tardarían ${b} pintores?`, fin: `${b} pintores tardarían ${w / b} días.`, pasos: [
        ['Si hay más pintores, ¿qué pasa con los días?', 'Bajan', ['Suben', 'No cambian', 'Siempre se duplican'], 'Piensa en repartir el mismo trabajo entre más gente.', 'Más pintores, menos días.'],
        ['¿Qué tipo de proporcionalidad es?', 'Inversa', ['Directa', 'Compuesta', 'No hay proporcionalidad'], 'Una cantidad sube y la otra baja en la misma proporción.', 'En la proporcionalidad inversa, el producto de las dos cantidades no cambia.'],
        ['¿Cuánto trabajo hay, en «días de un pintor»?', n(w), [n(a + t), n(w * b), n(t / a)], 'Multiplica los pintores por los días.', `${a} · ${t} = ${w}: un pintor solo tardaría ${w} días.`],
        [`¿Cuántos días tardan ${b} pintores?`, n(w / b), [n(t * b / a), n(w - b), n(w / b + 2)], `Reparte ese trabajo entre ${b}.`, `${w} : ${b} = ${w / b} días.`]] }; } },
    { id: 'escalera', c: ['eso2', 'eso3'], a: 'mates', t: 'La escalera apoyada en la pared', f() {
      const [p, q, r] = de([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]);
      return { e: `Una escalera de ${r} m se apoya en una pared. Su pie está a ${p} m de la pared. ¿A qué altura llega?`, fin: `La escalera llega a ${q} m de altura.`, pasos: [
        ['La pared, el suelo y la escalera forman un triángulo rectángulo. ¿Qué lado es la escalera?', 'La hipotenusa', ['Un cateto', 'La base', 'La altura'], 'Está enfrente del ángulo recto.', 'El ángulo recto está entre la pared y el suelo, y la escalera queda enfrente.'],
        ['¿Qué igualdad es correcta, si h es la altura?', `h² + ${p}² = ${r}²`, [`h² = ${r}² + ${p}²`, `h + ${p} = ${r}`, `h² + ${r}² = ${p}²`], 'Pitágoras: la suma de los cuadrados de los catetos es el cuadrado de la hipotenusa.', `Los catetos son h y ${p}; la hipotenusa, ${r}.`],
        ['¿Cuánto vale h²?', n(q * q), [n(r * r + p * p), n((r - p) ** 2), n(r * r)], `Despeja: h² = ${r}² − ${p}².`, `${r * r} − ${p * p} = ${q * q}.`],
        ['¿A qué altura llega?', `${q} m`, [`${q * q} m`, `${r - p} m`, `${n(q * q / 2, 1)} m`], 'Haz la raíz cuadrada.', `√${q * q} = ${q} m.`]] }; } },
    { id: 'entradas', c: ['eso3', 'eso4'], a: 'mates', t: 'Entradas de adulto y de niño', f() {
      const x = az(20, 60), y = az(20, 60), A = az(7, 12), B = az(3, 6), N = x + y, D = A * x + B * y; if (x === y) return null;
      return { e: `En un teatro se venden ${N} entradas y se recaudan ${D} €. La de adulto cuesta ${A} € y la de niño, ${B} €. ¿Cuántas se han vendido de cada tipo?`, fin: `Se han vendido ${x} entradas de adulto y ${y} de niño.`, pasos: [
        ['Si x son los adultos e y los niños, ¿qué ecuación cuenta las entradas?', `x + y = ${N}`, [`${A}x + ${B}y = ${N}`, `x − y = ${N}`, `x · y = ${N}`], 'Suma las personas, no el dinero.', `Entre adultos y niños hay ${N} entradas.`],
        ['¿Y cuál cuenta el dinero?', `${A}x + ${B}y = ${D}`, [`${B}x + ${A}y = ${D}`, `x + y = ${D}`, `${A + B}xy = ${D}`], 'Cada adulto aporta su precio.', `${A} € por cada adulto y ${B} € por cada niño.`],
        ['Despeja y en la primera y sustituye en la segunda. ¿Qué queda?', `${A}x + ${B}(${N} − x) = ${D}`, [`${A}x + ${B}(${N} + x) = ${D}`, `${A}x + ${N} − x = ${D}`, `${A}(${N} − x) + ${B}x = ${D}`], `y = ${N} − x.`, `Donde pone y se escribe ${N} − x, entre paréntesis.`],
        ['¿Cuánto vale x?', n(x), [n(y), n(x + 5), n(N - x + 3)], `Opera: ${A - B}x = ${D} − ${B * N}.`, `${A - B}x = ${D - B * N}, así que x = ${x}.`],
        ['¿Cuántas entradas de niño hay?', n(y), [n(x), n(N + x), n(y + 10)], 'Usa la primera ecuación.', `${N} − ${x} = ${y}.`]] }; } },
    { id: 'jardin', c: ['eso3', 'eso4', 'bach1'], a: 'mates', t: 'Un jardín con una ecuación de segundo grado', f() {
      const x = az(4, 12), d = az(2, 6), A = x * (x + d), D = d * d + 4 * A;
      return { e: `Un jardín rectangular mide ${d} m más de largo que de ancho y tiene ${A} m² de superficie. ¿Cuáles son sus medidas?`, fin: `El jardín mide ${x} m de ancho y ${x + d} m de largo.`, pasos: [
        ['Si el ancho es x, ¿qué ecuación da el área?', `x(x + ${d}) = ${A}`, [`x + x + ${d} = ${A}`, `x(x − ${d}) = ${A}`, `2x + ${d} = ${A}`], 'Área = ancho por largo.', `El largo es x + ${d}.`],
        ['Ordénala e iguala a cero.', `x² + ${d}x − ${A} = 0`, [`x² + ${d}x + ${A} = 0`, `x² − ${d}x − ${A} = 0`, `x² + ${d} − ${A} = 0`], 'Multiplica el paréntesis y pasa el número restando.', `x² + ${d}x = ${A} se convierte en x² + ${d}x − ${A} = 0.`],
        ['¿Cuánto vale el discriminante, b² − 4ac?', n(D), [n(d * d - 4 * A), n(4 * A), n(d * d + A)], `a = 1, b = ${d}, c = −${A}. Cuidado con el signo de c.`, `${d}² − 4 · 1 · (−${A}) = ${d * d} + ${4 * A} = ${D}.`],
        ['¿Cuáles son las soluciones?', `x = ${x} y x = −${x + d}`, [`x = −${x} y x = ${x + d}`, `x = ${x} y x = ${x + d}`, `x = ${2 * x} y x = −${2 * (x + d)}`], `√${D} = ${Math.sqrt(D)}. Usa (−b ± √D) : 2.`, `(−${d} ± ${Math.sqrt(D)}) : 2 da ${x} y −${x + d}.`],
        ['¿Por qué se descarta la solución negativa?', 'Una medida no puede ser negativa', ['No cumple la ecuación', 'El área sería cero', 'Siempre se elige la primera'], 'Piensa en lo que representa x.', `El ancho es una longitud: solo vale ${x} m.`]] }; } },
    { id: 'gradas', c: ['eso3', 'eso4'], a: 'mates', t: 'Las filas de un teatro', f() {
      const a = az(12, 24), d = az(2, 5), k = az(10, 20), u = a + (k - 1) * d, S = (a + u) * k / 2;
      return { e: `La primera fila de un teatro tiene ${a} butacas y cada fila tiene ${d} más que la anterior. Hay ${k} filas. ¿Cuántas butacas hay en total?`, fin: `El teatro tiene ${n(S)} butacas.`, pasos: [
        ['¿Qué tipo de sucesión forman las filas?', 'Progresión aritmética', ['Progresión geométrica', 'Sucesión de Fibonacci', 'Sucesión constante'], 'De una fila a la siguiente siempre se suma lo mismo.', `La diferencia es ${d}.`],
        ['¿Qué fórmula da las butacas de la fila n?', `aₙ = ${a} + (n − 1) · ${d}`, [`aₙ = ${a} + n · ${d}`, `aₙ = ${a} · ${d}ⁿ⁻¹`, `aₙ = ${d} + (n − 1) · ${a}`], 'En la fila 1 todavía no se ha sumado nada.', 'El término general es aₙ = a₁ + (n − 1) · d.'],
        [`¿Cuántas butacas tiene la fila ${k}?`, n(u), [n(u + d), n(k * d), n(a + k)], `Sustituye n por ${k}.`, `${a} + ${k - 1} · ${d} = ${u}.`],
        ['¿Cuántas hay en total?', n(S), [n((a + u) * k), n(u * k), n(S - a)], 'Suma = (primera + última) · número de filas : 2.', `(${a} + ${u}) · ${k} : 2 = ${n(S)}.`]] }; } },
    { id: 'arbol', c: ['eso4', 'bach1'], a: 'mates', t: 'La altura de un árbol con trigonometría', f() {
      const [g, tg] = de([[30, .577], [35, .7], [40, .839], [45, 1], [50, 1.192], [55, 1.428]]), d = az(10, 30), o = de([1.5, 1.6, 1.7]), h = d * tg, H = h + o;
      return { e: `Desde ${d} m de distancia, una persona ve la copa de un árbol con un ángulo de ${g}° sobre la horizontal. Sus ojos están a ${n(o)} m del suelo. ¿Cuánto mide el árbol? (tan ${g}° ≈ ${n(tg, 3)})`, fin: `El árbol mide unos ${n(H, 1)} m.`, pasos: [
        ['Conocemos el cateto contiguo y buscamos el opuesto. ¿Qué razón se usa?', 'La tangente', ['El seno', 'El coseno', 'La hipotenusa'], 'Es la razón en la que no aparece la hipotenusa.', 'tan α = cateto opuesto : cateto contiguo.'],
        ['¿Qué igualdad es correcta?', `tan ${g}° = h : ${d}`, [`tan ${g}° = ${d} : h`, `sen ${g}° = h : ${d}`, `h = ${d} : ${n(o)}`], 'El opuesto es h, la altura por encima de los ojos.', `El contiguo es la distancia, ${d} m.`],
        ['¿Cuánto vale h?', `${n(h, 1)} m`, [`${n(d / tg + 1, 1)} m`, `${n(d + g, 1)} m`, `${n(h / 2, 1)} m`], `Multiplica ${d} por la tangente.`, `${d} · ${n(tg, 3)} ≈ ${n(h, 1)} m.`],
        ['¿Cuánto mide el árbol?', `${n(H, 1)} m`, [`${n(h - o, 1)} m`, `${n(h * o, 1)} m`, `${n(H + 3, 1)} m`], 'Falta la altura de los ojos.', `${n(h, 1)} + ${n(o)} ≈ ${n(H, 1)} m.`]] }; } },
    // ---------- Matemáticas de letras ----------
    { id: 'interes', c: ['eso4', 'bach1'], a: 'matesl', t: 'Ahorros con interés compuesto', f() {
      const C = az(1000, 6000, 500), r = az(2, 5), t = az(2, 4), F = C * (1 + r / 100) ** t;
      return { e: `Metemos ${n(C)} € en un depósito al ${r} % de interés compuesto anual durante ${t} años. ¿Cuánto dinero ganamos?`, fin: `Ganamos ${n(F - C)} €.`, pasos: [
        ['¿Por qué número se multiplica el dinero cada año?', n(1 + r / 100), [n(r / 100), n(1 + r / 10), n(1 - r / 100)], `Se conserva el 100 % y se añade el ${r} %.`, `100 % + ${r} % = ${100 + r} %, es decir, ${n(1 + r / 100)}.`],
        ['¿Qué fórmula da el dinero al final?', `${n(C)} · ${n(1 + r / 100)}${sup(t)}`, [`${n(C)} · ${n(1 + r / 100)} · ${t}`, `${n(C)} + ${r} · ${t}`, `${n(C)} · ${n(r / 100)}${sup(t)}`], 'Se multiplica por lo mismo una vez por año.', 'En el interés compuesto, los intereses también producen intereses.'],
        ['¿Cuánto hay al final?', `${n(F)} €`, [`${n(C * (1 + r * t / 100))} €`, `${n(C * (1 + r / 100))} €`, `${n(F + 100)} €`], 'Haz primero la potencia.', `${n(C)} · ${n((1 + r / 100) ** t, 6)} ≈ ${n(F)} €.`],
        ['¿Cuánto hemos ganado?', `${n(F - C)} €`, [`${n(F)} €`, `${n(C * r / 100)} €`, `${n(F + C)} €`], 'Resta lo que metimos.', `${n(F)} − ${n(C)} = ${n(F - C)} €.`]] }; } },
    { id: 'urna', c: ['eso4', 'bach1', 'bach2'], a: 'matesl', t: 'Dos bolas de una urna', f() {
      const r = az(3, 7), b = az(2, 6), T = r + b, nu = r * (r - 1), de2 = T * (T - 1), m = mcd(nu, de2);
      return { e: `Una urna tiene ${r} bolas rojas y ${b} blancas. Sacamos dos, una detrás de otra y sin devolver la primera. ¿Cuál es la probabilidad de que las dos sean rojas?`, fin: `La probabilidad es ${nu / m}/${de2 / m}, aproximadamente ${n(nu / de2, 3)}.`, pasos: [
        ['¿Cuál es la probabilidad de que la primera sea roja?', `${r}/${T}`, [`${b}/${T}`, `${r}/${b}`, `1/${r}`], 'Casos favorables entre casos posibles.', `Hay ${r} rojas de ${T} bolas.`],
        ['Si la primera fue roja, ¿y la segunda?', `${r - 1}/${T - 1}`, [`${r}/${T}`, `${r}/${T - 1}`, `${r - 1}/${T}`], 'Ahora falta una bola, y era roja.', `Quedan ${r - 1} rojas y ${T - 1} bolas en total.`],
        ['¿Qué se hace con las dos probabilidades?', 'Multiplicarlas', ['Sumarlas', 'Restarlas', 'Hacer la media'], 'Tienen que pasar las dos cosas.', 'Probabilidad de A y B = P(A) · P(B, si ha ocurrido A).'],
        ['¿Cuál es el resultado?', `${nu / m}/${de2 / m}`, [`${2 * r - 1}/${2 * T - 1}`, `${r * r}/${T * T}`, `${(nu / m) + 1}/${de2 / m}`], `Multiplica y simplifica ${nu}/${de2}.`, `${r}/${T} · ${r - 1}/${T - 1} = ${nu}/${de2}${m > 1 ? ` = ${nu / m}/${de2 / m}` : ''}.`]] }; } },
    { id: 'beneficio', c: ['bach1', 'bach2'], a: 'matesl', t: 'El beneficio máximo de una empresa', f() {
      const x = az(10, 40, 5), c = az(50, 200, 50), b = 2 * x, M = x * x - c; if (M <= 0) return null;
      return { e: `El beneficio diario de una empresa, en euros, es B(x) = −x² + ${b}x − ${c}, donde x son las unidades que vende. ¿Cuántas debe vender para ganar lo máximo y cuánto gana?`, fin: `Debe vender ${x} unidades y gana ${n(M)} € al día.`, pasos: [
        ['¿Cuál es la derivada de B?', `B′(x) = −2x + ${b}`, [`B′(x) = −x + ${b}`, `B′(x) = −2x + ${b} − ${c}`, `B′(x) = 2x + ${b}`], 'La derivada de x² es 2x y la de un número es 0.', `−x² da −2x, ${b}x da ${b} y ${c} desaparece.`],
        ['¿Qué condición cumple un máximo?', 'B′(x) = 0', ['B(x) = 0', 'x = 0', 'B′(x) = 1'], 'En la cima, la pendiente es horizontal.', 'En un máximo derivable la derivada se anula.'],
        ['¿Cuánto vale x?', n(x), [n(b), n(x / 5), n(c)], `Resuelve −2x + ${b} = 0.`, `x = ${b} : 2 = ${x}.`],
        ['¿Cómo sabemos que es un máximo y no un mínimo?', 'B″(x) = −2, que es negativa', ['B″(x) = 2, que es positiva', `B(0) = −${c}`, 'Porque x es positiva'], 'Mira el signo de la segunda derivada.', 'Si la segunda derivada es negativa, hay un máximo.'],
        ['¿Cuánto gana?', `${n(M)} €`, [`${n(M + c)} €`, `${n(M + 2 * c)} €`, `${n(b * x)} €`], `Calcula B(${x}).`, `−${x * x} + ${b * x} − ${c} = ${n(M)} €.`]] }; } },
    { id: 'intervalo', c: ['bach2'], a: 'matesl', t: 'Un intervalo de confianza para la media', f() {
      const N = de([36, 64, 100, 144, 400]), s = de([6, 8, 10, 12, 15]), m = az(40, 90), e = 1.96 * s / Math.sqrt(N);
      return { e: `En una muestra de ${N} personas, la media de minutos diarios de deporte es ${m}. La desviación típica de la población es ${s}. Calcula el intervalo de confianza del 95 % para la media.`, fin: `El intervalo es (${n(m - e)}; ${n(m + e)}) minutos.`, pasos: [
        ['¿Qué valor crítico corresponde al 95 %?', '1,96', ['1,645', '2,575', '0,95'], 'Deja un 2,5 % en cada cola de la normal.', 'P(Z ≤ 1,96) = 0,975.'],
        ['¿Cuánto vale el error típico, σ : √n?', n(s / Math.sqrt(N), 3), [n(s / N, 3), n(s * Math.sqrt(N), 3), n(Math.sqrt(N) / s + 1, 3)], `√${N} = ${Math.sqrt(N)}.`, `${s} : ${Math.sqrt(N)} = ${n(s / Math.sqrt(N), 3)}.`],
        ['¿Cuál es el error máximo?', n(e), [n(e / 1.96 ** 2), n(e + 1.96), n(1.96 * s)], 'Multiplica el valor crítico por el error típico.', `1,96 · ${n(s / Math.sqrt(N), 3)} ≈ ${n(e)}.`],
        ['¿Cuál es el intervalo?', `(${n(m - e)}; ${n(m + e)})`, [`(${n(m)}; ${n(m + 2 * e)})`, `(${n(m - s)}; ${n(m + s)})`, `(${n(m - 2 * e)}; ${n(m)})`], 'Media menos el error y media más el error.', `${m} ± ${n(e)}.`],
        ['Si la muestra fuera mayor, ¿qué pasaría con el intervalo?', 'Sería más estrecho', ['Sería más ancho', 'No cambiaría', 'Cambiaría de centro seguro'], 'n está en el denominador.', 'Con más datos, el error máximo baja.']] }; } },
    // ---------- Matemáticas: Bachillerato de ciencias ----------
    { id: 'tangente', c: ['bach1', 'bach2'], a: 'mates', t: 'La recta tangente a una parábola', f() {
      const b = az(-5, 5), c = az(-6, 6), a = az(1, 4), y = a * a + b * a + c, m = 2 * a + b, k = y - m * a; if (!b || !c || !m || !k || Math.abs(m) === 1) return null;
      return { e: `Halla la ecuación de la recta tangente a f(x) = x² ${sg(b)}x ${sg(c)} en x = ${a}.`, fin: `La recta tangente es y = ${n(m)}x ${sg(k)}.`, pasos: [
        ['¿Por qué punto de la curva pasa?', `(${a}, ${n(y)})`, [`(${a}, ${n(m)})`, `(${n(y)}, ${a})`, `(${a}, ${n(y + 2)})`], `Calcula f(${a}).`, `f(${a}) = ${a * a} ${sg(b * a)} ${sg(c)} = ${n(y)}.`],
        ['¿Cuál es la derivada de f?', `f′(x) = 2x ${sg(b)}`, [`f′(x) = x ${sg(b)}`, `f′(x) = 2x ${sg(c)}`, `f′(x) = 2x ${sg(-b)}`], 'Deriva término a término.', 'La derivada de x² es 2x; la de bx, b, y la de un número, 0.'],
        ['¿Cuál es la pendiente de la tangente?', n(m), [n(m + 1), n(-m), n(y + m + 3)], `Es f′(${a}).`, `2 · ${a} ${sg(b)} = ${n(m)}.`],
        ['¿Cuál es la ecuación de la recta?', `y = ${n(m)}x ${sg(k)}`, [`y = ${n(m)}x ${sg(-k)}`, `y = ${n(m)}x ${sg(k + m)}`, `y = ${n(-m)}x ${sg(k)}`], `Usa y = ${n(m)}(x − ${a}) ${sg(y)} y opera.`, `y = ${n(m)}x ${sg(-m * a)} ${sg(y)} = ${n(m)}x ${sg(k)}.`]] }; } },
    { id: 'vectores', c: ['bach1'], a: 'mates', t: 'El ángulo entre dos vectores', f() {
      const u = [az(1, 6), az(1, 6)], v = [az(1, 6), az(-6, -1)], e = u[0] * v[0] + u[1] * v[1], A = u[0] ** 2 + u[1] ** 2, B = v[0] ** 2 + v[1] ** 2, co = e / Math.sqrt(A * B), g = Math.acos(co) * 180 / Math.PI; if (!e || Math.abs(co) > .97) return null;
      return { e: `Calcula el ángulo que forman los vectores u = (${u.join(', ')}) y v = (${v.map(x => n(x)).join(', ')}).`, fin: `El ángulo mide unos ${n(g, 1)}°.`, pasos: [
        ['¿Cuánto vale el producto escalar u · v?', n(e), [n(u[0] * v[0] - u[1] * v[1]), n(u[0] * v[1] + u[1] * v[0] + 1), n(-e)], 'Multiplica las primeras componentes, luego las segundas, y suma.', `${u[0]} · ${v[0]} + ${u[1]} · (${n(v[1])}) = ${n(e)}.`],
        ['¿Cuánto mide el vector u?', `√${A}`, [`√${u[0] + u[1]}`, `${A}`, `√${A + 2}`], 'El módulo es la raíz de la suma de los cuadrados.', `√(${u[0]}² + ${u[1]}²) = √${A}.`],
        ['¿Cuánto mide el vector v?', `√${B}`, [`√${B + 3}`, `${B}`, `√${Math.abs(v[0] ** 2 - v[1] ** 2) + .5}`.replace('.', ',')], 'El cuadrado de un número negativo es positivo.', `√(${v[0]}² + (${n(v[1])})²) = √${B}.`],
        ['¿Cuánto vale el coseno del ángulo?', n(co, 3), [n(-co, 3), n(e / (A * B), 3), n(e / (A + B) + .5, 3)], 'cos α = (u · v) : (|u| · |v|).', `${n(e)} : (√${A} · √${B}) ≈ ${n(co, 3)}.`],
        ['¿Cuánto mide el ángulo?', `${n(g, 1)}°`, [`${n(180 - g, 1)}°`, `${n(g / 2, 1)}°`, `${n(g + 20, 1)}°`], co < 0 ? 'El coseno es negativo: el ángulo es mayor de 90°.' : 'El coseno es positivo: el ángulo es menor de 90°.', `El ángulo cuyo coseno es ${n(co, 3)} mide ${n(g, 1)}°.`]] }; } },
    { id: 'area', c: ['bach2'], a: 'mates', t: 'El área entre una parábola y el eje', f() {
      const a = az(2, 8), A = a ** 3 / 6, m = mcd(a ** 3, 6);
      const f = (p, q) => { const k = mcd(p, q); return q / k === 1 ? n(p / k) : `${p / k}/${q / k}`; };
      return { e: `Calcula el área de la región limitada por f(x) = ${a}x − x² y el eje X.`, fin: `El área mide ${f(a ** 3, 6)} unidades cuadradas.`, pasos: [
        ['¿En qué puntos corta la función al eje X?', `x = 0 y x = ${a}`, [`x = 0 y x = −${a}`, `x = 1 y x = ${a}`, `x = −${a} y x = ${a}`], 'Iguala la función a 0 y saca factor común x.', `x(${a} − x) = 0 da x = 0 y x = ${a}.`],
        ['Entre esos puntos, ¿dónde está la curva?', 'Por encima del eje', ['Por debajo del eje', 'Sobre el eje', 'Mitad arriba y mitad abajo'], 'Prueba con un valor intermedio, como x = 1.', `f(1) = ${a - 1}, que es positivo.`],
        ['¿Cuál es una primitiva de f?', `${a % 2 ? a + 'x²/2' : n(a / 2) + 'x²'} − x³/3`.replace(/^1x/, 'x'), [`${a}x² − x³`, `${a} − 2x`, `${a % 2 ? a + 'x²/2' : n(a / 2) + 'x²'} + x³/3`.replace(/^1x/, 'x')], 'Sube un grado y divide entre el nuevo exponente.', 'La primitiva de x es x²/2 y la de x², x³/3.'],
        ['¿Cuánto vale el área?', f(a ** 3, 6), [f(a ** 3, 3), f(a ** 3, 2), f(5 * a ** 3, 6)], `Sustituye x = ${a} y resta el valor en 0. Regla de Barrow.`, `${f(a ** 3, 2)} − ${f(a ** 3, 3)} = ${f(a ** 3, 6)}.`]] }; } },
    { id: 'sistema', c: ['bach2'], a: 'mates', t: 'Un sistema con la regla de Cramer', f() {
      const x = az(-4, 5), y = az(-4, 5), a = az(2, 5), b = az(1, 4), c = az(1, 4), d = az(2, 5), D = a * d + b * c, e = a * x - b * y, f = c * x + d * y; if (!x || !y || x === y) return null;
      return { e: `Resuelve con la regla de Cramer: ${a}x − ${b === 1 ? '' : b}y = ${n(e)}; ${c === 1 ? '' : c}x + ${d}y = ${n(f)}.`, fin: `La solución es x = ${n(x)}, y = ${n(y)}.`, pasos: [
        ['¿Cuánto vale el determinante de los coeficientes?', n(D), [n(a * d - b * c), n(a * c + b * d + 1), n(-D)], 'Diagonal principal menos diagonal secundaria. Ojo al signo menos.', `${a} · ${d} − (−${b}) · ${c} = ${D}.`],
        ['¿Qué nos dice que no sea cero?', 'Que hay una sola solución', ['Que no hay solución', 'Que hay infinitas soluciones', 'Que las dos incógnitas son positivas'], 'Piensa en el rango de la matriz.', 'El sistema es compatible determinado.'],
        ['En el determinante de x, ¿qué columna se cambia?', 'La primera, por los términos independientes', ['La segunda, por los términos independientes', 'La primera, por ceros', 'Las dos'], 'La columna de x es la que tiene sus coeficientes.', 'Cada incógnita usa su propia columna.'],
        ['¿Cuánto vale ese determinante?', n(x * D), [n(y * D), n(x * D + D), n(x + D + 1)], `(${n(e)}) · ${d} − (−${b}) · (${n(f)}).`, `El resultado es ${n(x * D)}.`],
        ['¿Cuál es la solución?', `x = ${n(x)}, y = ${n(y)}`, [`x = ${n(y)}, y = ${n(x)}`, `x = ${n(x)}, y = ${n(-y)}`, `x = ${n(-x)}, y = ${n(y)}`], `Divide ${n(x * D)} entre ${D} y sustituye para hallar y.`, `x = ${n(x * D)} : ${D} = ${n(x)}; al sustituir, y = ${n(y)}.`]] }; } },
    // ---------- Física ----------
    { id: 'tren', c: ['eso2', 'eso3'], a: 'fisica', t: 'Un tren a velocidad constante', f() {
      const v = de([72, 90, 108, 144, 180]), m = v / 3.6, t = az(2, 9), d = m * t * 60;
      return { e: `Un tren va a ${v} km/h, siempre a la misma velocidad. ¿Cuántos metros recorre en ${t} minutos?`, fin: `Recorre ${n(d)} m.`, pasos: [
        ['¿Qué tipo de movimiento es?', 'Uniforme', ['Acelerado', 'Circular', 'De caída libre'], 'La velocidad no cambia.', 'Si la velocidad es constante, el movimiento es uniforme.'],
        [`¿Cuántos m/s son ${v} km/h?`, `${n(m)} m/s`, [`${n(v * 3.6)} m/s`, `${n(v / 60)} m/s`, `${n(m + 5)} m/s`], 'Divide entre 3,6.', `${v} : 3,6 = ${n(m)} m/s.`],
        [`¿Cuántos segundos son ${t} minutos?`, `${t * 60} s`, [`${t * 100} s`, `${t * 6} s`, `${t * 60 + 60} s`], 'Cada minuto tiene 60 segundos.', `${t} · 60 = ${t * 60} s.`],
        ['¿Qué distancia recorre?', `${n(d)} m`, [`${n(v * t)} m`, `${n(m * t)} m`, `${n(t * 60 / m + 1)} m`], 'Distancia = velocidad · tiempo.', `${n(m)} · ${t * 60} = ${n(d)} m.`]] }; } },
    { id: 'muelle', c: ['eso2', 'eso3'], a: 'fisica', t: 'El peso en la Luna', f() {
      const m = az(40, 90, 5), P = m * 9.8, L = m * 1.6;
      return { e: `Una astronauta tiene una masa de ${m} kg. ¿Cuánto pesa en la Tierra (g = 9,8 m/s²) y cuánto en la Luna (g = 1,6 m/s²)?`, fin: `Pesa ${n(P)} N en la Tierra y ${n(L)} N en la Luna.`, pasos: [
        ['¿Qué pasa con su masa al llegar a la Luna?', 'No cambia', ['Es menor', 'Es mayor', 'Es cero'], 'La masa es la cantidad de materia.', `Su masa sigue siendo ${m} kg en cualquier sitio.`],
        ['¿Con qué fórmula se calcula el peso?', 'P = m · g', ['P = m : g', 'P = m + g', 'P = g : m'], 'A más masa y más gravedad, más peso.', 'El peso es la fuerza con la que el planeta atrae a un cuerpo.'],
        ['¿Cuánto pesa en la Tierra?', `${n(P)} N`, [`${m} N`, `${n(m / 9.8)} N`, `${n(P + 98)} N`], 'Multiplica por 9,8.', `${m} · 9,8 = ${n(P)} N.`],
        ['¿Y en la Luna?', `${n(L)} N`, [`${n(m / 1.6)} N`, `${n(P)} N`, `${n(L + 16)} N`], 'La misma cuenta, con la gravedad de la Luna.', `${m} · 1,6 = ${n(L)} N, unas seis veces menos.`]] }; } },
    { id: 'ohm', c: ['eso3', 'eso4'], a: 'fisica', t: 'Una bombilla y la ley de Ohm', f() {
      const V = de([12, 24, 36, 48, 120, 240]), R = de([6, 8, 12, 24, 40, 60]), I = V / R, W = V * I, h = az(2, 6); if (I * 10 % 1 || I === 1 || I > 10) return null;
      return { e: `Una lámpara de ${R} Ω se conecta a ${V} V. ¿Qué intensidad la atraviesa y cuánta energía gasta en ${h} horas?`, fin: `Pasan ${n(I)} A y gasta ${n(W * h / 1000, 3)} kWh.`, pasos: [
        ['¿Qué dice la ley de Ohm?', 'V = I · R', ['V = I : R', 'V = R : I', 'I = V · R'], 'A más resistencia, menos corriente.', 'El voltaje es la intensidad por la resistencia.'],
        ['¿Qué intensidad pasa?', `${n(I)} A`, [`${n(V * R)} A`, `${n(R / V, 3)} A`, `${n(I + 1)} A`], 'Despeja I: divide el voltaje entre la resistencia.', `${V} : ${R} = ${n(I)} A.`],
        ['¿Qué potencia tiene?', `${n(W)} W`, [`${n(V / I)} W`, `${n(V + I)} W`, `${n(W * 2)} W`], 'P = V · I.', `${V} · ${n(I)} = ${n(W)} W.`],
        ['¿Cuánta energía gasta, en kWh?', `${n(W * h / 1000, 3)} kWh`, [`${n(W * h, 3)} kWh`, `${n(W / h / 1000, 4)} kWh`, `${n(W * h / 100, 3)} kWh`], 'Pasa los vatios a kilovatios y multiplica por las horas.', `${n(W / 1000, 3)} kW · ${h} h = ${n(W * h / 1000, 3)} kWh.`]] }; } },
    { id: 'frenada', c: ['eso4', 'bach1'], a: 'fisica', t: 'La frenada de un coche', f() {
      const v = de([10, 15, 20, 25, 30]), t = de([2, 4, 5]), a = v / t, d = v * t / 2, m = az(900, 1500, 100);
      return { e: `Un coche de ${m} kg va a ${v} m/s y frena hasta pararse en ${t} s, con aceleración constante. ¿Qué distancia recorre frenando y qué fuerza hacen los frenos?`, fin: `Recorre ${n(d)} m y los frenos hacen una fuerza de ${n(m * a)} N.`, pasos: [
        ['¿Cuál es la aceleración?', `−${n(a)} m/s²`, [`${n(a)} m/s²`, `−${n(v * t)} m/s²`, `−${n(a * 2)} m/s²`], 'Velocidad final menos inicial, entre el tiempo.', `(0 − ${v}) : ${t} = −${n(a)} m/s². El signo indica que frena.`],
        ['¿Qué fórmula da la distancia?', 'x = v₀t + ½at²', ['x = vt', 'x = v₀ + at', 'x = ½v₀t²'], 'Es un movimiento uniformemente acelerado.', 'La velocidad cambia, así que no basta con x = v · t.'],
        ['¿Qué distancia recorre?', `${n(d)} m`, [`${n(v * t)} m`, `${n(v * t * 1.5)} m`, `${n(d + 10)} m`], `${v} · ${t} − ½ · ${n(a)} · ${t}².`, `${v * t} − ${n(a * t * t / 2)} = ${n(d)} m.`],
        ['¿Qué fuerza hacen los frenos?', `${n(m * a)} N`, [`${n(m / a)} N`, `${n(m * v)} N`, `${n(m * 9.8)} N`], 'Segunda ley de Newton: F = m · a.', `${n(m)} · ${n(a)} = ${n(m * a)} N, en contra del movimiento.`]] }; } },
    { id: 'caida', c: ['eso4', 'bach1'], a: 'fisica', t: 'Una maceta que cae', f() {
      const h = de([5, 20, 45, 80, 125]), v = Math.sqrt(20 * h), m = az(2, 6), E = m * 10 * h;
      return { e: `Una maceta de ${m} kg cae desde ${h} m de altura. Sin rozamiento y con g = 10 m/s², ¿con qué velocidad llega al suelo?`, fin: `Llega al suelo a ${n(v)} m/s.`, pasos: [
        ['¿Qué energía tiene antes de caer?', 'Potencial', ['Cinética', 'Térmica', 'Eléctrica'], 'Está quieta y en alto.', 'La energía potencial depende de la altura.'],
        ['¿Cuánto vale esa energía?', `${n(E)} J`, [`${n(m * h)} J`, `${n(E / 2)} J`, `${n(E + 100)} J`], 'Ep = m · g · h.', `${m} · 10 · ${h} = ${n(E)} J.`],
        ['Sin rozamiento, ¿cuánta energía cinética tiene al llegar al suelo?', `${n(E)} J`, ['0 J', `${n(E / 2)} J`, `${n(E * 2)} J`], 'La energía mecánica se conserva.', 'Toda la potencial se ha convertido en cinética.'],
        ['¿Con qué velocidad llega?', `${n(v)} m/s`, [`${n(v * v)} m/s`, `${n(v / 2)} m/s`, `${n(v + 10)} m/s`], 'Despeja v en Ec = ½ · m · v².', `v² = 2 · ${n(E)} : ${m} = ${n(v * v)}, así que v = ${n(v)} m/s.`],
        ['Si la maceta pesara el doble, ¿llegaría más rápido?', 'No, igual', ['Sí, el doble', 'Sí, un poco', 'No, más despacio'], 'Mira si la masa se simplifica en la ecuación.', 'm · g · h = ½ · m · v²: la masa desaparece.']] }; } },
    { id: 'plano', c: ['bach1'], a: 'fisica', t: 'Un bloque en un plano inclinado', f() {
      const m = az(2, 10), [g, s, c] = de([[30, .5, .866], [37, .6, .8], [53, .8, .6]]), u = de([.1, .2, .25]), P = m * 9.8, px = P * s, N = P * c, r = u * N, a = (px - r) / m;
      return { e: `Un bloque de ${m} kg baja por un plano inclinado ${g}° con un coeficiente de rozamiento de ${n(u)}. ¿Con qué aceleración baja? (sen ${g}° ≈ ${n(s, 3)}; cos ${g}° ≈ ${n(c, 3)}; g = 9,8 m/s²)`, fin: `Baja con una aceleración de ${n(a)} m/s².`, pasos: [
        ['¿Qué parte del peso tira del bloque hacia abajo por el plano?', 'm · g · sen α', ['m · g · cos α', 'm · g', 'm · g · tan α'], `Con α = 0°, tiene que dar cero.`, 'La componente paralela al plano lleva el seno.'],
        ['¿Cuánto vale?', `${n(px)} N`, [`${n(N + .5)} N`, `${n(P)} N`, `${n(px / 9.8)} N`], `${m} · 9,8 · ${n(s, 3)}.`, `El resultado es ${n(px)} N.`],
        ['¿Cuánto vale la normal?', `${n(N)} N`, [`${n(P + 1)} N`, `${n(px + .3)} N`, `${n(N * u)} N`], 'Compensa la parte del peso perpendicular al plano: m · g · cos α.', `${m} · 9,8 · ${n(c, 3)} = ${n(N)} N.`],
        ['¿Cuánto vale el rozamiento?', `${n(r)} N`, [`${n(u * P + .2)} N`, `${n(N / u)} N`, `${n(r * 2)} N`], 'Multiplica el coeficiente por la normal.', `${n(u)} · ${n(N)} = ${n(r)} N, hacia arriba del plano.`],
        ['¿Con qué aceleración baja?', `${n(a)} m/s²`, [`${n(px / m)} m/s²`, `${n((px + r) / m)} m/s²`, '9,8 m/s²'], 'Resta las fuerzas y divide entre la masa.', `(${n(px)} − ${n(r)}) : ${m} = ${n(a)} m/s².`]] }; } },
    { id: 'coulomb', c: ['bach2'], a: 'fisica', t: 'La fuerza entre dos cargas', f() {
      const q = az(2, 8), Q = az(2, 9), d = de([.1, .2, .3, .5]), F = 9e9 * q * Q * 1e-12 / d ** 2; if (q === Q) return null;
      return { e: `Dos cargas de +${q} μC y −${Q} μC están en el vacío a ${n(d * 100)} cm. ¿Qué fuerza se hacen? (K = 9 · 10⁹ N·m²/C²)`, fin: `Se atraen con una fuerza de ${n(F)} N.`, pasos: [
        ['¿Se atraen o se repelen?', 'Se atraen', ['Se repelen', 'No se hacen fuerza', 'Depende de la distancia'], 'Mira los signos.', 'Las cargas de signo contrario se atraen.'],
        [`¿Cuántos culombios son ${q} μC?`, `${q} · 10⁻⁶ C`, [`${q} · 10⁻³ C`, `${q} · 10⁶ C`, `${q} · 10⁻⁹ C`], '«Micro» es una millonésima.', '1 μC = 10⁻⁶ C.'],
        ['¿Qué fórmula se usa?', 'F = K · q₁ · q₂ : d²', ['F = K · q₁ · q₂ : d', 'F = K · q₁ : q₂', 'F = K · (q₁ + q₂) : d²'], 'Es la ley de Coulomb.', 'La fuerza baja con el cuadrado de la distancia.'],
        ['¿Cuánto vale la fuerza?', `${n(F)} N`, [`${n(F * d)} N`, `${n(F / 10)} N`, `${n(F * 4)} N`], `Pasa ${n(d * 100)} cm a metros y elévalo al cuadrado.`, `9 · 10⁹ · ${q} · 10⁻⁶ · ${Q} · 10⁻⁶ : ${n(d)}² = ${n(F)} N.`],
        ['Si la distancia se duplica, ¿qué pasa con la fuerza?', 'Se divide entre 4', ['Se divide entre 2', 'Se multiplica por 2', 'Se multiplica por 4'], 'La distancia está al cuadrado.', '2² = 4, y está dividiendo.']] }; } },
    { id: 'onda', c: ['bach2'], a: 'fisica', t: 'La ecuación de una onda', f() {
      const A = de([.02, .05, .1, .2]), T = de([.5, .2, .1, .25]), L = de([.5, 2, 4, .8]), f = 1 / T, v = L * f;
      return { e: `Una onda se propaga por una cuerda hacia la derecha con amplitud ${n(A)} m, período ${n(T)} s y longitud de onda ${n(L)} m. Escribe su ecuación y halla su velocidad.`, fin: `y = ${n(A)} · sen(${n(2 * f)}πt − ${n(2 / L)}πx), en metros, y su velocidad es ${n(v)} m/s.`.replace('− 1πx', '− πx'), pasos: [
        ['¿Cuál es la frecuencia?', `${n(f)} Hz`, [`${n(T)} Hz`, `${n(2 * f)} Hz`, `${n(f / 4, 3)} Hz`], 'Es la inversa del período.', `1 : ${n(T)} = ${n(f)} Hz.`],
        ['¿Cuánto vale la pulsación ω?', `${n(2 * f)}π rad/s`, [`${n(f)}π rad/s`, `${n(2 * T, 3)}π rad/s`, `${n(4 * f)}π rad/s`], 'ω = 2πf.', `2π · ${n(f)} = ${n(2 * f)}π rad/s.`],
        ['¿Cuánto vale el número de onda k?', `${n(2 / L)}π rad/m`.replace(/^1π/, 'π'), [`${n(2 * L + .5)}π rad/m`, `${n(1 / L, 3)}π rad/m`, `${n(4 / L)}π rad/m`], 'k = 2π : λ.', `2π : ${n(L)} = ${n(2 / L)}π rad/m.`.replace('= 1π', '= π')],
        ['Si avanza hacia la derecha, ¿qué signo llevan ωt y kx?', 'Signos contrarios', ['El mismo signo', 'Da igual', 'Los dos negativos'], 'Hacia la izquierda sería con un más.', 'Una onda que avanza en el sentido positivo es y = A · sen(ωt − kx).'],
        ['¿A qué velocidad se propaga?', `${n(v)} m/s`, [`${n(L * T, 3)} m/s`, `${n(v * 2)} m/s`, `${n(v + 3)} m/s`], 'v = λ · f.', `${n(L)} · ${n(f)} = ${n(v)} m/s.`]] }; } },
    { id: 'satelite', c: ['bach2'], a: 'fisica', t: 'Un satélite en órbita', f() {
      const h = az(400, 2000, 100), r = 6370 + h, v = Math.sqrt(6.67e-11 * 5.97e24 / (r * 1000)), T = 2 * Math.PI * r * 1000 / v;
      return { e: `Un satélite gira en una órbita circular a ${n(h)} km de altura. ¿A qué velocidad va y cuánto tarda en dar una vuelta? (G = 6,67 · 10⁻¹¹ en el SI; M = 5,97 · 10²⁴ kg; radio de la Tierra = 6370 km)`, fin: `Va a unos ${n(v, 0)} m/s y tarda unos ${n(T / 60, 0)} minutos en dar una vuelta.`, pasos: [
        ['¿Cuál es el radio de la órbita?', `${n(r)} km`, [`${n(h)} km`, '6370 km', `${n(6370 - h)} km`], 'Se mide desde el centro de la Tierra.', `6370 + ${n(h)} = ${n(r)} km.`],
        ['¿Qué fuerza lo mantiene en órbita?', 'La gravitatoria, que hace de centrípeta', ['La centrífuga', 'La de sus motores', 'Ninguna'], '¿Qué tira de él hacia el centro?', 'G · M · m : r² = m · v² : r.'],
        ['Al despejar, ¿qué fórmula queda?', 'v = √(G · M : r)', ['v = √(2 · G · M : r)', 'v = G · M : r²', 'v = √(G · M · r)'], 'Simplifica la masa del satélite y una r.', 'La masa del satélite no influye en la velocidad.'],
        ['¿A qué velocidad va?', `${n(v, 0)} m/s`, [`${n(v * 1.414, 0)} m/s`, `${n(v / 10, 0)} m/s`, `${n(v + 1500, 0)} m/s`], `Pasa el radio a metros: ${cien(r * 1000, 3)} m.`, `√(6,67 · 10⁻¹¹ · 5,97 · 10²⁴ : ${cien(r * 1000, 3)}) ≈ ${n(v, 0)} m/s.`],
        ['¿Cuánto tarda en dar una vuelta?', `${n(T / 60, 0)} min`, [`${n(T / 120, 0)} min`, `${n(T / 60 / Math.PI, 0)} min`, `${n(T / 60 + 60, 0)} min`], 'Divide la longitud de la órbita, 2πr, entre la velocidad.', `2π · ${cien(r * 1000, 3)} : ${n(v, 0)} ≈ ${n(T, 0)} s, unos ${n(T / 60, 0)} minutos.`]] }; } },
    // ---------- Química ----------
    { id: 'densidad', c: ['eso2', 'eso3'], a: 'quimica', t: '¿Flota o se hunde?', f() {
      const V = az(20, 80, 10), d = de([.6, .7, .9, 2.7, 7.8]), m = V * d, N = d < 1 ? 'flota' : 'se hunde';
      return { e: `Una pieza de ${n(m)} g se mete en una probeta. El agua sube de 100 mL a ${100 + V} mL con la pieza totalmente sumergida. ¿Cuál es su densidad? Si la soltamos en el agua (1 g/cm³), ¿flota o se hunde?`, fin: `Su densidad es ${n(d)} g/cm³ y ${N}.`, pasos: [
        ['¿Qué volumen tiene la pieza?', `${V} cm³`, [`${100 + V} cm³`, '100 cm³', `${V * 2} cm³`], 'Es lo que ha subido el agua. 1 mL = 1 cm³.', `${100 + V} − 100 = ${V} mL, que son ${V} cm³.`],
        ['¿Cómo se calcula la densidad?', 'Masa : volumen', ['Volumen : masa', 'Masa · volumen', 'Masa − volumen'], 'Mira sus unidades: g/cm³.', 'La densidad dice cuánta masa hay en cada cm³.'],
        ['¿Cuánto vale?', `${n(d)} g/cm³`, [`${n(V / m, 2)} g/cm³`, `${n(m * V)} g/cm³`, `${n(d + 1)} g/cm³`], `Divide ${n(m)} entre ${V}.`, `${n(m)} : ${V} = ${n(d)} g/cm³.`],
        ['¿Qué pasa al soltarla en el agua?', d < 1 ? 'Flota' : 'Se hunde', [d < 1 ? 'Se hunde' : 'Flota', 'Se queda a media altura', 'Se disuelve'], 'Compara su densidad con la del agua.', `${n(d)} es ${d < 1 ? 'menor' : 'mayor'} que 1, así que ${N}.`]] }; } },
    { id: 'disolucion', c: ['eso2', 'eso3'], a: 'quimica', t: 'Una disolución de azúcar', f() {
      const s = az(10, 60, 5), w = de([140, 190, 240, 340, 440]), T = s + w, L = de([.2, .25, .4, .5]), pc = 100 * s / T;
      return { e: `Disolvemos ${s} g de azúcar en ${w} g de agua y obtenemos ${n(L)} L de disolución. Calcula el porcentaje en masa y la concentración en g/L.`, fin: `Tiene un ${n(pc, 1)} % en masa y ${n(s / L)} g/L.`, pasos: [
        ['¿Cuál es el soluto?', 'El azúcar', ['El agua', 'La disolución', 'El vaso'], 'Es lo que se disuelve, lo que hay en menor cantidad.', 'El agua es el disolvente.'],
        ['¿Qué masa tiene la disolución?', `${T} g`, [`${w} g`, `${w - s} g`, `${T + 10} g`], 'Suma soluto y disolvente.', `${s} + ${w} = ${T} g: la masa se conserva.`],
        ['¿Cuál es el porcentaje en masa?', `${n(pc, 1)} %`, [`${n(100 * s / w, 1)} %`, `${n(s, 1)} %`, `${n(100 - pc, 1)} %`], 'Masa de soluto entre masa de disolución, por 100.', `${s} : ${T} · 100 ≈ ${n(pc, 1)} %.`],
        ['¿Y la concentración en g/L?', `${n(s / L)} g/L`, [`${n(s * L)} g/L`, `${n(T / L)} g/L`, `${n(s / L + 20)} g/L`], 'Gramos de soluto entre litros de disolución.', `${s} : ${n(L)} = ${n(s / L)} g/L.`]] }; } },
    { id: 'atomo', c: ['eso2', 'eso3', 'eso4'], a: 'quimica', t: 'Las partículas de un átomo', f() {
      const [nom, sim, Z, A, q] = de([['sodio', 'Na', 11, 23, 1], ['magnesio', 'Mg', 12, 24, 2], ['aluminio', 'Al', 13, 27, 3], ['calcio', 'Ca', 20, 40, 2], ['potasio', 'K', 19, 39, 1], ['cloro', 'Cl', 17, 35, -1], ['azufre', 'S', 16, 32, -2], ['flúor', 'F', 9, 19, -1], ['oxígeno', 'O', 8, 16, -2]]), e = Z - q, ion = `${sim}${Math.abs(q) > 1 ? SUPE[Math.abs(q)] : ''}${q > 0 ? '⁺' : '⁻'}`;
      return { e: `Un átomo de ${nom} (${sim}) tiene número atómico ${Z} y número másico ${A}. ¿Qué partículas tiene? ¿Y el ion ${ion}?`, fin: `El átomo tiene ${Z} protones, ${A - Z} neutrones y ${Z} electrones. El ion ${ion} tiene ${e} electrones.`, pasos: [
        ['¿Cuántos protones tiene?', n(Z), [n(A), n(A + Z), n(Z + 3)], 'Es lo que dice el número atómico, Z.', 'El número atómico es el número de protones.'],
        ['¿Cuántos neutrones tiene?', n(A - Z), [n(A), n(A + Z), n(A - Z + 3)], 'Número másico menos número atómico.', `${A} − ${Z} = ${A - Z}.`],
        ['¿Cuántos electrones tiene el átomo neutro?', n(Z), [n(Z + 2), n(A), n(Z - 3)], 'Neutro significa que las cargas se compensan.', 'Tiene tantos electrones como protones.'],
        [`El ion ${ion}, ¿ha ganado o ha perdido electrones?`, q > 0 ? `Ha perdido ${q}` : `Ha ganado ${-q}`, [q > 0 ? `Ha ganado ${q}` : `Ha perdido ${-q}`, 'Ni una cosa ni otra', `Ha ganado ${Z}`], 'El electrón tiene carga negativa.', q > 0 ? 'Con menos electrones que protones, la carga es positiva.' : 'Con más electrones que protones, la carga es negativa.'],
        ['¿Cuántos electrones tiene el ion?', n(e), [n(Z + q), n(Z), n(e + 4)], q > 0 ? 'Resta los que ha perdido.' : 'Suma los que ha ganado.', `${Z} ${q > 0 ? '−' : '+'} ${Math.abs(q)} = ${e}.`]] }; } },
    { id: 'moles', c: ['eso4', 'bach1'], a: 'quimica', t: 'Gramos, moles y moléculas', f() {
      const [nom, fo, M, cu] = de([['agua', 'H₂O', 18, '2 · 1 + 16'], ['dióxido de carbono', 'CO₂', 44, '12 + 2 · 16'], ['amoniaco', 'NH₃', 17, '14 + 3 · 1'], ['metano', 'CH₄', 16, '12 + 4 · 1']]), k = de([.5, 2, 3, 4, 5]), m = k * M;
      return { e: `¿Cuántos moles y cuántas moléculas hay en ${n(m)} g de ${nom} (${fo})? (Masas atómicas: H = 1, C = 12, N = 14, O = 16)`, fin: `Hay ${n(k)} moles, es decir, ${cien(k * 6.022e23)} moléculas.`, pasos: [
        [`¿Cuál es la masa molar del ${nom.replace(/^agua/, 'agua')}?`.replace('del agua', 'del agua'), `${M} g/mol`, [`${M + 2} g/mol`, `${M * 2} g/mol`, `${M - 3} g/mol`], 'Suma las masas de todos los átomos de la fórmula.', `${cu} = ${M} g/mol.`],
        ['¿Cómo se pasa de gramos a moles?', 'Dividiendo entre la masa molar', ['Multiplicando por la masa molar', 'Dividiendo entre el número de Avogadro', 'Sumando la masa molar'], `${M} g son 1 mol.`, 'n = m : M.'],
        ['¿Cuántos moles hay?', `${n(k)} mol`, [`${n(m * M)} mol`, `${n(k + 1)} mol`, `${n(M / m + .1, 2)} mol`], `Divide ${n(m)} entre ${M}.`, `${n(m)} : ${M} = ${n(k)} mol.`],
        ['¿Cuántas moléculas son?', cien(k * 6.022e23), [cien(m * 6.022e23), cien(6.022e23 / k / 3), cien(k * 6.022e22)], 'En cada mol hay 6,022 · 10²³.', `${n(k)} · 6,022 · 10²³ ≈ ${cien(k * 6.022e23)}.`]] }; } },
    { id: 'butano', c: ['eso4', 'bach1'], a: 'quimica', t: 'Quemar metano', f() {
      const k = az(2, 8), m = k * 16;
      return { e: `El metano arde así: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Si quemamos ${m} g de metano, ¿cuántos gramos de CO₂ y de agua se forman? (H = 1, C = 12, O = 16)`, fin: `Se forman ${k * 44} g de CO₂ y ${k * 36} g de agua.`, pasos: [
        [`¿Cuántos moles de CH₄ hay en ${m} g?`, `${k} mol`, [`${n(m / 12)} mol`, `${m} mol`, `${k * 2} mol`], 'La masa molar del metano es 16 g/mol.', `${m} : 16 = ${k} mol.`],
        ['¿Cuántos moles de CO₂ se forman?', `${k} mol`, [`${2 * k} mol`, `${n(k / 2)} mol`, `${k + 1} mol`], 'Mira los números de delante: 1 de CH₄ da 1 de CO₂.', 'La proporción es de 1 a 1.'],
        ['¿Cuántos gramos de CO₂ son?', `${k * 44} g`, [`${k * 28} g`, `${m} g`, `${k * 88} g`], 'La masa molar del CO₂ es 44 g/mol.', `${k} · 44 = ${k * 44} g.`],
        ['¿Y cuántos gramos de agua?', `${k * 36} g`, [`${k * 18} g`, `${k * 44} g`, `${k * 20} g`], 'Por cada mol de metano salen 2 de agua.', `${2 * k} mol · 18 g/mol = ${k * 36} g.`],
        ['¿Cómo se comprueba?', 'La masa total no cambia', ['El número de moles no cambia', 'El volumen no cambia', 'No se puede comprobar'], 'Ley de Lavoisier.', `${m} g de metano + ${k * 64} g de oxígeno = ${k * 44} + ${k * 36} = ${k * 80} g.`]] }; } },
    { id: 'gas', c: ['bach1'], a: 'quimica', t: 'Un gas en una botella', f() {
      const V = az(5, 30, 5), t = de([17, 27, 37, 47]), P = az(2, 8), T = t + 273, N = P * V / (.082 * T);
      return { e: `Una botella de ${V} L contiene oxígeno (O₂) a ${P} atm y ${t} °C. ¿Cuántos gramos de oxígeno hay? (R = 0,082 atm·L/(mol·K); O = 16)`, fin: `Hay unos ${n(N * 32, 1)} g de oxígeno.`, pasos: [
        ['¿Cuál es la temperatura en kelvin?', `${T} K`, [`${t} K`, `${273 - t} K`, `${T + 100} K`], 'Suma 273 a los grados Celsius.', `${t} + 273 = ${T} K.`],
        ['¿Qué ecuación se usa?', 'P · V = n · R · T', ['P · V = n : (R · T)', 'P : V = n · R · T', 'P · T = n · R · V'], 'Es la de los gases ideales.', 'Relaciona presión, volumen, moles y temperatura.'],
        ['¿Cuántos moles hay?', `${n(N)} mol`, [`${n(P * V / (.082 * t))} mol`, `${n(P * V)} mol`, `${n(N * 2)} mol`], 'Despeja n = P · V : (R · T).', `${P} · ${V} : (0,082 · ${T}) ≈ ${n(N)} mol.`],
        ['¿Cuántos gramos son?', `${n(N * 32, 1)} g`, [`${n(N * 16, 1)} g`, `${n(32 / N + 1, 1)} g`, `${n(N * 32 + 16, 1)} g`], 'El oxígeno es O₂: su masa molar es 32 g/mol.', `${n(N)} · 32 ≈ ${n(N * 32, 1)} g.`]] }; } },
    { id: 'ph', c: ['bach2'], a: 'quimica', t: 'El pH de una disolución de NaOH', f() {
      const e = az(1, 3), k = de([1, 2, 4, 5]), L = de([.25, .5, 2]), C = k * 10 ** -e, g = C * 40 * L, pOH = -Math.log10(C);
      return { e: `Disolvemos ${n(g, 3)} g de NaOH (40 g/mol) en agua hasta tener ${n(L)} L de disolución. ¿Cuál es su pH a 25 °C?`, fin: `El pH es ${n(14 - pOH)}.`, pasos: [
        ['¿Cuántos moles de NaOH hay?', `${n(g / 40, 5)} mol`, [`${n(g * 40, 4)} mol`, `${n(g / 4, 5)} mol`, `${n(g / 23, 5)} mol`], 'Divide la masa entre la masa molar.', `${n(g, 3)} : 40 = ${n(g / 40, 5)} mol.`],
        ['¿Cuál es la molaridad?', `${n(C, 4)} M`, [`${n(C * L * L, 5)} M`, `${n(C * 10, 4)} M`, `${n(C / 2, 5)} M`], 'Moles entre litros de disolución.', `${n(g / 40, 5)} : ${n(L)} = ${n(C, 4)} M.`],
        ['¿Cuál es la concentración de OH⁻?', `${n(C, 4)} M, porque es una base fuerte`, [`Mucho menor, porque es una base débil`, '10⁻⁷ M, como el agua', `${n(C * 2, 4)} M, porque da dos OH⁻`], 'El NaOH se disocia por completo.', 'Cada NaOH da un Na⁺ y un OH⁻.'],
        ['¿Cuánto vale el pOH?', n(pOH), [n(14 - pOH), n(pOH + 1), n(-pOH)], 'pOH = −log [OH⁻].', `−log ${n(C, 4)} ≈ ${n(pOH)}.`],
        ['¿Y el pH?', n(14 - pOH), [n(pOH), n(14 + pOH), n(7 - pOH)], 'A 25 °C, pH + pOH = 14.', `14 − ${n(pOH)} = ${n(14 - pOH)}: es básica.`]] }; } },
    { id: 'equilibrio', c: ['bach2'], a: 'quimica', t: 'Una constante de equilibrio', f() {
      const V = de([1, 2, 5]), x = de([.1, .2, .3, .4]), a = de([1, 2]), q = (a - x) / V, p = 2 * x / V, K = p * p / q;
      return { e: `En un recipiente de ${V} L se ponen ${a} mol de N₂O₄. En el equilibrio N₂O₄ ⇌ 2 NO₂ se han disociado ${n(x)} mol de N₂O₄. ¿Cuánto vale Kc?`, fin: `Kc ≈ ${n(K, 4)}.`, pasos: [
        ['¿Cuántos moles de N₂O₄ quedan?', `${n(a - x)} mol`, [`${n(a + x)} mol`, `${n(a - 2 * x)} mol`, `${n(x)} mol`], 'Resta los que se han disociado.', `${a} − ${n(x)} = ${n(a - x)} mol.`],
        ['¿Cuántos moles de NO₂ se han formado?', `${n(2 * x)} mol`, [`${n(x)} mol`, `${n(x / 2)} mol`, `${n(a - x)} mol`], 'Por cada N₂O₄ salen 2 NO₂.', `2 · ${n(x)} = ${n(2 * x)} mol.`],
        ['¿Cuál es la expresión de Kc?', 'Kc = [NO₂]² : [N₂O₄]', ['Kc = [N₂O₄] : [NO₂]²', 'Kc = 2[NO₂] : [N₂O₄]', 'Kc = [NO₂]² · [N₂O₄]'], 'Productos arriba, cada uno elevado a su coeficiente.', 'El 2 de la ecuación pasa a ser un exponente.'],
        ['¿Cuánto vale Kc?', n(K, 4), [n(p / q, 4), n(1 / K + 1, 4), n(K * 4, 4)], `Divide los moles entre ${V} L antes de sustituir.`, `${n(p, 3)}² : ${n(q, 3)} ≈ ${n(K, 4)}.`],
        ['Si se añade más N₂O₄, ¿hacia dónde se desplaza el equilibrio?', 'Hacia la formación de NO₂', ['Hacia la formación de N₂O₄', 'No se desplaza', 'Cambia el valor de Kc'], 'Principio de Le Châtelier.', 'El sistema consume parte de lo que se ha añadido. Kc solo cambia con la temperatura.']] }; } },
    { id: 'pila', c: ['bach2'], a: 'quimica', t: 'La pila Daniell', f() {
      const [o, eo, r, er] = de([['Zn', -.76, 'Cu', .34], ['Zn', -.76, 'Ag', .8], ['Fe', -.44, 'Cu', .34], ['Cu', .34, 'Ag', .8], ['Mg', -2.37, 'Zn', -.76]]), E = er - eo, io = x => x + (x === 'Ag' ? '⁺' : '²⁺');
      return { e: `Se construye una pila con electrodos de ${o} y de ${r}. Potenciales estándar: E°(${io(o)}/${o}) = ${n(eo)} V y E°(${io(r)}/${r}) = ${n(er)} V. ¿Qué electrodo es el ánodo y cuál es la fuerza electromotriz?`, fin: `El ánodo es el de ${o} y la pila da ${n(E)} V.`, pasos: [
        ['¿Qué ion se reduce?', io(r), [io(o), o, r], 'El de mayor potencial de reducción.', `${n(er)} V es mayor que ${n(eo)} V.`],
        ['¿Qué ocurre en el ánodo?', 'La oxidación', ['La reducción', 'Una neutralización', 'Nada'], 'Ánodo y oxidación empiezan por vocal; cátodo y reducción, por consonante.', 'En el ánodo se pierden electrones.'],
        ['Entonces, ¿qué electrodo es el ánodo?', `El de ${o}`, [`El de ${r}`, 'Los dos', 'El puente salino'], 'El que se oxida.', `${o} → ${io(o)} + 2 e⁻.`],
        ['¿Cuál es la fuerza electromotriz?', `${n(E)} V`, [`${n(er + eo)} V`, `${n(-E)} V`, `${n(E * 2)} V`], 'E°(cátodo) − E°(ánodo).', `${n(er)} − ${eo < 0 ? `(${n(eo)})` : n(eo)} = ${n(E)} V.`],
        ['¿Por dónde van los electrones?', 'Del ánodo al cátodo, por el hilo', ['Del cátodo al ánodo, por el hilo', 'Del ánodo al cátodo, por el puente salino', 'No se mueven'], 'Van de donde se pierden a donde se ganan.', `Salen del ${o} y llegan al ${r}.`]] }; } }
  ];
})();
const SUPE = { 2: '²', 3: '³' };
