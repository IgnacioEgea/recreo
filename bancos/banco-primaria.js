// Banco de Primaria: un nivel por edad en cada asignatura (6-8, 8-10 y 10-12 años). Mismo formato que banco-eso.js.
BANCO.primaria = {
lengua: [
  { nombre: 'De 6 a 8 años', q: [
    ['¿Por qué letra empieza esta palabra?', ['M', 'N', 'P', 'T'], '«Manzana» empieza por M, como «mamá» y «mesa».', { img: 'cont:1:manzana' }],
    ['¿Cuántas sílabas tiene «gato»?', ['2', '1', '3', '4'], 'Da una palmada por sílaba: ga-to.', { img: 'gato' }],
    ['¿Qué palabra rima con «ratón»?', ['Camión', 'Queso', 'Gato', 'Rata'], 'Las dos terminan igual: ratón, camión.'],
    ['¿Cuál es una vocal?', ['E', 'M', 'S', 'L'], 'Las vocales son cinco: a, e, i, o, u.'],
    ['¿Qué es lo contrario de «grande»?', ['Pequeño', 'Gigante', 'Bonito', 'Alto'], 'Un elefante es grande y una hormiga es pequeña.'],
    ['El ___ nada en el mar.', ['pez', 'pájaro', 'gato', 'caballo'], 'Los peces viven en el agua.', { img: 'pez' }],
    ['¿Qué palabra está bien escrita?', ['Casa', 'Kasa', 'Cassa', 'Qasa'], '«Casa» se escribe con c.', { img: 'casa' }],
    ['¿Cómo empieza una frase escrita?', ['Con mayúscula', 'Con un punto', 'Con un número', 'Con una coma'], 'Y al final se pone un punto.'],
    ['Si hay un sol, digo «el sol». Si hay muchos, digo «los ___».', ['soles', 'sol', 'solos', 'sols'], 'Para hablar de varios, añadimos -s o -es.'],
    ['¿Cuál es el nombre de una persona?', ['Lucía', 'Mesa', 'Correr', 'Azul'], 'Los nombres de personas se escriben con mayúscula.']
  ] },
  { nombre: 'De 8 a 10 años', q: [
    ['¿Qué palabra es un verbo?', ['Saltar', 'Piedra', 'Bonito', 'Cinco'], 'Los verbos dicen lo que hacemos: saltar, comer, dormir.'],
    ['¿Qué palabra dice cómo es el perro en «El perro es juguetón»?', ['juguetón', 'perro', 'es', 'el'], 'Es un adjetivo: dice cómo son las personas, los animales o las cosas.'],
    ['¿Qué palabra significa lo mismo que «contento»?', ['Alegre', 'Triste', 'Cansado', 'Enfadado'], 'Son palabras sinónimas.'],
    ['Me gusta mucho el ca___o blanco.', ['ball', 'bay', 'vall', 'vay'], '«Caballo» se escribe con b y con ll.', { img: 'caballo' }],
    ['¿Cuántas sílabas tiene «mariposa»?', ['4', '3', '5', '2'], 'Ma-ri-po-sa.', { img: 'mariposa' }],
    ['¿En qué orden están estas palabras en el diccionario?', ['árbol, barco, casa', 'casa, árbol, barco', 'barco, casa, árbol', 'casa, barco, árbol'], 'El diccionario sigue el abecedario: a, b, c…'],
    ['¿Qué signos usamos para preguntar?', ['¿ ?', '¡ !', '« »', '( )'], 'En español se pone uno al principio y otro al final.'],
    ['«Ayer ___ al parque con mi abuela.»', ['fui', 'voy', 'iré', 'ir'], '«Ayer» indica pasado. «Voy» es presente e «iré», futuro.'],
    ['¿Qué palabra es de la familia de «pan»?', ['Panadería', 'Pantalón', 'Pantera', 'Panal'], 'Pan, panadero, panadería y empanada son de la misma familia.'],
    ['Antes de p y b se escribe siempre ___.', ['m', 'n', 'ñ', 'l'], 'Por ejemplo, «campo» y «bombero».']
  ] },
  { nombre: 'De 10 a 12 años', q: [
    ['¿Cuál es la sílaba tónica de «ventana»?', ['ta', 'ven', 'na', 'No tiene'], 'Es la que suena más fuerte: ven-TA-na. Es una palabra llana.'],
    ['¿Qué palabra debe llevar tilde?', ['Tambien', 'Mesa', 'Reloj', 'Papel'], 'Se escribe «también»: es aguda y acaba en n.'],
    ['En «Mi hermana toca la guitarra», ¿quién hace la acción?', ['Mi hermana', 'la guitarra', 'toca', 'hermana toca'], 'Es el sujeto de la oración.'],
    ['¿Qué frase está bien escrita?', ['Hay un libro ahí', 'Ahí un libro hay', 'Ay un libro ahi', 'Hai un libro hay'], '«Hay» es de haber, «ahí» es un lugar y «¡ay!» es una exclamación.'],
    ['¿Qué tiempo verbal es «cantaremos»?', ['Futuro', 'Presente', 'Pasado', 'Infinitivo'], 'Todavía no ha pasado: mañana cantaremos.'],
    ['«Me muero de hambre» quiere decir que…', ['tengo mucha hambre', 'estoy enfermo', 'no quiero comer', 'he comido mucho'], 'Es una exageración, y se llama hipérbole.'],
    ['¿Qué palabra es polisémica, es decir, tiene varios significados?', ['Banco', 'Lunes', 'Jirafa', 'Tenedor'], 'Un banco puede ser para sentarse, para guardar dinero o un grupo de peces.'],
    ['¿Qué texto cuenta hechos reales y recientes en un periódico?', ['Una noticia', 'Un cuento', 'Una receta', 'Un poema'], 'Responde a qué, quién, cuándo, dónde, cómo y por qué.'],
    ['«Des-hacer» lleva un prefijo. ¿Qué significa «deshacer»?', ['Lo contrario de hacer', 'Hacer otra vez', 'Hacer antes', 'Hacer muy rápido'], 'El prefijo des- suele dar el significado contrario. «Rehacer» es hacer otra vez.'],
    ['¿Quién dice las palabras en un diálogo de cuento, tras una raya (—)?', ['Un personaje', 'El título', 'El dibujante', 'El lector'], 'La raya marca que empieza a hablar un personaje.', { img: 'teatro' }]
  ] }
],
ingles: [
  { nombre: 'De 6 a 8 años', q: [
    ['¿Cuál es «the cat»?', 0, '«Cat» es gato.', { imgs: ['gato', 'perro', 'pez', 'pajaro'], en: 'The cat' }],
    ['What colour is it?', ['Red', 'Blue', 'Green', 'Yellow'], '«Red» es rojo.', { img: 'globo:#d6263b', en: 'What colour is it?' }],
    ['¿Cuál es «the house»?', 0, '«House» es casa.', { imgs: ['casa', 'arbol', 'autobus', 'libro'], en: 'The house' }],
    ['How many apples?', ['Three', 'Two', 'Five', 'Four'], 'One, two, three. ¡Hay tres!', { img: 'cont:3:manzana', en: 'How many apples?' }],
    ['¿Cómo se dice «hola» en inglés?', ['Hello', 'Goodbye', 'Thank you', 'Please'], '«Goodbye» es adiós y «thank you», gracias.'],
    ['¿Cuál es «the sun»?', 0, '«Sun» es sol.', { imgs: ['sol', 'lunaLlena', 'lluvia', 'arbol'], en: 'The sun' }],
    ['What colour is it?', ['Blue', 'Red', 'Orange', 'Black'], '«Blue» es azul.', { img: 'globo:#1f56c9', en: 'What colour is it?' }],
    ['¿Cómo se dice «mamá» en inglés?', ['Mum', 'Dad', 'Brother', 'Baby'], '«Dad» es papá y «brother», hermano.'],
    ['¿Cuál es «the fish»?', 0, '«Fish» es pez.', { imgs: ['pez', 'rana', 'perro', 'mariposa'], en: 'The fish' }],
    ['One, two, three, ___…', ['four', 'five', 'ten', 'six'], 'One, two, three, four, five!']
  ] },
  { nombre: 'De 8 a 10 años', q: [
    ['What is this?', ['A book', 'A pencil', 'A chair', 'A school'], '«Book» es libro.', { img: 'libro', en: 'What is this?' }],
    ['What time is it?', ['Four o\'clock', 'Twelve o\'clock', 'Five o\'clock', 'Two o\'clock'], 'Son las cuatro en punto: four o\'clock.', { img: 'reloj:4:0', en: 'What time is it?' }],
    ['«I ___ happy.»', ['am', 'is', 'are', 'have'], '«I am happy» significa «estoy contento» o «estoy contenta».'],
    ['¿Qué día va después de «Monday»?', ['Tuesday', 'Sunday', 'Friday', 'Thursday'], 'Monday es lunes y Tuesday es martes.', { en: 'Monday' }],
    ['¿Cuál es «the bus»?', 0, 'En Londres muchos autobuses son rojos y tienen dos pisos.', { imgs: ['autobus', 'casa', 'velero', 'molino'], en: 'The bus' }],
    ['How many fingers are on one hand?', ['Five', 'Ten', 'Three', 'Eight'], '«Fingers» son los dedos de la mano.', { en: 'How many fingers are on one hand?' }],
    ['«I like ___. They are yellow.»', ['bananas', 'strawberries', 'tomatoes', 'oranges'], '«Yellow» es amarillo, como los plátanos.'],
    ['¿Qué significa «My name is Ana»?', ['Me llamo Ana', 'Ana es mi amiga', 'Tengo una Ana', 'Hola, Ana'], '«Name» es nombre.', { en: 'My name is Ana' }],
    ['Where is the ball?', ['Under the table', 'On the table', 'In the box', 'In the tree'], '«Under» es debajo de.', { img: 'debajo', en: 'Where is the ball?' }],
    ['¿Qué te pones en los pies?', ['Shoes', 'Hat', 'Gloves', 'Scarf'], '«Shoes» son zapatos, «gloves» guantes y «scarf» bufanda.']
  ] },
  { nombre: 'De 10 a 12 años', q: [
    ['«He ___ got a new bike.»', ['has', 'have', 'is', 'are'], 'Con «he, she, it» se usa «has got».'],
    ['What time is it?', ['Quarter past nine', 'Half past nine', 'Quarter to nine', 'Three o\'clock'], '«Quarter past nine» son las nueve y cuarto.', { img: 'reloj:9:15', en: 'What time is it?' }],
    ['«Birds can ___.»', ['fly', 'flies', 'flying', 'to fly'], 'Después de «can» el verbo no cambia.', { img: 'pajaro' }],
    ['¿Qué mes va después de «July»?', ['August', 'June', 'September', 'January'], 'July es julio y August, agosto.', { en: 'July' }],
    ['«___ do you live?» — «In Spain.»', ['Where', 'When', 'Who', 'What'], '«Where» pregunta por el lugar.'],
    ['«She ___ to school every day.»', ['goes', 'go', 'going', 'is go'], 'Con «she», «go» se convierte en «goes».'],
    ['What\'s the weather like?', ['It\'s rainy', 'It\'s hot', 'It\'s sunny', 'It\'s snowy'], '«Rainy» es lluvioso.', { img: 'lluvia', en: 'What\'s the weather like?' }],
    ['¿Quién es «your grandmother»?', ['Tu abuela', 'Tu tía', 'Tu hermana', 'Tu prima'], 'Aunt es tía, sister es hermana y cousin es primo o prima.', { en: 'Your grandmother' }],
    ['«The dog is ___ than the cat.»', ['bigger', 'big', 'biggest', 'more big'], 'Para comparar se añade -er: big, bigger.'],
    ['¿Qué podemos tomar para desayunar?', ['Milk and cereal', 'Desk and chair', 'Rain and snow', 'Hands and feet'], '«Milk and cereal» es leche con cereales.']
  ] }
],
mates: [
  { nombre: 'De 6 a 8 años', q: [
    ['¿Cuántas manzanas hay?', ['5', '4', '6', '3'], 'Cuéntalas señalando una a una.', { img: 'cont:5:manzana' }],
    ['¿Cuánto es 4 + 3?', ['7', '6', '8', '1'], 'Empieza en 4 y cuenta tres más: 5, 6, 7.'],
    ['¿Qué figura es esta?', ['Triángulo', 'Cuadrado', 'Círculo', 'Rectángulo'], 'Tiene 3 lados y 3 puntas.', { img: 'fig:3' }],
    ['¿Cuánto es 9 − 4?', ['5', '4', '6', '13'], 'Si tienes 9 y quitas 4, quedan 5.'],
    ['¿Qué número va después del 19?', ['20', '18', '21', '10'], '…18, 19, 20.'],
    ['¿Cuál es un círculo?', 0, 'El círculo es redondo y no tiene puntas.', { imgs: ['fig:0', 'fig:4', 'fig:3', 'fig:6'] }],
    ['¿Qué número es mayor?', ['35', '29', '18', '12'], 'Mira primero las decenas: 3 decenas son más que 2.'],
    ['¿Qué hora es?', ['Las 3', 'Las 12', 'Las 6', 'Las 9'], 'La aguja corta señala el 3 y la larga, el 12.', { img: 'reloj:3:0' }],
    ['Leo tiene 6 cromos y le dan 6 más. ¿Cuántos tiene?', ['12', '10', '6', '14'], '6 + 6 = 12. Es el doble de 6.'],
    ['Sigue la serie: 2, 4, 6, 8, ___', ['10', '9', '12', '7'], 'Vamos de dos en dos.']
  ] },
  { nombre: 'De 8 a 10 años', q: [
    ['¿Cuánto es 7 × 6?', ['42', '36', '48', '13'], '7 × 5 son 35, y otros 7 son 42.'],
    ['¿Cuánto es 100 − 35?', ['65', '75', '55', '135'], '100 − 30 = 70, y 70 − 5 = 65.'],
    ['¿Qué parte está pintada de naranja?', ['Un cuarto', 'La mitad', 'Un tercio', 'Todo'], 'Hay 4 partes iguales y 1 pintada: 1/4.', { img: 'frac:1:4' }],
    ['Repartes 20 caramelos entre 4 amigos. ¿Cuántos tocan a cada uno?', ['5', '4', '16', '6'], '20 : 4 = 5, porque 5 × 4 = 20.'],
    ['¿Qué hora es?', ['Las 7 y media', 'Las 6 y media', 'Las 7 en punto', 'Las 8 y media'], 'La aguja larga en el 6 significa «y media».', { img: 'reloj:7:30' }],
    ['¿Cuántos lados tiene un pentágono?', ['5', '6', '4', '8'], '«Penta» significa cinco.', { img: 'fig:5' }],
    ['¿Cuántos centímetros son 1 metro?', ['100', '10', '1.000', '60'], 'Y 1.000 metros son 1 kilómetro.'],
    ['En el número 482, ¿qué cifra es la de las decenas?', ['8', '4', '2', '48'], '4 centenas, 8 decenas y 2 unidades.'],
    ['¿Cuánto es 9 × 0?', ['0', '9', '90', '1'], 'Cualquier número multiplicado por 0 da 0.'],
    ['Una peli empieza a las 5 y dura 2 horas. ¿A qué hora acaba?', ['A las 7', 'A las 6', 'A las 3', 'A las 8'], '5 + 2 = 7.']
  ] },
  { nombre: 'De 10 a 12 años', q: [
    ['¿Cuánto es 25 × 4?', ['100', '80', '125', '29'], 'Piensa en 4 monedas de 25: juntas son 100.'],
    ['¿Qué número es mayor?', ['3,5', '3,45', '3,05', '3,405'], 'Se comparan las décimas: 5 décimas son más que 4.'],
    ['¿Qué fracción está pintada de naranja?', ['5/8', '3/8', '5/3', '8/5'], 'Hay 8 partes y 5 están pintadas.', { img: 'frac:5:8' }],
    ['¿Cuántos cuadraditos ocupa este rectángulo?', ['15', '8', '16', '10'], 'Son 3 filas de 5: 5 × 3 = 15. Eso es su área.', { img: 'cuadr:5:3' }],
    ['¿Cuánto es la mitad de 150?', ['75', '50', '70', '300'], 'La mitad de 100 es 50 y la de 50 es 25: 50 + 25 = 75.'],
    ['¿Cómo se llama este ángulo?', ['Recto', 'Agudo', 'Obtuso', 'Llano'], 'Mide 90°, como la esquina de una hoja.', { img: 'ang:90' }],
    ['¿Cuántos minutos son 2 horas y cuarto?', ['135', '120', '215', '125'], '2 horas son 120 minutos, y un cuarto de hora, 15.'],
    ['¿Cuánto es el 50 % de 60?', ['30', '50', '10', '6'], 'El 50 % es la mitad.'],
    ['¿Cuál de estos números es múltiplo de 3?', ['27', '25', '20', '14'], '3 × 9 = 27.'],
    ['Compras algo de 6,50 € con un billete de 10 €. ¿Cuánto te devuelven?', ['3,50 €', '4,50 €', '3,00 €', '16,50 €'], '10 − 6,50 = 3,50.']
  ] }
],
naturales: [
  { nombre: 'De 6 a 8 años', q: [
    ['¿Qué animal vuela?', 0, 'La mayoría de los pájaros vuela con sus alas.', { imgs: ['pajaro', 'perro', 'pez', 'serpiente'] }],
    ['¿Con qué parte del cuerpo olemos?', ['La nariz', 'Los ojos', 'Las orejas', 'Las manos'], 'El olfato es uno de los cinco sentidos.'],
    ['¿Qué parte de la planta está bajo tierra?', ['La raíz', 'La flor', 'La hoja', 'El fruto'], 'La raíz sujeta la planta y toma agua del suelo.', { img: 'planta' }],
    ['¿Qué necesitan las plantas para vivir?', ['Agua, aire y luz', 'Juguetes', 'Leche', 'Oscuridad siempre'], 'Con la luz del sol fabrican su alimento.'],
    ['¿De qué nace un pollito?', ['De un huevo', 'De una semilla', 'De una flor', 'Del barro'], 'Las aves ponen huevos.', { img: 'huevo' }],
    ['¿Cuál es un ser vivo?', 0, 'El árbol nace, crece y se alimenta.', { imgs: ['arbol', 'casa', 'libro', 'autobus'] }],
    ['¿Qué nos da luz y calor durante el día?', ['El Sol', 'La Luna', 'Las nubes', 'El viento'], 'El Sol es una estrella que está muy lejos.', { img: 'sol' }],
    ['¿Qué debes hacer antes de comer?', ['Lavarte las manos', 'Correr mucho', 'Dormir', 'Ponerte los zapatos'], 'Así quitas la suciedad y muchos microbios.'],
    ['¿Dónde viven los peces?', ['En el agua', 'En los árboles', 'Bajo la arena del desierto', 'En las nubes'], 'Respiran dentro del agua con las branquias.', { img: 'pez' }],
    ['En otoño, a muchos árboles se les caen las ___.', ['hojas', 'raíces', 'ramas', 'piedras'], 'Antes se ponen amarillas, naranjas y marrones.', { img: 'otono' }]
  ] },
  { nombre: 'De 8 a 10 años', q: [
    ['¿Qué come un animal herbívoro?', ['Plantas', 'Otros animales', 'Piedras', 'Solo insectos'], 'La vaca, el conejo y el caballo son herbívoros.', { img: 'caballo' }],
    ['¿En qué se convierte la oruga?', ['En mariposa', 'En rana', 'En pájaro', 'En lombriz'], 'Ese cambio se llama metamorfosis.', { img: 'mariposa' }],
    ['Cuando el hielo se calienta se convierte en ___.', ['agua líquida', 'piedra', 'arena', 'nieve'], 'El hielo se derrite por encima de los 0 °C.', { img: 'cubito' }],
    ['¿Qué órgano mueve la sangre por el cuerpo?', ['El corazón', 'El estómago', 'Los pulmones', 'El cerebro'], 'Late unas 100.000 veces al día.', { img: 'corazon' }],
    ['¿Cuál de estos animales es un insecto?', 0, 'Los insectos tienen 6 patas. La araña tiene 8 y es un arácnido.', { imgs: ['mariposa', 'arana', 'pajaro', 'rana'] }],
    ['¿Cómo se llama el planeta en el que vivimos?', ['La Tierra', 'Marte', 'La Luna', 'Júpiter'], 'Gran parte de su superficie está cubierta por agua.'],
    ['¿Qué atrae un imán?', ['Un clavo de hierro', 'Un lápiz de madera', 'Un vaso de plástico', 'Una hoja de papel'], 'Los imanes atraen el hierro y algunos otros metales.', { img: 'iman' }],
    ['¿En qué contenedor se tira el papel en España?', ['En el azul', 'En el amarillo', 'En el verde', 'En el marrón'], 'El amarillo es para envases, el verde para vidrio y el marrón para restos orgánicos.'],
    ['¿Qué animal es un mamífero?', ['El murciélago', 'El águila', 'La tortuga', 'El salmón'], 'Aunque vuele, el murciélago tiene pelo y toma leche al nacer.'],
    ['¿Qué parte del cuerpo nos permite respirar?', ['Los pulmones', 'Los riñones', 'El estómago', 'Los huesos'], 'Se llenan de aire y toman el oxígeno.']
  ] },
  { nombre: 'De 10 a 12 años', q: [
    ['¿Qué planeta es este?', ['Saturno', 'Marte', 'Mercurio', 'Venus'], 'Sus anillos están formados sobre todo por trozos de hielo y roca.', { img: 'saturno' }],
    ['Las plantas fabrican su alimento con la ___.', ['fotosíntesis', 'respiración', 'digestión', 'lluvia ácida'], 'Usan luz, agua y dióxido de carbono, y desprenden oxígeno.'],
    ['¿Cuántos planetas tiene el sistema solar?', ['8', '9', '7', '12'], 'Plutón dejó de contarse como planeta en 2006 y ahora es un planeta enano.'],
    ['¿Dónde empieza la digestión?', ['En la boca', 'En el estómago', 'En el intestino', 'En los pulmones'], 'Los dientes trituran la comida y la saliva empieza a deshacerla.'],
    ['¿Qué parte del ciclo del agua señala la flecha?', ['La lluvia', 'La evaporación', 'La nieve', 'El río'], 'También se llama precipitación.', { img: 'ciclo' }],
    ['¿Cuál de estas energías es renovable?', ['La del viento', 'La del petróleo', 'La del carbón', 'La del gas natural'], 'El viento no se agota. El petróleo, el carbón y el gas, sí.', { img: 'molino' }],
    ['¿Qué sujeta nuestro cuerpo y protege los órganos?', ['El esqueleto', 'La piel', 'La sangre', 'El pelo'], 'Una persona adulta tiene unos 206 huesos.'],
    ['¿Qué tipo de animal es la rana?', ['Anfibio', 'Reptil', 'Mamífero', 'Pez'], 'De pequeña es un renacuajo que vive en el agua.', { img: 'rana' }],
    ['¿Qué causa el día y la noche?', ['La Tierra gira sobre sí misma', 'El Sol se apaga', 'La Luna tapa el Sol', 'La Tierra se aleja del Sol'], 'Da una vuelta completa cada día.'],
    ['En la cadena hierba → conejo → zorro, ¿quién es el productor?', ['La hierba', 'El conejo', 'El zorro', 'Los tres'], 'Los productores son las plantas: fabrican su propio alimento.']
  ] }
],
geografia: [
  { nombre: 'De 6 a 8 años', q: [
    ['¿Dónde hay arena y mar?', 0, 'La playa es la orilla del mar cubierta de arena.', { imgs: ['playa', 'montana', 'ciudad', 'volcan'] }],
    ['¿De qué color está el semáforo cuando puedes cruzar?', ['Verde', 'Rojo', 'Naranja', 'Azul'], 'Aunque esté verde, mira siempre a los dos lados.', { img: 'semaforo' }],
    ['¿Cuál es una montaña?', 0, 'En las montañas muy altas suele haber nieve.', { imgs: ['montana', 'playa', 'ciudad', 'ola'] }],
    ['¿Dónde hay más edificios y más coches?', ['En la ciudad', 'En el bosque', 'En la playa', 'En la montaña'], 'En los pueblos suele haber menos gente y más campo.', { img: 'ciudad' }],
    ['¿Cómo se llama el país donde está Madrid?', ['España', 'Francia', 'Italia', 'Portugal'], 'Madrid es la capital de España.'],
    ['¿Qué transporte va por el mar?', 0, 'El velero se mueve empujado por el viento.', { imgs: ['velero', 'autobus', 'avion', 'casa'] }],
    ['¿Qué dibujo nos ayuda a encontrar un sitio?', ['Un mapa', 'Un cuento', 'Un reloj', 'Una canción'], 'Un mapa muestra los lugares vistos desde arriba.'],
    ['¿Qué transporte va por el aire?', 0, 'Los aviones despegan y aterrizan en los aeropuertos.', { imgs: ['avion', 'velero', 'autobus', 'arbol'] }],
    ['¿Quién apaga los incendios?', ['Los bomberos', 'Los panaderos', 'Los médicos', 'Los carteros'], 'Si hay una emergencia, se llama al 112.'],
    ['El agua del mar es ___.', ['salada', 'dulce', 'verde', 'caliente'], 'La de los ríos y casi todos los lagos es dulce.', { img: 'ola' }]
  ] },
  { nombre: 'De 8 a 10 años', q: [
    ['¿Cuáles son los cuatro puntos cardinales?', ['Norte, sur, este y oeste', 'Arriba, abajo, dentro y fuera', 'Primavera, verano, otoño e invierno', 'Lunes, martes, miércoles y jueves'], 'El Sol sale más o menos por el este y se pone por el oeste.', { img: 'brujula' }],
    ['¿Cuál es la capital de España?', ['Madrid', 'Barcelona', 'Sevilla', 'Valencia'], 'Madrid está casi en el centro de la península.', { img: 'ccaa:Comunidad de Madrid' }],
    ['¿Cómo se llama el lugar donde empieza un río?', ['Nacimiento', 'Desembocadura', 'Orilla', 'Puente'], 'Muchos ríos nacen en las montañas.'],
    ['¿Qué islas de España están en el Mediterráneo?', ['Las Baleares', 'Las Canarias', 'Las Cíes', 'Las Azores'], 'Son Mallorca, Menorca, Ibiza y Formentera. Las Canarias están en el Atlántico.', { img: 'ccaa:Islas Baleares' }],
    ['¿Qué país es vecino de España por el oeste?', ['Portugal', 'Francia', 'Italia', 'Alemania'], 'Francia está al norte, al otro lado de los Pirineos.', { img: 'eu:Portugal' }],
    ['¿Quién dirige el ayuntamiento de un pueblo?', ['El alcalde o la alcaldesa', 'El rey', 'El médico', 'El cartero'], 'Se elige en las elecciones municipales, cada cuatro años.'],
    ['Un trozo de tierra rodeado de agua por todas partes es una ___.', ['isla', 'montaña', 'llanura', 'playa'], 'Mallorca y Tenerife son islas.'],
    ['¿Qué señala la aguja de una brújula?', ['El norte', 'El mar', 'Tu casa', 'El Sol'], 'La aguja es un imán que se orienta con el campo magnético de la Tierra.', { img: 'brujula' }],
    ['¿Qué trabajo es de agricultura?', ['Cultivar tomates', 'Vender zapatos', 'Fabricar coches', 'Dar clase'], 'La agricultura es el cultivo de la tierra.'],
    ['¿Qué comunidad autónoma está pintada?', ['Andalucía', 'Galicia', 'Cataluña', 'Asturias'], 'Está en el sur de España y tiene costa en dos mares: el Atlántico y el Mediterráneo.', { img: 'ccaa:Andalucía' }]
  ] },
  { nombre: 'De 10 a 12 años', q: [
    ['¿Qué continente está pintado de naranja?', ['América', 'África', 'Asia', 'Europa'], 'Va desde Canadá y Groenlandia hasta Chile y Argentina.', { img: 'mundo:América' }],
    ['¿Qué país está pintado de naranja?', ['Francia', 'Italia', 'Reino Unido', 'Alemania'], 'Su capital es París.', { img: 'eu:Francia' }],
    ['¿En qué continente está España?', ['En Europa', 'En África', 'En América', 'En Asia'], 'Aunque Canarias, Ceuta y Melilla están junto a África o en ella.'],
    ['¿Qué comunidad autónoma está pintada?', ['Cataluña', 'Aragón', 'País Vasco', 'Galicia'], 'Está formada por Barcelona, Girona, Lleida y Tarragona.', { img: 'ccaa:Cataluña' }],
    ['¿Qué mar baña la costa de Valencia?', ['El Mediterráneo', 'El Cantábrico', 'El mar Rojo', 'El mar del Norte'], 'El Cantábrico está al norte de España.'],
    ['¿Cuál es la capital de Portugal?', ['Lisboa', 'Oporto', 'Roma', 'París'], 'Allí desemboca el río Tajo.', { img: 'eu:Portugal' }],
    ['¿Qué continente está pintado de naranja?', ['Oceanía', 'Asia', 'África', 'Antártida'], 'Incluye Australia, Nueva Zelanda y miles de islas.', { img: 'mundo:Oceanía' }],
    ['¿Cómo se llaman las montañas entre España y Francia?', ['Los Pirineos', 'Los Alpes', 'Los Andes', 'El Himalaya'], 'Forman una frontera natural.', { img: 'montana' }],
    ['¿Qué moneda usamos en España?', ['El euro', 'La libra', 'El dólar', 'El yen'], 'La comparten muchos países de la Unión Europea. Antes se usaba la peseta.'],
    ['¿Qué comunidad autónoma está pintada?', ['Canarias', 'Baleares', 'Cantabria', 'Murcia'], 'En muchos mapas aparece en un recuadro porque está lejos, frente a África.', { img: 'ccaa:Canarias' }]
  ] }
],
historia: [
  { nombre: 'De 6 a 8 años', q: [
    ['¿Quién nació antes?', ['Tu abuela', 'Tu madre', 'Tú', 'Un bebé'], 'Tu abuela nació antes que tu madre, y tu madre antes que tú.'],
    ['¿Qué había hace mucho, mucho tiempo?', 0, 'Los castillos tienen cientos de años.', { imgs: ['castillo', 'autobus', 'avion', 'semaforo'] }],
    ['Hoy es lunes. ¿Qué día fue ayer?', ['Domingo', 'Martes', 'Sábado', 'Viernes'], 'Ayer es el día de antes. Mañana es el de después.'],
    ['¿Dónde vivían algunas personas en la Prehistoria?', ['En cuevas', 'En rascacielos', 'En hoteles', 'En castillos'], 'También hacían cabañas con ramas y pieles.', { img: 'cueva' }],
    ['¿Con qué se calentaban las personas en la Prehistoria?', 0, 'Alrededor del fuego también cocinaban.', { imgs: ['fuego', 'paraguas', 'autobus', 'libro'] }],
    ['¿Quién vivía en un castillo?', ['El rey y los caballeros', 'Los astronautas', 'Los futbolistas', 'Los dinosaurios'], 'Los castillos servían para defenderse.', { img: 'castillo' }],
    ['¿Cuántos días tiene una semana?', ['7', '5', '10', '12'], 'De lunes a domingo.'],
    ['¿Qué animales vivieron hace millones de años y ya no están?', ['Los dinosaurios gigantes', 'Los perros', 'Los caballos', 'Los gatos'], 'Los conocemos por sus fósiles. Las aves descienden de algunos dinosaurios.'],
    ['¿Qué sirve para medir el tiempo?', 0, 'Los relojes marcan las horas y los minutos.', { imgs: ['reloj:10:10', 'libro', 'paraguas', 'casa'] }],
    ['Un año tiene ___ meses.', ['12', '10', '7', '30'], 'Empieza en enero y termina en diciembre.']
  ] },
  { nombre: 'De 8 a 10 años', q: [
    ['¿Qué pintaban las personas de la Prehistoria en las cuevas?', ['Animales y manos', 'Coches', 'Mapas del mundo', 'Letras'], 'En Altamira, en Cantabria, hay bisontes de hace miles de años.', { img: 'cueva' }],
    ['¿Dónde están estas pirámides?', ['En Egipto', 'En Francia', 'En España', 'En China'], 'Eran tumbas de reyes llamados faraones.', { img: 'piramides' }],
    ['¿Con qué hacían sus primeras herramientas?', ['Con piedra', 'Con plástico', 'Con cristal', 'Con acero'], 'Por eso hablamos de la Edad de Piedra.'],
    ['¿Quién construyó el acueducto de Segovia?', ['Los romanos', 'Los egipcios', 'Los vikingos', 'Los griegos'], 'Llevaba el agua hasta la ciudad.', { img: 'acueducto' }],
    ['¿Cuántos años son un siglo?', ['100', '10', '1.000', '50'], 'Diez años son una década y mil, un milenio.'],
    ['¿Qué invento ayudó a mover cargas pesadas?', ['La rueda', 'El espejo', 'La cuchara', 'El tambor'], 'Se usa desde hace más de 5.000 años.', { img: 'rueda' }],
    ['¿Quién llegó a América en 1492?', ['Cristóbal Colón', 'Julio César', 'Neil Armstrong', 'Cleopatra'], 'Viajó con tres barcos: la Pinta, la Niña y la Santa María. Allí ya vivían muchos pueblos.', { img: 'velero' }],
    ['¿Cómo se llama el lugar donde se guardan objetos antiguos para verlos?', ['Museo', 'Mercado', 'Estadio', 'Farmacia'], 'En los museos se cuidan y se explican.'],
    ['Los soldados que iban a caballo con armadura eran los ___.', ['caballeros', 'faraones', 'gladiadores', 'marineros'], 'Vivieron en la Edad Media.', { img: 'castillo' }],
    ['¿Qué pasó antes?', ['Se pintaron las cuevas', 'Se hicieron los castillos', 'Se inventó el avión', 'Se inventó internet'], 'Las pinturas de las cuevas son de la Prehistoria.']
  ] },
  { nombre: 'De 10 a 12 años', q: [
    ['¿Cuál es el orden correcto de estas etapas de la historia?', ['Prehistoria, Edad Antigua, Edad Media', 'Edad Media, Prehistoria, Edad Antigua', 'Edad Antigua, Edad Media, Prehistoria', 'Edad Media, Edad Antigua, Prehistoria'], 'Después vienen la Edad Moderna y la Edad Contemporánea.'],
    ['¿Qué invento marca el paso de la Prehistoria a la Historia?', ['La escritura', 'La rueda', 'El reloj', 'El barco'], 'Con ella se pudo dejar constancia de lo que ocurría.', { img: 'jeroglifico' }],
    ['¿Qué pueblo llegó a la península ibérica en el año 711?', ['Los musulmanes', 'Los romanos', 'Los griegos', 'Los vikingos'], 'Llamaron al-Ándalus al territorio que gobernaron.'],
    ['¿Qué monumento de Granada construyeron los reyes musulmanes?', ['La Alhambra', 'El acueducto', 'La Sagrada Familia', 'La Torre Eiffel'], 'Es un conjunto de palacios, jardines y fortaleza.'],
    ['¿A qué siglo pertenece el año 1492?', ['Al XV', 'Al XIV', 'Al XVI', 'Al XII'], 'El siglo XV va de 1401 a 1500.'],
    ['¿Quiénes gobernaban en 1492, cuando Colón llegó a América?', ['Los Reyes Católicos', 'Los faraones', 'Napoleón', 'Felipe VI'], 'Eran Isabel I de Castilla y Fernando II de Aragón.'],
    ['¿Qué número es VII en números romanos?', ['7', '6', '8', '12'], 'V son 5 y II son 2: 5 + 2 = 7.'],
    ['¿Quién pintó el «Guernica»?', ['Pablo Picasso', 'Diego Velázquez', 'Francisco de Goya', 'Salvador Dalí'], 'Lo pintó en 1937 tras el bombardeo de Gernika. Está en el Museo Reina Sofía de Madrid.'],
    ['¿En qué año se aprobó la Constitución española actual?', ['1978', '1492', '1808', '2002'], 'Se votó el 6 de diciembre de 1978, y por eso ese día es fiesta.'],
    ['¿Qué edificio es este?', ['Un templo griego', 'Una pirámide', 'Un castillo', 'Una mezquita'], 'Los griegos los construían con columnas para sus dioses.', { img: 'templo' }]
  ] }
]
};
