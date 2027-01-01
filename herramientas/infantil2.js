// Más preguntas de Infantil (4 y 5 años) en los cuatro idiomas. Crea bancos/banco-mas-infantil2.js e idiomas/infantil2.txt.
// Uso: node herramientas/infantil2.js && node herramientas/empaquetar.js
// Lo nuevo va siempre al final de cada lista: el progreso guardado usa la posición.
const fs = require('fs'), vm = require('vm'), raiz = require('path').join(__dirname, '..') + '/';
const nombrar = vm.runInNewContext(fs.readFileSync(raiz + 'nombres.js', 'utf8') + ';nombrar');
const D = {}; fs.readFileSync(raiz + 'idiomas/nombres.txt', 'utf8').split('\n').forEach(l => { const p = l.split(' | '); if (p.length === 4) D[p[0]] = p.map(s => s.trim()); });
const N = k => { const n = nombrar(k); if (!D[n]) throw Error('sin traducir: ' + k + ' ' + n); return D[n]; };
const B = { infantil: {}, infantil5: {} }, T = new Map(), I4 = [0, 1, 2, 3], ya = new Set();
const may = s => s[0].toUpperCase() + s.slice(1), tr = t => { if (Array.isArray(t)) { T.set(t[0], t); return t[0]; } return t; };
const poner = (e, a, p, imgs, x, img, mas) => { imgs = imgs.map(k => k.replace(/^varios:(\d+:manzana)/, 'cont:$1')); const t = tr(p), c = [e, a, t, img].join(); if (ya.has(c) || new Set(imgs).size < 3) throw Error('repetida o mal: ' + c + ' ' + imgs); ya.add(c); (B[e][a] ||= []).push([t, 0, tr(x), { imgs, ...(img && { img }), ...mas }]); };
const AQUI = k => { const n = N(k); return [`¡Aquí está ${n[0]}!`, `Aquí tens ${n[1]}!`, `Hemen duzu ${n[2]}!`, `Aquí está ${n[3]}!`]; };
const ES = k => { const n = N(k); return [`¡Es ${n[0]}!`, `És ${n[1]}!`, `${may(n[2])} da!`, `É ${n[3]}!`]; };
const frase = f => I4.map(i => f(i));
const dos = (l, i) => [l[(i + 1) % l.length], l[(i + 3) % l.length]];
const E4 = 'infantil', E5 = 'infantil5';

