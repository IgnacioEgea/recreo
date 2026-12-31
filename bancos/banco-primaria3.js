// Tercera tanda, solo para el nivel de 6 a 8 años: todas las preguntas llevan dibujos. Primer ciclo de Primaria, ver CURRICULO.md.
ampliar('primaria', {
lengua: [[
  ['¿Qué dibujo empieza por la letra «P»?', 0, 'Pelota empieza por P.', { imgs: ['pelota', 'vaca', 'silla', 'tren'] }],
  ['¿Qué dibujo rima con «rodilla»?', 0, 'Rodilla y silla terminan en -illa.', { imgs: ['silla', 'cama', 'llave', 'coche'] }],
  ['¿Qué letra falta? «___una»', ['L', 'T', 'P', 'S'], 'L-una. ¡La Luna!', { img: 'lunaLlena' }],
  ['¿Cómo se escribe este animal?', ['Vaca', 'Vaka', 'Faca', 'Baqa'], 'Vaca se escribe con V y con C.', { img: 'vaca' }],
  ['¿Qué dibujo se dice con una sola sílaba?', 0, 'Pan se dice de un golpe. Me-sa tiene dos.', { imgs: ['pan', 'mesa', 'pelota', 'mochila'] }],
  ['¿Qué dibujo tiene tres sílabas?', 0, 'Za-pa-to: tres palmadas.', { imgs: ['zapato', 'tren', 'mesa', 'cama'] }],
  ['¿Cómo está esta cara?', ['Triste', 'Contenta', 'Enfadada', 'Dormida'], 'Tiene una lágrima y la boca hacia abajo.', { img: 'emo:triste' }],
  ['Lee: «la llave». ¿Qué dibujo es?', 0, 'La llave abre la puerta.', { imgs: ['llave', 'lapiz', 'vela', 'leche'] }],
  ['Escribo con el ___.', ['lápiz', 'zapato', 'pan', 'gorro'], 'El lápiz sirve para escribir y dibujar.', { img: 'lapiz' }],
  ['¿Qué dibujo empieza igual que «casa»?', 0, 'Ca-sa y ca-ma empiezan por «ca».', { imgs: ['cama', 'mesa', 'oveja', 'tren'] }]
]],
ingles: [[
  ['¿Cuál es «the car»?', 0, '«Car» es coche.', { imgs: ['coche', 'tren', 'bici', 'velero'], en: 'The car' }],
  ['¿Cuál es «the duck»?', 0, '«Duck» es pato.', { imgs: ['pato', 'oveja', 'vaca', 'leon'], en: 'The duck' }],
  ['¿Cuál es «the bed»?', 0, '«Bed» es cama.', { imgs: ['cama', 'silla', 'mesa', 'casa'], en: 'The bed' }],
  ['What is this?', ['A ball', 'A bed', 'A chair', 'A pencil'], '«Ball» es pelota.', { img: 'pelota', en: 'What is this?' }],
  ['¿Cuál es «the milk»?', 0, '«Milk» es leche.', { imgs: ['leche', 'pan', 'platano', 'zanahoria'], en: 'The milk' }],
  ['¿Cuál es «the eye»?', 0, '«Eye» es ojo.', { imgs: ['ojo', 'oreja', 'mano', 'nariz'], en: 'The eye' }],
  ['«He is ___.»', ['happy', 'sad', 'angry', 'tired'], '«Happy» es contento o feliz.', { img: 'emo:alegre' }],
  ['¿Cuál es «the T-shirt»?', 0, '«T-shirt» es camiseta.', { imgs: ['camiseta', 'gorro', 'zapato', 'mochila'], en: 'The T-shirt' }],
  ['¿Cuál es «the snowman»?', 0, '«Snow» es nieve: «snowman» es muñeco de nieve.', { imgs: ['nieve', 'sol', 'lluvia', 'playa'], en: 'The snowman' }],
  ['What animal is this?', ['A lion', 'A cow', 'A sheep', 'A duck'], '«Lion» es león.', { img: 'leon', en: 'What animal is this?' }]
]],
mates: [[
  ['¿Dónde hay más manzanas?', 0, 'Hay 6. En los otros dibujos hay 4, 3 y 2.', { imgs: ['cont:6:manzana', 'cont:4:manzana', 'cont:3:manzana', 'cont:2:manzana'] }],
  ['¿Cuánto dinero hay?', ['5 €', '3 €', '4 €', '6 €'], '2 + 2 + 1 = 5 euros.', { img: 'moneda:2:2:1' }],
  ['Un cuento cuesta 10 €. ¿Qué billete das para pagar justo?', 0, 'El billete de 10 euros.', { imgs: ['billete:10', 'billete:5', 'billete:20', 'billete:50'] }],
  ['¿Cuál es un cuadrado?', 0, 'El cuadrado tiene 4 lados iguales.', { imgs: ['fig:4', 'fig:3', 'fig:0', 'fig:5'] }],
  ['¿Qué reloj marca las 4 en punto?', 0, 'La aguja corta señala el 4 y la larga, el 12.', { imgs: ['reloj:4:0', 'reloj:8:0', 'reloj:10:0', 'reloj:6:0'] }],
  ['¿Cuántos puntos hay en total?', ['8', '7', '9', '53'], '5 puntos y 3 puntos: 5 + 3 = 8.', { img: 'domino:5:3' }],
  ['¿Qué lápiz es el más largo?', ['El azul', 'El rojo', 'El verde', 'El amarillo'], 'La punta del azul llega más lejos.', { img: 'lapices' }],
  ['¿Qué objeto tiene forma de esfera?', 0, 'Una esfera es redonda por todas partes, como una pelota.', { imgs: ['pelota', 'libro', 'mesa', 'camiseta'] }],
  ['Cada barra tiene 10 cubos. ¿Cuántos cubos hay?', ['24', '42', '6', '20'], '2 barras son 20, y 4 cubos sueltos: 24.', { img: 'bloques:2:4' }],
  ['¿Qué animal pesa más?', 0, 'Un elefante pesa miles de kilos.', { imgs: ['elefante', 'gato', 'abeja', 'pato'] }]
]],
naturales: [[
  ['¿Qué animal nos da leche?', 0, 'La vaca es un mamífero: da leche a su ternero.', { imgs: ['vaca', 'pato', 'abeja', 'tortuga'] }],
  ['¿Qué animal hace la miel?', 0, 'Las abejas la hacen con el néctar de las flores.', { imgs: ['abeja', 'arana', 'mariposa', 'pajaro'] }],
  ['¿Con qué vemos?', 0, 'Vemos con los ojos. El sentido se llama vista.', { imgs: ['ojo', 'oreja', 'mano', 'nariz'] }],
  ['¿Qué animal es salvaje?', 0, 'El león vive libre en la sabana. Los otros viven con las personas.', { imgs: ['leon', 'perro', 'vaca', 'oveja'] }],
  ['¿Qué animal tiene caparazón?', 0, 'El caparazón protege a la tortuga.', { imgs: ['tortuga', 'rana', 'gato', 'pez'] }],
  ['¿Cuál es una fruta?', 0, 'El plátano es una fruta. La zanahoria es una verdura.', { imgs: ['platano', 'pan', 'leche', 'zanahoria'] }],
  ['¿Qué se derrite si lo dejas al sol?', 0, 'El calor convierte el helado en líquido.', { imgs: ['helado', 'llave', 'zapato', 'tijeras'] }],
  ['¿A qué contenedor va un tarro de vidrio?', 0, 'En España, el vidrio va al contenedor verde.', { imgs: ['contenedor:verde', 'contenedor:amarillo', 'contenedor:azul', 'contenedor:marron'] }],
  ['¿Cuántas patas tiene la araña?', ['8', '6', '4', '10'], 'Las arañas tienen 8. Los insectos, como la abeja, tienen 6.', { img: 'arana' }],
  ['¿Qué necesita electricidad para dar luz?', 0, 'La bombilla funciona con electricidad.', { imgs: ['bombilla', 'vela', 'sol', 'fuego'] }]
]],
geografia: [[
  ['¿Qué transporte va por raíles?', 0, 'El tren circula por las vías.', { imgs: ['tren', 'coche', 'bici', 'avion'] }],
  ['¿Qué transporte se mueve con pedales?', 0, 'La bici no gasta gasolina ni echa humo.', { imgs: ['bici', 'coche', 'tren', 'autobus'] }],
  ['¿Dónde aprendes con tu maestra o tu maestro?', 0, 'En el colegio.', { imgs: ['colegio', 'hospital', 'castillo', 'playa'] }],
  ['¿Dónde te cuidan si te rompes un brazo?', 0, 'En el hospital trabajan médicas, enfermeros y muchas personas más.', { imgs: ['hospital', 'colegio', 'teatro', 'montana'] }],
  ['¿Qué vehículo ayuda en el campo?', 0, 'El tractor sirve para labrar la tierra.', { imgs: ['tractor', 'autobus', 'tren', 'velero'] }],
  ['¿Qué te pones en la cabeza cuando hace frío?', 0, 'Un gorro de lana abriga.', { imgs: ['gorro', 'camiseta', 'zapato', 'mochila'] }],
  ['¿En qué dibujo es invierno?', 0, 'Hay nieve y hace mucho frío.', { imgs: ['nieve', 'playa', 'otono', 'flor'] }],
  ['¿Qué tiempo hace?', ['Llueve', 'Nieva', 'Hace sol', 'Hay niebla'], 'Caen gotas de la nube.', { img: 'lluvia' }],
  ['¿De quién es este casco?', ['De un bombero', 'De un cocinero', 'De una pintora', 'De un cartero'], 'Protege la cabeza del fuego y de los golpes.', { img: 'bombero' }],
  ['¿En qué habitación de la casa está?', ['En el dormitorio', 'En la cocina', 'En el baño', 'En el garaje'], 'La cama está en el dormitorio, donde dormimos.', { img: 'cama' }]
]],
historia: [[
  ['¿Con qué se alumbraban antes de tener electricidad?', 0, 'Usaban velas, candiles y antorchas.', { imgs: ['vela', 'bombilla', 'movil', 'semaforo'] }],
  ['¿Con cuál hablaban por teléfono tus abuelos cuando eran jóvenes?', 0, 'Se marcaba girando el disco y no se podía llevar por la calle.', { imgs: ['telViejo', 'movil', 'bombilla', 'libro'] }],
  ['¿Cuál es un dinosaurio?', 0, 'Los dinosaurios gigantes desaparecieron hace 66 millones de años.', { imgs: ['dino', 'elefante', 'tortuga', 'leon'] }],
  ['¿Qué herramienta es de la Prehistoria?', 0, 'Es un hacha: una piedra afilada atada a un palo.', { imgs: ['hacha', 'tijeras', 'llave', 'bombilla'] }],
  ['¿Cómo se mandaban mensajes antes de tener teléfono?', 0, 'Por carta. Podía tardar muchos días en llegar.', { imgs: ['carta', 'movil', 'telViejo', 'semaforo'] }],
  ['¿Qué llevaban los reyes y las reinas en la cabeza?', 0, 'La corona era el símbolo de su poder.', { imgs: ['corona', 'gorro', 'bombero', 'paraguas'] }],
  ['¿Qué invento es el más moderno?', 0, 'El móvil es de hace pocos años. Los demás tienen muchos siglos.', { imgs: ['movil', 'castillo', 'piramides', 'hacha'] }],
  ['¿Quién pintó en las cuevas?', ['Personas de la Prehistoria', 'Los caballeros', 'Los piratas', 'Los astronautas'], 'Pintaban animales y sus propias manos.', { img: 'cueva' }],
  ['¿Para qué sirvió este invento?', ['Para mover cosas', 'Para cocinar', 'Para escribir', 'Para dormir'], 'Con ruedas se hicieron los carros.', { img: 'rueda' }],
  ['¿Qué movía a los barcos antiguos como este?', ['El viento', 'Un motor', 'La electricidad', 'Los caballos'], 'El viento empuja las velas.', { img: 'velero' }]
]]
});