// ---------- Números ----------
const ALGO = ['manzana', 'pez', 'flor', 'estrella'], PL = { manzana: ['manzanas', 'pomes', 'sagar', 'mazás'], flor: ['flores', 'flors', 'lore', 'flores'] };
const lejos = (n, m) => n <= 2 ? [n + 1, n + 3] : n >= m - 1 ? [n - 1, n - 3] : [n + 1, n - 2];
const hay = k => { const n = N(k); return [`Hay ${n[0]}.`, `Hi ha ${n[1]}.`, `${may(n[2])} daude.`, `Hai ${n[3]}.`].map((s, i) => i === 2 && / bat$/.test(n[2]) ? s.replace('daude', 'dago') : s); };
const esNum = n => { const d = N('num:' + n); return [`Es ${d[0]}.`, `És ${d[1]}.`, `${may(d[2])} da.`, `É ${d[3]}.`]; };
const MISMOS = ['Mira cuántos hay arriba. ¿Dónde hay los mismos?', 'Mira quants n\'hi ha a dalt. On n\'hi ha els mateixos?', 'Begiratu zenbat dauden goian. Non daude beste horrenbeste?', 'Mira cantos hai arriba. Onde hai os mesmos?'];
const PUNTOS = ['Cuenta los puntos de arriba. ¿Qué número es?', 'Compta els punts de dalt. Quin número és?', 'Zenbatu goiko puntuak. Zein zenbaki da?', 'Conta os puntos de arriba. Que número é?'];
const TORRE = ['¿Qué torre tiene tantos bloques como dice el número de arriba?', 'Quina torre té tants blocs com diu el número de dalt?', 'Zein dorrek ditu goiko zenbakiak dioen adina bloke?', 'Que torre ten tantos bloques como di o número de arriba?'];
const TANTAS = c => ['¿Dónde hay tantas {} como dice el número de arriba?', 'On hi ha tantes {} com diu el número de dalt?', 'Non dago goiko zenbakiak dioen adina {}?', 'Onde hai tantas {} como di o número de arriba?'].map((s, i) => s.replace('{}', PL[c][i]));
[[1, 2], [2, 3], [3, 0], [4, 1], [5, 2], [6, 3], [2, 0], [3, 1], [4, 3], [5, 0], [6, 1]].forEach(([n, c]) => poner(E4, 'contar', MISMOS, [n, ...lejos(n, 6)].map(i => `varios:${i}:${ALGO[(c + 1) % 4]}`), hay(`varios:${n}:${ALGO[(c + 1) % 4]}`), `${c ? 'varios' : 'cont'}:${n}:${ALGO[c]}`));
[[1, 1], [2, 1], [2, 2], [3, 1], [3, 2], [1, 4], [3, 3], [4, 2], [1, 5]].forEach(([a, b]) => poner(E4, 'contar', PUNTOS, [a + b, ...lejos(a + b, 6)].map(i => 'num:' + i), esNum(a + b), `domino:${a}:${b}`));
[1, 2, 3, 4, 5].forEach(n => poner(E4, 'contar', TORRE, [n, ...lejos(n, 5)].map(i => 'torre:' + i), AQUI('torre:' + n), 'num:' + n));
for (const c of ['manzana', 'flor']) [1, 2, 3, 4, 5, 6].forEach(n => poner(E4, 'contar', TANTAS(c), [n, ...lejos(n, 6)].map(i => `varios:${i}:${c}`), hay(`varios:${n}:${c}`), 'num:' + n));
[1, 2, 3, 4, 5, 6].forEach(n => poner(E4, 'contar', ['¿Qué número es igual al de arriba?', 'Quin número és igual que el de dalt?', 'Zein zenbaki da goikoaren berdina?', 'Que número é igual ca o de arriba?'], [n, ...lejos(n, 6)].map(i => 'num:' + i), esNum(n), 'num:' + n));
[[7, 1], [8, 0], [9, 3], [10, 2], [6, 2], [5, 3], [7, 2], [8, 3], [9, 0], [10, 1]].forEach(([n, c]) => poner(E5, 'contar', MISMOS, [n, ...lejos(n, 10)].map(i => `grupo:${i}:${ALGO[(c + 1) % 4]}`), hay(`grupo:${n}:${ALGO[(c + 1) % 4]}`), `grupo:${n}:${ALGO[c]}`));
[[5, 3], [6, 2], [4, 3], [6, 3], [6, 4], [5, 1], [2, 5], [4, 5], [3, 5]].forEach(([a, b]) => poner(E5, 'contar', PUNTOS, [a + b, ...lejos(a + b, 10)].map(i => 'num:' + i), esNum(a + b), `domino:${a}:${b}`));
for (const c of ['manzana', 'flor']) [6, 7, 8, 9, 10].forEach(n => poner(E5, 'contar', TANTAS(c), [n, ...lejos(n, 10)].map(i => `grupo:${i}:${c}`), hay(`grupo:${n}:${c}`), 'num:' + n));
[1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(n => poner(E5, 'contar', ['¿Qué número es uno más que el de arriba?', 'Quin número és un més que el de dalt?', 'Zein zenbaki da goikoa baino bat gehiago?', 'Que número é un máis ca o de arriba?'], [n + 1, n, n > 5 ? n - 3 : n + 3].map(i => 'num:' + i), esNum(n + 1), 'num:' + n));
[2, 3, 4, 5, 6, 7, 8, 9, 10].forEach(n => poner(E5, 'contar', ['¿Qué número es uno menos que el de arriba?', 'Quin número és un menys que el de dalt?', 'Zein zenbaki da goikoa baino bat gutxiago?', 'Que número é un menos ca o de arriba?'], [n - 1, n, n > 5 ? n - 4 : n + 2].map(i => 'num:' + i), esNum(n - 1), 'num:' + n));

// ---------- Formas y colores ----------
const COL = ['#d6263b', '#1f56c9', '#ffd034', '#38b35a', '#f58a1f', '#8a4fd0', '#ff8fc0', '#7a4a22', '#1a1a1a', '#ffffff'], G = c => 'globo:' + COL[c];
const FILA = ['Mira la fila de arriba. ¿Qué color va ahora?', 'Mira la fila de dalt. Quin color va ara?', 'Begiratu goiko ilarari. Zein kolore doa orain?', 'Mira a fila de arriba. Que cor vai agora?'];
const serie = (e, l, sigue, otros) => poner(e, 'formas', FILA, [sigue, ...otros].map(G), AQUI(G(sigue)), 'serie:' + l.map(c => COL[c]).join(':'));
[[0, 2], [1, 2], [3, 4], [5, 3], [6, 1], [7, 2], [4, 5], [8, 6], [2, 1], [3, 7], [0, 3], [5, 2]].forEach(([a, b], i) => serie(E4, [a, b, a, b], a, [b, [0, 1, 2, 3, 4, 5, 6].find((c, k) => k >= i % 5 && c !== a && c !== b)]));
[[0, 1, 2], [3, 4, 5], [6, 7, 2], [1, 3, 0], [5, 2, 1], [4, 6, 3], [2, 0, 8]].forEach(([a, b, c]) => serie(E5, [a, b, c, a, b], c, [a, b]));
[[0, 3], [1, 2], [4, 1], [5, 6], [2, 7]].forEach(([a, b], i) => { const o = [8, 9, 0, 3, 1][i]; serie(E5, [a, a, b, a, a], b, [a, o]); });
[[3, 0], [2, 1], [6, 4], [1, 5]].forEach(([a, b], i) => { const o = [2, 8, 7, 0][i]; serie(E5, [a, b, b, a, b], b, [a, o]); });
COL.forEach((c, i) => poner(E4, 'formas', ['¿Qué globo es del mismo color que el de arriba?', 'Quin globus és del mateix color que el de dalt?', 'Zein globok du goikoaren kolore bera?', 'Que globo é da mesma cor ca o de arriba?'], [i, (i + 2) % 10, (i + 5) % 10].map(G), AQUI(G(i)), G(i)));
[[0, 'cont:1:manzana', 'rana', 'platano'], [3, 'rana', 'cerdo', 'zanahoria'], [2, 'platano', 'rana', 'elefante'], [6, 'cerdo', 'platano', 'cactus'], [4, 'zanahoria', 'cerdo', 'rana']].forEach(([c, ...l]) => poner(E4, 'formas', ['¿Qué dibujo es del mismo color que el globo de arriba?', 'Quin dibuix és del mateix color que el globus de dalt?', 'Zein marrazkik du goiko globoaren kolore bera?', 'Que debuxo é da mesma cor ca o globo de arriba?'], l, AQUI(l[0]), G(c)));
const FL = ['arriba', 'derecha', 'abajo', 'izquierda'].map(f => 'flecha:' + f);
FL.forEach((f, i) => poner(E4, 'formas', ['¿Qué flecha señala hacia el mismo lado que la de arriba?', 'Quina fletxa assenyala cap al mateix costat que la de dalt?', 'Zein geziak seinalatzen du goikoaren alde berera?', 'Que frecha sinala cara ao mesmo lado ca a de arriba?'], [f, FL[(i + 1) % 4], FL[(i + 2) % 4]], AQUI(f), f));
FL.forEach((f, i) => poner(E5, 'formas', ['¿Qué flecha señala hacia el lado contrario que la de arriba?', 'Quina fletxa assenyala cap al costat contrari que la de dalt?', 'Zein geziak seinalatzen du goikoaren kontrako aldera?', 'Que frecha sinala cara ao lado contrario ca a de arriba?'], [FL[(i + 2) % 4], f, FL[(i + 1) % 4]], AQUI(FL[(i + 2) % 4]), f));
const PO = ['dentro', 'fuera', 'encima', 'sobre', 'debajo', 'lado'].map(p => 'pos:' + p);
[0, 1, 2, 3, 4, 5].forEach(i => poner(E4, 'formas', ['¿En qué dibujo está la pelota igual que arriba?', 'En quin dibuix està la pilota igual que a dalt?', 'Zein marrazkitan dago pilota goian bezala?', 'En que debuxo está a pelota igual ca arriba?'], i < 3 ? [PO[i], PO[(i + 1) % 3], PO[(i + 2) % 3]] : [PO[i], PO[3 + (i - 2) % 3], PO[3 + (i - 1) % 3]], AQUI(PO[i]), PO[i]));
[1, 2, 3, 4, 5].forEach(n => poner(E4, 'formas', ['¿Qué torre es igual de alta que la de arriba?', 'Quina torre és igual d\'alta que la de dalt?', 'Zein dorre da goikoa bezain altua?', 'Que torre é igual de alta ca a de arriba?'], [n, ...lejos(n, 5)].map(i => 'torre:' + i), AQUI('torre:' + n), 'torre:' + n));
const CU = ['esfera', 'cubo', 'cono', 'cilindro', 'piramide'].map(c => 'cuerpo:' + c);
CU.forEach((c, i) => poner(E5, 'formas', ['¿Qué cuerpo es igual que el de arriba?', 'Quin cos és igual que el de dalt?', 'Zein gorputz da goikoaren berdina?', 'Que corpo é igual ca o de arriba?'], [c, ...dos(CU, i)], AQUI(c), c));
const HO = ['', 'la una', 'las dos', 'las tres', 'las cuatro', 'las cinco', 'las seis', 'las siete', 'las ocho', 'las nueve', 'las diez', 'las once', 'las doce'], HCA = ['', 'la una', 'les dues', 'les tres', 'les quatre', 'les cinc', 'les sis', 'les set', 'les vuit', 'les nou', 'les deu', 'les onze', 'les dotze'], HEU = ['', 'ordu bata', 'ordu biak', 'hirurak', 'laurak', 'bostak', 'seiak', 'zazpiak', 'zortziak', 'bederatziak', 'hamarrak', 'hamaikak', 'hamabiak'], HGL = ['', 'a unha', 'as dúas', 'as tres', 'as catro', 'as cinco', 'as seis', 'as sete', 'as oito', 'as nove', 'as dez', 'as once', 'as doce'];
[2, 4, 5, 7, 8, 9, 10, 1].forEach((h, i) => poner(E5, 'formas', [`¿Qué reloj marca ${HO[h]} en punto?`, `Quin rellotge marca ${HCA[h]} en punt?`, `Zein erlojuk markatzen ditu ${HEU[h]} puntuan?`, `Que reloxo marca ${HGL[h]} en punto?`], [h, (h + 3) % 12 + 1, (h + 6) % 12 + 1].map(x => `reloj:${x}:0`), ['La aguja pequeña señala la hora.', 'L\'agulla petita assenyala l\'hora.', 'Orratz txikiak ordua seinalatzen du.', 'A agulla pequena sinala a hora.']));
[[2, 7, 4], [5, 11, 8], [9, 3, 12], [12, 6, 2], [6, 1, 10], [11, 4, 7]].forEach(l => poner(E5, 'formas', ['¿Qué reloj marca la misma hora que el de arriba?', 'Quin rellotge marca la mateixa hora que el de dalt?', 'Zein erlojuk markatzen du goikoaren ordu bera?', 'Que reloxo marca a mesma hora ca o de arriba?'], l.map(h => `reloj:${h}:0`), ['Las agujas están en el mismo sitio.', 'Les agulles són al mateix lloc.', 'Orratzak leku berean daude.', 'As agullas están no mesmo sitio.'], `reloj:${l[0]}:0`));

// ---------- Animales y plantas, y cuerpo y día a día: «castellano | català | euskara | galego | la buena, otra, otra» ----------
const lista = (e, a, t) => t.trim().split('\n').forEach(l => { const p = l.split(' | '), k = p[4].split(' '); poner(e, a, p.slice(0, 4), k, /^Adivina/.test(p[0]) ? ES(k[0]) : AQUI(k[0])); });
const IGUAL = ['Mira el dibujo de arriba. ¿Cuál es igual?', 'Mira el dibuix de dalt. Quin és igual?', 'Begiratu goiko marrazkia. Zein da berdina?', 'Mira o debuxo de arriba. Cal é igual?'];
const PAREJA = ['Mira el dibujo de arriba. ¿Con cuál hace pareja?', 'Mira el dibuix de dalt. Amb quin fa parella?', 'Begiratu goiko marrazkia. Zeinekin egiten du bikotea?', 'Mira o debuxo de arriba. Con cal fai parella?'];
const pareja = (e, a, l) => l.trim().split(/\s*\n\s*/).forEach(s => { const [x, y, ...o] = s.split(' '), m = N(x), n = N(y); poner(e, a, PAREJA, [y, ...o], [`${may(m[0])} y ${n[0]} hacen pareja.`, `${may(m[1])} i ${n[1]} fan parella.`, `${may(m[2])} eta ${n[2]} bikotea dira.`, `${may(m[3])} e ${n[3]} fan parella.`], x); });
const AN = ['pato', 'serpiente', 'tortuga', 'abeja', 'leon', 'rana', 'pajaro', 'arana', 'elefante', 'caballo', 'mariposa', 'oveja', 'pez', 'cerdo'];
AN.forEach((k, i) => poner(E4, 'animales', IGUAL, [k, ...dos(AN, i)], AQUI(k), k));
pareja(E4, 'animales', `gallina huevo leche zanahoria
vaca leche huevo platano
flor abeja pez cerdo
pajaro arbol casa coche
pez ola arbol cama
caballo zanahoria helado huevo
arbol otono playa coche`);
lista(E4, 'animales', `
¿Quién tiene el cuello cubierto de melena? | Qui té una cabellera al voltant del cap? | Nork du adatsa buruaren inguruan? | Quen ten melena arredor da cabeza? | leon oveja rana
¿Qué animal puede dormir colgado de su tela? | Quin animal pot dormir penjat de la seva tela? | Zein animalia dago bere sarean zintzilik? | Que animal pode durmir colgado da súa tea? | arana vaca pato
¿Quién esconde la cabeza dentro de su caparazón? | Qui amaga el cap dins de la closca? | Nork ezkutatzen du burua oskolaren barruan? | Quen esconde a cabeza dentro da cuncha? | tortuga perro caballo
¿Qué animal es largo como una cuerda? | Quin animal és llarg com una corda? | Zein animalia da soka bat bezain luzea? | Que animal é longo coma unha corda? | serpiente cerdo gallina
¿A quién sacamos a pasear con correa? | A qui traiem a passejar amb corretja? | Nor ateratzen dugu paseatzera uhalarekin? | A quen sacamos a pasear con correa? | perro pez arana
¿Quién persigue a los ratones? | Qui persegueix els ratolins? | Nork harrapatzen ditu saguak? | Quen persegue os ratos? | gato oveja vaca
¿Quién nada en el estanque y tiene plumas? | Qui neda a l'estany i té plomes? | Nork egiten du igeri urmaelean eta ditu lumak? | Quen nada no estanque e ten plumas? | pato caballo leon
¿Quién come mucha hierba y dice «muuu»? | Qui menja molta herba i fa «muuu»? | Nork jaten du belar asko eta egiten du «muuu»? | Quen come moita herba e fai «muuu»? | vaca gato pez
¿Qué animal tiene las patas muy finas y teje? | Quin animal té les potes molt fines i teixeix? | Zein animaliak ditu hanka oso meheak eta ehuntzen du? | Que animal ten as patas moi finas e tece? | arana elefante cerdo
¿Quién lleva a una persona en su espalda? | Qui porta una persona a l'esquena? | Nork eramaten du pertsona bat bizkarrean? | Quen leva unha persoa no lombo? | caballo gallina abeja
¿Quién se posa en las flores sin hacer ruido? | Qui es posa a les flors sense fer soroll? | Nor jartzen da loreetan zaratarik egin gabe? | Quen pousa nas flores sen facer ruído? | mariposa leon perro
¿Qué hay en el bosque con tronco y ramas? | Què hi ha al bosc amb tronc i branques? | Zer dago basoan enborrarekin eta adarrekin? | Que hai no bosque con tronco e pólas? | arbol ola zapato
¿Qué tiene pétalos? | Què té pètals? | Zerk ditu petaloak? | Que ten pétalos? | flor seta llave
¿Quién sale de paseo con sus pollitos? | Qui surt a passejar amb els seus pollets? | Nor ateratzen da paseatzera bere txitekin? | Quen sae de paseo cos seus pitos? | gallina elefante pez
Adivina: soy blandita, doy lana y digo «beee». | Endevina: soc flonja, dono llana i faig «beee». | Asmatu: biguna naiz, artilea ematen dut eta «beee» egiten dut. | Adiviña: son branda, dou la e digo «beee». | oveja serpiente leon
Adivina: no tengo patas y me deslizo por la hierba. | Endevina: no tinc potes i llisco per l'herba. | Asmatu: ez dut hankarik eta belarretan irristatzen naiz. | Adiviña: non teño patas e esvaro pola herba. | serpiente perro pato
Adivina: tengo ocho patas y una red. | Endevina: tinc vuit potes i una xarxa. | Asmatu: zortzi hanka eta sare bat ditut. | Adiviña: teño oito patas e unha rede. | arana gato vaca
Adivina: tengo melena y todos me oyen rugir. | Endevina: tinc cabellera i tothom em sent rugir. | Asmatu: adatsa dut eta denek entzuten didate orroka. | Adiviña: teño melena e todos me oen ruxir. | leon pajaro oveja
Adivina: soy verde, pincho y casi no bebo agua. | Endevina: soc verd, punxo i gairebé no bec aigua. | Asmatu: berdea naiz, ziztatzen dut eta ia ez dut urik edaten. | Adiviña: son verde, pico e case non bebo auga. | cactus flor rana
Adivina: canto en la rama y tengo un nido. | Endevina: canto a la branca i tinc un niu. | Asmatu: adarrean abesten dut eta habia dut. | Adiviña: canto na póla e teño un niño. | pajaro pez cerdo`);
pareja(E5, 'animales', `abeja flor coche pelota
lluvia planta llave libro
sol planta cama lapiz
rana gota fuego vela
mariposa planta rueda silla`);
lista(E5, 'animales', `
¿Qué animal es un reptil? | Quin animal és un rèptil? | Zein animalia da narrastia? | Que animal é un réptil? | serpiente gallina cerdo
¿Qué animal es un anfibio, que vive en el agua y en la tierra? | Quin animal és un amfibi, que viu a l'aigua i a la terra? | Zein animalia da anfibioa, uretan eta lurrean bizi dena? | Que animal é un anfibio, que vive na auga e na terra? | rana perro pajaro
¿Qué animal respira debajo del agua? | Quin animal respira sota l'aigua? | Zein animaliak hartzen du arnasa ur azpian? | Que animal respira debaixo da auga? | pez gato caballo
¿Qué animal tiene cuernos? | Quin animal té banyes? | Zein animaliak ditu adarrak? | Que animal ten cornos? | vaca pato rana
¿Qué animal tiene garras y come carne? | Quin animal té urpes i menja carn? | Zein animaliak ditu atzaparrak eta jaten du haragia? | Que animal ten garras e come carne? | leon oveja caballo
¿Qué animal construye un nido con ramitas? | Quin animal construeix un niu amb branquetes? | Zein animaliak egiten du habia adartxoekin? | Que animal constrúe un niño con póliñas? | pajaro pez tortuga
¿Qué animal trabaja en equipo con una reina? | Quin animal treballa en equip amb una reina? | Zein animaliak egiten du lan taldean, erregina batekin? | Que animal traballa en equipo cunha raíña? | abeja leon gato
¿Qué animal tiene unas patas con membranas para nadar? | Quin animal té potes amb membranes per nedar? | Zein animaliak ditu mintzak hanketan igeri egiteko? | Que animal ten patas con membranas para nadar? | pato gallina cerdo
¿Qué animal puede vivir más de cien años? | Quin animal pot viure més de cent anys? | Zein animalia bizi daiteke ehun urte baino gehiago? | Que animal pode vivir máis de cen anos? | tortuga abeja gallina
¿Qué animal tiene alas y antes era una oruga? | Quin animal té ales i abans era una eruga? | Zein animaliak ditu hegoak eta lehen beldarra zen? | Que animal ten ás e antes era unha eiruga? | mariposa vaca rana
¿Qué animal es el más grande que camina por la tierra? | Quin animal és el més gran que camina per la terra? | Zein da lurrean dabilen animaliarik handiena? | Que animal é o máis grande que camiña pola terra? | elefante caballo leon
¿Cuándo se caen las hojas de muchos árboles? | Quan cauen les fulles de molts arbres? | Noiz erortzen dira zuhaitz askoren hostoak? | Cando caen as follas de moitas árbores? | otono playa nieve
¿Qué toma la planta por sus raíces? | Què pren la planta per les arrels? | Zer hartzen du landareak sustraietatik? | Que toma a planta polas súas raíces? | gota fuego pelota
¿Qué es la parte más vistosa de un rosal? | Quina és la part més vistosa d'un roser? | Zein da arrosa-landarearen zatirik ikusgarriena? | Cal é a parte máis rechamante dunha roseira? | flor seta rueda
¿Qué no es una planta ni un animal? Es un hongo. | Què no és una planta ni un animal? És un fong. | Zer ez da ez landarea ez animalia? Onddo bat da. | Que non é unha planta nin un animal? É un fungo. | seta flor pez
¿Dónde se posan muchos pájaros para dormir? | On es posen molts ocells per dormir? | Non jartzen dira txori asko lo egiteko? | Onde pousan moitos paxaros para durmir? | arbol ola fuego
¿Qué animal tiene antenas y hace miel? | Quin animal té antenes i fa mel? | Zein animaliak ditu antenak eta egiten du eztia? | Que animal ten antenas e fai mel? | abeja serpiente pez
¿Cuál de estos animales pone huevos? | Quin d'aquests animals pon ous? | Animalia hauetatik, zeinek jartzen ditu arrautzak? | Cal destes animais pon ovos? | serpiente vaca gato
¿Cuál de estos animales no pone huevos? | Quin d'aquests animals no pon ous? | Animalia hauetatik, zeinek ez du arrautzarik jartzen? | Cal destes animais non pon ovos? | perro gallina tortuga
¿Cuál de estos animales no tiene alas? | Quin d'aquests animals no té ales? | Animalia hauetatik, zeinek ez du hegorik? | Cal destes animais non ten ás? | tortuga pajaro mariposa
¿Cuál de estos animales no tiene pelo? | Quin d'aquests animals no té pèl? | Animalia hauetatik, zeinek ez du ilerik? | Cal destes animais non ten pelo? | pez gato leon
¿Cuál de estos animales no es de la granja? | Quin d'aquests animals no és de la granja? | Animalia hauetatik, zein ez da baserrikoa? | Cal destes animais non é da granxa? | elefante cerdo gallina
Adivina: llevo un traje de escamas y duermo con los ojos abiertos. | Endevina: porto un vestit d'escames i dormo amb els ulls oberts. | Asmatu: ezkatazko jantzia dut eta begiak zabalik lo egiten dut. | Adiviña: levo un traxe de escamas e durmo cos ollos abertos. | pez gato oveja
Adivina: trabajo de flor en flor y mi aguijón pincha. | Endevina: treballo de flor en flor i el meu fibló punxa. | Asmatu: lorez lore egiten dut lan eta nire eztenak ziztatzen du. | Adiviña: traballo de flor en flor e o meu aguillón pica. | abeja pato caballo
Adivina: fui renacuajo, ahora salto. | Endevina: vaig ser capgròs i ara salto. | Asmatu: zapaburua izan nintzen eta orain salto egiten dut. | Adiviña: fun cullarapo e agora salto. | rana pez gallina
Adivina: vivo en el fondo del bosque y llevo sombrero, pero no tengo cabeza. | Endevina: visc al bosc i porto barret, però no tinc cap. | Asmatu: basoan bizi naiz eta kapela daramat, baina ez dut bururik. | Adiviña: vivo no bosque e levo sombreiro, pero non teño cabeza. | seta arbol abeja
Adivina: viví hace millones de años y ahora estoy en los museos. | Endevina: vaig viure fa milions d'anys i ara soc als museus. | Asmatu: duela milioika urte bizi izan nintzen eta orain museoetan nago. | Adiviña: vivín hai millóns de anos e agora estou nos museos. | dino vaca perro
Adivina: mi mano es mi nariz y soy muy pesado. | Endevina: la meva mà és el meu nas i peso molt. | Asmatu: nire sudurra nire eskua da eta oso astuna naiz. | Adiviña: a miña man é o meu nariz e peso moito. | elefante mariposa rana`);
pareja(E4, 'cuerpo', `mano jabon tren sol
lluvia paraguas helado cama
nieve gorro helado flor
cama lunaLlena tren pelota
playa sol nieve gorro
colegio mochila cama vela
semaforo coche pan oveja
bici cascoBici helado libro
fuego bombero platano cama`);
lista(E4, 'cuerpo', `
¿Qué usas para dar una palmada? | Què fas servir per picar de mans? | Zer erabiltzen duzu txalo egiteko? | Que usas para dar unha palmada? | mano nariz oreja
¿Por dónde entra el aire cuando respiras? | Per on entra l'aire quan respires? | Nondik sartzen da airea arnasa hartzean? | Por onde entra o aire cando respiras? | nariz oreja mano
¿Qué cierras para dormir? | Què tanques per dormir? | Zer ixten duzu lo egiteko? | Que pechas para durmir? | ojo mano nariz
¿Dónde se ponen los pendientes? | On es posen les arracades? | Non jartzen dira belarritakoak? | Onde se poñen os pendentes? | oreja nariz ojo
¿De dónde salen las lágrimas? | D'on surten les llàgrimes? | Nondik ateratzen dira malkoak? | De onde saen as bágoas? | ojo oreja mano
¿Qué cara ponemos en una fiesta? | Quina cara fem en una festa? | Zer aurpegi jartzen dugu jai batean? | Que cara poñemos nunha festa? | emo:alegre emo:triste emo:miedo
He visto una araña muy grande de golpe. ¿Qué cara pongo? | He vist una aranya molt grossa de cop. Quina cara faig? | Armiarma handi bat ikusi dut bat-batean. Zer aurpegi jartzen dut? | Vin unha araña moi grande de golpe. Que cara poño? | emo:miedo emo:alegre emo:enfadado
Mi hermano me ha tirado la torre. ¿Qué cara pongo? | El meu germà m'ha tirat la torre. Quina cara faig? | Nire anaiak dorrea bota dit. Zer aurpegi jartzen dut? | Meu irmán tiroume a torre. Que cara poño? | emo:enfadado emo:alegre emo:miedo
Hemos perdido el globo y se ha ido volando. ¿Qué cara pongo? | Hem perdut el globus i se n'ha anat volant. Quina cara faig? | Globoa galdu dugu eta hegan joan da. Zer aurpegi jartzen dut? | Perdemos o globo e marchou voando. Que cara poño? | emo:triste emo:alegre emo:enfadado
¿Qué comida se unta con mantequilla? | Quin menjar s'unta amb mantega? | Zein janari igurzten da gurinarekin? | Que comida se unta con manteiga? | pan platano helado
¿Qué es naranja y se come crudo o en puré? | Què és taronja i es menja cru o en puré? | Zer da laranja eta jaten da gordinik edo purean? | Que é laranxa e se come cru ou en puré? | zanahoria leche huevo
¿Qué se bebe en un vaso por la mañana y es blanco? | Què es beu en un got al matí i és blanc? | Zer edaten da edalontzian goizean eta zuria da? | Que se bebe nun vaso pola mañá e é branco? | leche pan zanahoria
¿Dónde comes con tu familia? | On menges amb la teva família? | Non jaten duzu zure familiarekin? | Onde comes coa túa familia? | mesa cama playa
¿Qué te pones para no tener frío en la cabeza? | Què et poses per no tenir fred al cap? | Zer jartzen duzu buruan hotzik ez izateko? | Que pos para non ter frío na cabeza? | gorro zapato mochila
¿Con qué haces espuma en la bañera? | Amb què fas escuma a la banyera? | Zerekin egiten duzu aparra bainuontzian? | Con que fas escuma na bañeira? | jabon pan libro
¿Qué lees antes de dormir? | Què llegeixes abans de dormir? | Zer irakurtzen duzu lo egin aurretik? | Que les antes de durmir? | libro zapato rueda
¿Qué enciendes si la habitación está oscura? | Què encens si l'habitació és fosca? | Zer pizten duzu gela ilun badago? | Que acendes se o cuarto está escuro? | bombilla gota gorro
¿Quién cuida de ti y es la madre de mamá? | Qui és la mare de la mare? | Nor da amaren ama? | Quen é a nai de mamá? | abuela bebe bombero
¿Quién lleva pañales? | Qui porta bolquers? | Nork daramatza pixoihalak? | Quen leva cueiros? | bebe abuela bombero
¿Qué da mucho calor y puede quemarnos? | Què fa molta calor i ens pot cremar? | Zerk ematen du bero handia eta erre gaitzake? | Que dá moita calor e pode queimarnos? | fuego pelota flor
¿Qué pincha o corta y se usa con cuidado? | Què talla i es fa servir amb compte? | Zerk mozten du eta kontuz erabiltzen da? | Que corta e se usa con coidado? | tijeras pelota gorro
¿Adónde vas a jugar con la arena? | On vas a jugar amb la sorra? | Nora zoaz hondarrarekin jolastera? | Onde vas xogar coa area? | playa hospital cama
¿Qué nos moja cuando vamos por la calle? | Què ens mulla quan anem pel carrer? | Zerk bustitzen gaitu kalean goazenean? | Que nos molla cando imos pola rúa? | lluvia sol bombilla
¿Dónde guardas el bocadillo para el cole? | On guardes l'entrepà per a l'escola? | Non gordetzen duzu ogitartekoa eskolarako? | Onde gardas o bocadillo para o cole? | mochila zapato cama`);
pareja(E5, 'cuerpo', `ojo libro jabon zapato
oreja campana helado flor
nariz flor llave rueda
tractor zanahoria carta corona
castillo corona movil bici
bombilla vela pan zapato
casa llave pez nieve
huevo gallina leon pez
pan mesa ola nieve`);
lista(E5, 'cuerpo', `
¿Qué parte del cuerpo te ayuda a saber de dónde viene un ruido? | Quina part del cos t'ajuda a saber d'on ve un soroll? | Gorputzeko zein atalek laguntzen dizu zarata nondik datorren jakiten? | Que parte do corpo che axuda a saber de onde vén un ruído? | oreja mano nariz
¿Con qué parte del cuerpo saludas y escribes? | Amb quina part del cos saludes i escrius? | Gorputzeko zein atalekin agurtzen eta idazten duzu? | Con que parte do corpo saúdas e escribes? | mano ojo oreja
Estás resfriado. ¿Qué parte se tapona? | Estàs refredat. Quina part es tapa? | Hotzeria duzu. Zer atal ixten zaizu? | Estás arrefriado. Que parte se atasca? | nariz mano ojo
¿Qué parte del cuerpo usa gafas para ver mejor? | Quina part del cos fa servir ulleres per veure-hi millor? | Gorputzeko zein atalek erabiltzen ditu betaurrekoak hobeto ikusteko? | Que parte do corpo usa lentes para ver mellor? | ojo nariz oreja
He aprendido a montar en bici sin ayuda. ¿Qué cara pongo? | He après a anar en bici sense ajuda. Quina cara faig? | Laguntzarik gabe bizikletan ibiltzen ikasi dut. Zer aurpegi jartzen dut? | Aprendín a montar en bici sen axuda. Que cara poño? | emo:alegre emo:triste emo:miedo
Se ha puesto enfermo mi perro. ¿Qué cara pongo? | El meu gos s'ha posat malalt. Quina cara faig? | Nire txakurra gaixotu da. Zer aurpegi jartzen dut? | O meu can púxose enfermo. Que cara poño? | emo:triste emo:alegre emo:enfadado
Hay una tormenta con muchos truenos. ¿Qué cara puedo poner? | Hi ha una tempesta amb molts trons. Quina cara puc fer? | Trumoi handiko ekaitza dago. Zer aurpegi jar dezaket? | Hai unha tormenta con moitos tronos. Que cara podo poñer? | emo:miedo emo:alegre emo:enfadado
Alguien se cuela en la fila del tobogán. ¿Qué cara pongo? | Algú es cola a la fila del tobogan. Quina cara faig? | Norbait txirristako ilaran sartu da. Zer aurpegi jartzen dut? | Alguén cóase na fila do tobogán. Que cara poño? | emo:enfadado emo:alegre emo:miedo
¿Adónde vas por la noche después de cepillarte los dientes? | On vas a la nit després de raspallar-te les dents? | Nora zoaz gauean hortzak garbitu ondoren? | Onde vas pola noite despois de cepillar os dentes? | cama colegio playa
¿Qué usas para tener las manos limpias antes de comer? | Què fas servir per tenir les mans netes abans de menjar? | Zer erabiltzen duzu jan aurretik eskuak garbi izateko? | Que usas para ter as mans limpas antes de comer? | jabon cama libro
¿Qué desayuno es más sano? | Quin esmorzar és més sa? | Zein gosari da osasuntsuena? | Que almorzo é máis san? | pan helado jabon
¿Qué alimento crece en un árbol? | Quin aliment creix en un arbre? | Zein janari hazten da zuhaitzean? | Que alimento medra nunha árbore? | cont:1:manzana zanahoria huevo
¿Qué alimento crece debajo de la tierra? | Quin aliment creix sota terra? | Zein janari hazten da lur azpian? | Que alimento medra debaixo da terra? | zanahoria platano leche
¿Qué se hace con harina en el horno? | Què es fa amb farina al forn? | Zer egiten da irinarekin labean? | Que se fai con fariña no forno? | pan leche platano
¿Qué llevas puesto si sales con nieve? | Què portes posat si surts amb neu? | Zer daramazu jantzita elurrarekin irteten bazara? | Que levas posto se saes con neve? | gorro camiseta paraguas
¿Qué no puedes olvidar si vas a pasear bajo la lluvia? | Què no pots oblidar si vas a passejar sota la pluja? | Zer ezin duzu ahaztu euripean paseatzera bazoaz? | Que non podes esquecer se vas pasear baixo a chuvia? | paraguas pelota vela
El semáforo de los peatones está en rojo. ¿Qué globo es de ese color? | El semàfor dels vianants està en vermell. Quin globus és d'aquest color? | Oinezkoen semaforoa gorri dago. Zein globo da kolore horretakoa? | O semáforo dos peóns está en vermello. Que globo é desa cor? | globo:#d6263b globo:#38b35a globo:#1f56c9
El semáforo nos deja pasar. ¿Qué globo es de ese color? | El semàfor ens deixa passar. Quin globus és d'aquest color? | Semaforoak pasatzen uzten digu. Zein globo da kolore horretakoa? | O semáforo déixanos pasar. Que globo é desa cor? | globo:#38b35a globo:#d6263b globo:#7a4a22
¿Qué puedes coger prestado en la biblioteca? | Què pots agafar en préstec a la biblioteca? | Zer har dezakezu maileguan liburutegian? | Que podes coller prestado na biblioteca? | libro pez rueda
¿Quién llega con una manguera? | Qui arriba amb una mànega? | Nor dator mangera batekin? | Quen chega cunha mangueira? | bombero abuela bebe
¿Qué vehículo usa quien cultiva el campo? | Quin vehicle fa servir qui conrea el camp? | Zein ibilgailu erabiltzen du lurra lantzen duenak? | Que vehículo usa quen cultiva o campo? | tractor avion velero
¿Qué vehículo navega con el viento? | Quin vehicle navega amb el vent? | Zein ibilgailuk nabigatzen du haizearekin? | Que vehículo navega co vento? | velero tren tractor
¿Qué vehículo lleva vagones? | Quin vehicle porta vagons? | Zein ibilgailuk ditu bagoiak? | Que vehículo leva vagóns? | tren coche bici
¿Qué vehículo no contamina y mueves con las piernas? | Quin vehicle no contamina i el mous amb les cames? | Zein ibilgailuk ez du kutsatzen eta hankekin mugitzen duzu? | Que vehículo non contamina e móvelo coas pernas? | bici autobus avion
¿A qué contenedor va una lata de atún? | A quin contenidor va una llauna de tonyina? | Zein edukiontzitara doa atun lata bat? | A que colector vai unha lata de atún? | contenedor:amarillo contenedor:azul contenedor:verde
¿A qué contenedor va un periódico viejo? | A quin contenidor va un diari vell? | Zein edukiontzitara doa egunkari zahar bat? | A que colector vai un xornal vello? | contenedor:azul contenedor:amarillo contenedor:verde
¿A qué contenedor va la piel del plátano? | A quin contenidor va la pell del plàtan? | Zein edukiontzitara doa platano azala? | A que colector vai a pel do plátano? | contenedor:marron contenedor:azul contenedor:verde
¿Qué dibujo es de primavera? | Quin dibuix és de la primavera? | Zein marrazki da udaberrikoa? | Que debuxo é da primavera? | flor nieve otono`);

// ---------- Inglés: «inglés | castellano | català | euskara | galego | dibujos» ----------
const ingles = (e, t) => t.trim().split('\n').forEach(l => { const [en, es, ca, eu, gl, k] = l.split(' | '); poner(e, 'ingles', `Toca «${en}»`, k.split(' '), [`«${en}» significa ${es}.`, `«${en}» vol dir ${ca}.`, `«${en}»: ${eu}.`, `«${en}» significa ${gl}.`], null, { en }); });
const EN = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'], ENP = { manzana: ['apple', 'apples'], pez: ['fish', 'fish'], flor: ['flower', 'flowers'], estrella: ['star', 'stars'] };
const contados = (e, l) => l.forEach(([n, c]) => { const k = (e === E4 ? 'varios' : 'grupo') + `:${n}:${c}`, en = `${EN[n]} ${ENP[c][+(n > 1)]}`, d = N(k); poner(e, 'ingles', `Toca «${en}»`, [n, ...lejos(n, e === E4 ? 6 : 10)].map(i => k.replace(n, i)), [`«${en}» significa ${d[0]}.`, `«${en}» vol dir ${d[1]}.`, `«${en}»: ${d[2]}.`, `«${en}» significa ${d[3]}.`], null, { en }); });
contados(E4, [[1, 'pez'], [2, 'estrella'], [3, 'manzana'], [4, 'flor'], [5, 'pez'], [1, 'flor'], [2, 'pez'], [3, 'estrella'], [4, 'manzana'], [5, 'flor'], [6, 'pez'], [2, 'manzana'], [3, 'flor'], [4, 'estrella']]);
contados(E5, [[8, 'estrella'], [9, 'manzana'], [6, 'pez'], [8, 'flor'], [9, 'pez'], [10, 'estrella'], [7, 'pez'], [8, 'manzana'], [9, 'flor'], [10, 'manzana'], [7, 'flor'], [6, 'flor']]);
['Red', 'Blue', 'Yellow', 'Green', 'Orange', 'Purple', 'Pink', 'Brown', 'Black', 'White'].forEach((c, i) => { const d = N(G(i)), en = `The ${c.toLowerCase()} balloon`; poner(E4, 'ingles', `Toca «${en}»`, [i, (i + 3) % 10, (i + 6) % 10].map(G), [`«${en}» significa ${d[0]}.`, `«${en}» vol dir ${d[1]}.`, `«${en}»: ${d[2]}.`, `«${en}» significa ${d[3]}.`], null, { en }); });
ingles(E4, `
Mushroom | la seta | el bolet | perretxikoa | o cogomelo | seta flor arbol
Mountain | la montaña | la muntanya | mendia | a montaña | montana playa casa
Letter | la carta | la carta | gutuna | a carta | carta libro llave
Crown | la corona | la corona | koroa | a coroa | corona gorro zapato
Candle | la vela | l'espelma | kandela | a vela | vela lapiz bombilla
Fire | el fuego | el foc | sua | o lume | fuego lluvia nieve
Soap | el jabón | el sabó | xaboia | o xabón | jabon pan huevo
Heart | el corazón | el cor | bihotza | o corazón | latido ojo mano
Phone | el teléfono | el telèfon | telefonoa | o teléfono | movil libro llave
Hospital | el hospital | l'hospital | ospitalea | o hospital | hospital castillo casa
Clock | el reloj | el rellotge | erlojua | o reloxo | reloj:3:0 rueda pelota
Wheel | la rueda | la roda | gurpila | a roda | rueda mesa silla
Star | la estrella | l'estrella | izarra | a estrela | varios:1:estrella sol lunaLlena
Traffic light | el semáforo | el semàfor | semaforoa | o semáforo | semaforo coche bici
Toothbrush | el cepillo de dientes | el raspall de dents | hortzetako eskuila | o cepillo de dentes | cepillo lapiz tijeras
Turtle | la tortuga | la tortuga | dortoka | a tartaruga | tortuga rana pez
Good morning | buenos días | bon dia | egun on | bos días | sol lunaLlena vela
Good night | buenas noches | bona nit | gabon | boas noites | lunaLlena sol playa`);
ingles(E5, `
I have a long trunk | tengo una trompa larga | tinc una trompa llarga | tronpa luzea dut | teño unha trompa longa | elefante leon gato
I have eight legs | tengo ocho patas | tinc vuit potes | zortzi hanka ditut | teño oito patas | arana perro pato
I have wings | tengo alas | tinc ales | hegoak ditut | teño ás | mariposa perro pez
I live in the sea | vivo en el mar | visc al mar | itsasoan bizi naiz | vivo no mar | pez gallina leon
I live on a farm | vivo en una granja | visc en una granja | baserri batean bizi naiz | vivo nunha granxa | vaca leon dino
I make honey | hago miel | faig mel | eztia egiten dut | fago mel | abeja arana oveja
I roar | rujo | rugeixo | orroa egiten dut | ruxo | leon oveja pato
I am slow | soy lento | soc lent | motela naiz | son lento | tortuga caballo leon
I am very big | soy muy grande | soc molt gran | oso handia naiz | son moi grande | elefante abeja rana
Drink your milk | bébete la leche | beu-te la llet | edan esnea | bebe o leite | leche pan huevo
Eat your carrot | cómete la zanahoria | menja't la pastanaga | jan azenarioa | come a cenoria | zanahoria leche helado
Ride your bike | monta en bici | vés en bici | ibili bizikletan | monta en bici | bici coche tren
Turn on the light | enciende la luz | encén el llum | piztu argia | acende a luz | bombilla campana libro
Blow out the candle | sopla la vela | bufa l'espelma | itzali kandela | sopra a vela | vela bombilla fuego
Cut the paper | corta el papel | talla el paper | moztu papera | corta o papel | tijeras lapiz libro
Draw a picture | haz un dibujo | fes un dibuix | egin marrazki bat | fai un debuxo | lapiz tijeras jabon
Sit on the chair | siéntate en la silla | seu a la cadira | eseri aulkian | senta na cadeira | silla cama mesa
Ring the bell | toca la campana | toca la campana | jo kanpaia | toca a campá | campana tambor guitarra
Play the drum | toca el tambor | toca el tambor | jo danborra | toca o tambor | tambor guitarra campana
Touch your eye | tócate el ojo | toca't l'ull | ukitu begia | toca o ollo | ojo oreja nariz
Show me your hand | enséñame la mano | ensenya'm la mà | erakutsi eskua | ensíname a man | mano ojo nariz
Next to the table | al lado de la mesa | al costat de la taula | mahaiaren ondoan | ao lado da mesa | pos:lado pos:sobre pos:debajo
Out of the box | fuera de la caja | fora de la caixa | kutxatik kanpo | fóra da caixa | pos:fuera pos:dentro pos:encima
An empty glass | un vaso vacío | un got buit | edalontzi huts bat | un vaso baleiro | vasoVacio vasoLleno vasoMedio
A full glass | un vaso lleno | un got ple | edalontzi bete bat | un vaso cheo | vasoLleno vasoVacio vasoMedio
It's three o'clock | son las tres en punto | són les tres en punt | hirurak dira | son as tres en punto | reloj:3:0 reloj:8:0 reloj:6:0
It's six o'clock | son las seis en punto | són les sis en punt | seiak dira | son as seis en punto | reloj:6:0 reloj:10:0 reloj:2:0
Sphere | esfera | esfera | esfera | esfera | cuerpo:esfera cuerpo:cubo cuerpo:cono
Cube | cubo | cub | kuboa | cubo | cuerpo:cubo cuerpo:esfera cuerpo:cilindro`);

// ---------- Palabras y letras (solo en castellano, porque enseñan a leer en castellano) ----------
const es = nombrar;
['silla', 'cama', 'mesa', 'pan', 'zapato', 'lapiz', 'llave', 'sol', 'vela', 'campana', 'avion', 'autobus', 'paraguas', 'helado', 'platano', 'huevo', 'corona', 'colegio', 'playa', 'semaforo', 'pelota', 'gorro', 'molino', 'rueda'].forEach((k, i, l) => poner(E4, 'palabras', `¿Dónde está ${es(k)}?`, [k, ...dos(l, i)], `¡Aquí está ${es(k)}!`));
[['ca-sa', 'casa'], ['ca-ba-llo', 'caballo'], ['ra-na', 'rana'], ['plá-ta-no', 'platano'], ['tor-tu-ga', 'tortuga'], ['ca-mi-se-ta', 'camiseta'], ['za-na-ho-ria', 'zanahoria'], ['co-che', 'coche'], ['li-bro', 'libro'], ['bi-ci', 'bici'], ['man-za-na', 'cont:1:manzana'], ['cam-pa-na', 'campana'], ['ár-bol', 'arbol'], ['pe-rro', 'perro'], ['gui-ta-rra', 'guitarra']].forEach(([s, k], i, l) => poner(E4, 'palabras', `Escucha: ${s}. ¿Qué dibujo es?`, [k, ...dos(l.map(x => x[1]), i)], `${may(s)}: ${es(k)}.`));
[['boca', 'bici', 'sol', 'gato'], ['dedo', 'dino', 'rana', 'mesa'], ['gallo', 'gato', 'pez', 'sol'], ['lobo', 'libro', 'tren', 'casa'], ['nube', 'nariz', 'pan', 'coche'], ['rata', 'rana', 'mano', 'flor'], ['vino', 'vaca', 'tren', 'pez'], ['tela', 'tambor', 'casa', 'rana']].forEach(([p, ...k]) => poner(E4, 'palabras', `¿Qué palabra empieza igual que «${p}»?`, k, `${may(p)} y ${es(k[0]).replace(/^\S+ /, '')} empiezan igual.`));
[['jabón', 'avion', 'casa', 'pez'], ['maleta', 'camiseta', 'sol', 'gato'], ['tambor', 'flor', 'mesa', 'rana'], ['martillo', 'castillo', 'vaca', 'tren'], ['rosa', 'mariposa', 'pan', 'coche']].forEach(([p, ...k]) => poner(E4, 'palabras', `¿Qué palabra termina igual que «${p}»?`, k, `${may(p)} y ${es(k[0]).replace(/^\S+ /, '')} terminan igual.`));
const L = (b, ...o) => [b, ...o].map(x => 'letra:' + x);
[['casa', 'C', 'P', 'S'], ['gato', 'G', 'M', 'T'], ['vaca', 'V', 'L', 'N'], ['flor', 'F', 'S', 'P'], ['nariz', 'N', 'T', 'L'], ['zapato', 'Z', 'P', 'M'], ['bici', 'B', 'S', 'F'], ['jabón', 'J', 'N', 'T'], ['sol', 'S', 'L', 'R'], ['pato', 'P', 'T', 'F'], ['lápiz', 'L', 'P', 'V'], ['tren', 'T', 'N', 'M'], ['mano', 'M', 'N', 'P'], ['dinosaurio', 'D', 'S', 'R']].forEach(([p, ...l]) => poner(E5, 'palabras', `¿Con qué letra empieza «${p}»?`, L(...l), `${may(p)} empieza por ${l[0]}.`));
[['elefante', 'E', 'A', 'O'], ['uña', 'U', 'I', 'A'], ['iglesia', 'I', 'E', 'O'], ['oso', 'O', 'U', 'E'], ['abuela', 'A', 'E', 'I']].forEach(([p, ...l]) => poner(E5, 'palabras', `¿Con qué vocal empieza «${p}»?`, L(...l), `${may(p)} empieza por ${l[0]}.`));
[['gato', 'O', 'A', 'E'], ['mesa', 'A', 'O', 'I'], ['coche', 'E', 'O', 'U'], ['rana', 'A', 'E', 'O'], ['bici', 'I', 'A', 'U'], ['libro', 'O', 'I', 'A']].forEach(([p, ...l]) => poner(E5, 'palabras', `¿Con qué vocal termina «${p}»?`, L(...l), `${may(p)} termina en ${l[0]}.`));
const PA = { casa: 'CASA', mesa: 'MESA', pato: 'PATO', rana: 'RANA', tren: 'TREN', flor: 'FLOR', vaca: 'VACA', cama: 'CAMA', pez: 'PEZ', libro: 'LIBRO', silla: 'SILLA', coche: 'COCHE' }, CL = Object.keys(PA);
CL.forEach((k, i) => poner(E5, 'palabras', `¿Dónde pone «${k}»?`, [k, ...dos(CL, i)].map(x => 'palabra:' + PA[x]), `Aquí pone ${k}.`, k));
CL.forEach((k, i) => poner(E5, 'palabras', 'Lee la palabra de arriba. ¿Qué dibujo es?', [k, ...dos(CL, i + 2).map(x => x === k ? CL[(i + 7) % 12] : x)], `Pone ${k}.`, 'palabra:' + PA[k]));
[['pez', 1], ['me-sa', 2], ['ca-ba-llo', 3], ['e-le-fan-te', 4], ['tren', 1], ['li-bro', 2], ['cam-pa-na', 3], ['ca-mi-se-ta', 4], ['pan', 1], ['ra-na', 2], ['ga-lli-na', 3]].forEach(([s, n]) => poner(E5, 'palabras', `Da palmadas: ${s}. ¿Cuántas son? Toca el número.`, [n, ...lejos(n, 4)].map(i => 'num:' + i), `${may(s)}: ${['', 'una palmada', 'dos palmadas', 'tres palmadas', 'cuatro palmadas'][n]}.`));

fs.writeFileSync(raiz + 'bancos/banco-mas-infantil2.js', '// Archivo generado con herramientas/infantil2.js. No editar a mano.\n' + Object.entries(B).map(([e, b]) => `ampliar('${e}', {\n${Object.entries(b).map(([a, q]) => `${a}: [[\n${q.map(x => JSON.stringify(x)).join(',\n')}\n]]`).join(',\n')}\n});\n`).join(''));
fs.writeFileSync(raiz + 'idiomas/infantil2.txt', '// Generado con herramientas/infantil2.js: castellano | català | euskara | galego\n' + [...T.values()].map(t => t.join(' | ')).join('\n') + '\n');
for (const e in B) console.log(e, Object.entries(B[e]).map(([a, q]) => a + ' +' + q.length).join(' · '));
