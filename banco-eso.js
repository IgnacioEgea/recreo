// Banco de 1º de ESO. Cada pregunta: [enunciado, opciones (la PRIMERA es la correcta), explicación, extras].
// ___ = hueco. Extras: img, imgs (opciones con dibujo), g (gráfica), en (frase que se lee en inglés), orden + bien (no barajar).
// Añade preguntas o niveles al final: los fallos guardados usan la posición.
BANCO.eso = {
lengua: [
  { nombre: 'Palabras y categorías', q: [
    ['¿Qué tipo de palabra es «montaña»?', ['Sustantivo', 'Adjetivo', 'Verbo', 'Adverbio'], 'Los sustantivos nombran personas, animales, cosas, lugares o ideas.'],
    ['¿Cuál de estas palabras es un verbo?', ['Correr', 'Carrera', 'Corredor', 'Rápido'], '«Correr» expresa una acción y se puede conjugar: corro, corres, corremos…'],
    ['En «Tengo un perro muy cariñoso», ¿cuál es el adjetivo?', ['cariñoso', 'perro', 'tengo', 'muy'], '«Cariñoso» dice cómo es el perro. «Muy» es un adverbio que refuerza al adjetivo.'],
    ['¿Qué palabra es sinónima de «veloz»?', ['Rápido', 'Lento', 'Fuerte', 'Alto'], 'Los sinónimos significan lo mismo o casi lo mismo.'],
    ['¿Qué palabra es antónima de «generoso»?', ['Tacaño', 'Amable', 'Espléndido', 'Rico'], 'Los antónimos tienen significados contrarios.'],
    ['¿Qué tipo de sustantivo es «rebaño»?', ['Colectivo', 'Propio', 'Abstracto', 'Compuesto'], 'Un sustantivo colectivo nombra en singular a un conjunto: rebaño, bosque, equipo.'],
    ['«Paraguas» es una palabra ___.', ['compuesta', 'derivada', 'simple', 'inventada'], 'Se forma uniendo dos: para + aguas. Lo mismo pasa con «sacapuntas».', { img: 'paraguas' }],
    ['¿Cuál de estas palabras es un adverbio?', ['Ayer', 'Azul', 'Mesa', 'Nosotros'], 'Los adverbios indican tiempo, lugar, modo o cantidad y no cambian de género ni de número.'],
    ['¿Qué es «nosotros» en «Nosotros llegamos tarde»?', ['Un pronombre personal', 'Un artículo', 'Un sustantivo propio', 'Una preposición'], 'Los pronombres personales sustituyen a las personas: yo, tú, ella, nosotros…'],
    ['¿Qué grupo está formado solo por preposiciones?', ['a, ante, bajo, con', 'el, la, los, las', 'y, o, pero, ni', 'aquí, allí, lejos, cerca'], 'Las preposiciones enlazan palabras. Los otros grupos son artículos, conjunciones y adverbios.']
  ] },
  { nombre: 'Tildes y ortografía', q: [
    ['¿Dónde está la sílaba fuerte en una palabra aguda?', ['En la última sílaba', 'En la penúltima', 'En la antepenúltima', 'En la primera'], 'Son agudas «camión», «pared» y «sofá».'],
    ['¿Qué palabra está bien escrita?', ['Camión', 'Camion', 'Cámion', 'Kamión'], 'Las agudas llevan tilde si acaban en n, s o vocal.'],
    ['¿Qué palabra es esdrújula?', ['Murciélago', 'Ventana', 'Reloj', 'Árbol'], 'La sílaba fuerte es la antepenúltima (mur-CIÉ-la-go). Las esdrújulas siempre llevan tilde.'],
    ['¿Por qué lleva tilde «árbol»?', ['Es llana y no acaba en n, s ni vocal', 'Es aguda y acaba en l', 'Es esdrújula', 'Empieza por vocal'], 'Lo mismo ocurre con «lápiz», «fácil» y «azúcar».'],
    ['¿Cuántas sílabas tiene «aéreo»?', ['4', '3', '2', '5'], 'A-é-re-o. Las vocales a, e, o juntas forman hiato y se separan.'],
    ['«Hoy ___ mucho frío en la calle.»', ['hace', 'hase', 'ace', 'haze'], 'Es una forma del verbo «hacer», que se escribe con h y con c.'],
    ['«Mañana voy ___ ver a mis abuelos.»', ['a', 'ha', 'ah', 'hay'], '«A» es preposición. «Ha» es del verbo haber: «Ha llovido».'],
    ['¿Qué frase está bien escrita?', ['Tú eres mi mejor amigo', 'Tu eres mi mejor amigo', 'Tú hermano es alto', 'Te dejo tú libro'], '«Tú» con tilde es la persona. «Tu» sin tilde indica posesión: «tu libro».'],
    ['«La puerta está abierta y no sé ___ fue.»', ['quién', 'quien', 'kién', 'quíen'], 'Es una pregunta indirecta, por eso «quién» lleva tilde.'],
    ['¿Qué palabra contiene un diptongo?', ['Puerta', 'País', 'Teatro', 'Poeta'], 'En «puer-ta», la u y la e van en la misma sílaba. En las otras tres hay hiato.']
  ] },
  { nombre: 'Textos y literatura', q: [
    ['¿Quién cuenta la historia en una novela?', ['El narrador', 'El lector', 'El editor', 'El protagonista siempre'], 'El narrador puede ser un personaje o una voz de fuera. No es lo mismo que el autor.'],
    ['¿Quién escribió «Don Quijote de la Mancha»?', ['Miguel de Cervantes', 'Lope de Vega', 'Federico García Lorca', 'Gloria Fuertes'], 'Se publicó en dos partes, en 1605 y en 1615.', { img: 'molino' }],
    ['Cada una de las líneas de un poema se llama ___.', ['verso', 'estrofa', 'rima', 'párrafo'], 'Un conjunto de versos forma una estrofa.'],
    ['«Tus ojos son como dos estrellas» es un ejemplo de…', ['comparación', 'hipérbole', 'personificación', 'onomatopeya'], 'La comparación o símil une dos cosas con «como» o «parece».'],
    ['«El viento cantaba entre los árboles» es un ejemplo de…', ['personificación', 'comparación', 'rima', 'onomatopeya'], 'Se le da una acción humana, cantar, a algo que no es humano.'],
    ['¿Qué género está pensado para representarse en un escenario?', ['El teatro', 'La novela', 'La poesía', 'La biografía'], 'En una obra de teatro, los personajes hablan mediante diálogos y hay acotaciones para los actores.', { img: 'teatro' }],
    ['¿Qué tipo de texto es una receta de cocina?', ['Instructivo', 'Narrativo', 'Descriptivo', 'Poético'], 'Los textos instructivos explican paso a paso cómo hacer algo.'],
    ['Un relato breve con animales que termina con una moraleja es una ___.', ['fábula', 'leyenda', 'noticia', 'novela'], 'Por ejemplo, «La cigarra y la hormiga».'],
    ['En «Los niños juegan en el patio», ¿cuál es el sujeto?', ['Los niños', 'juegan', 'en el patio', 'el patio'], 'El sujeto concuerda con el verbo: si cambias a «el niño», el verbo pasa a «juega».'],
    ['En «Marta compró un helado», ¿cuál es el predicado?', ['compró un helado', 'Marta', 'un helado', 'Marta compró'], 'El predicado es todo lo que se dice del sujeto, y su núcleo es el verbo.']
  ] }
],
ingles: [
  { nombre: 'First steps', q: [
    ['«I ___ a student.»', ['am', 'is', 'are', 'be'], 'Con «I» se usa «am». Con «he, she, it» se usa «is», y con «you, we, they», «are».'],
    ['«She ___ got two brothers.»', ['has', 'have', 'is', 'haves'], 'Con «he, she, it» se dice «has got».'],
    ['What time is it?', ['Half past three', 'Quarter past three', 'Half past six', 'Three o\'clock'], '«Half past three» son las tres y media.', { img: 'reloj:3:30', en: 'What time is it?' }],
    ['¿Cuál es el plural de «child»?', ['Children', 'Childs', 'Childrens', 'Childes'], 'Es un plural irregular, como «man» y «men».'],
    ['¿Cómo se dice «jueves» en inglés?', ['Thursday', 'Tuesday', 'Wednesday', 'Friday'], 'Tuesday es martes, Wednesday es miércoles y Friday es viernes.'],
    ['Where is the ball?', ['Under the table', 'On the table', 'Next to the table', 'Behind the table'], '«Under» significa debajo de, y «on», encima de.', { img: 'debajo', en: 'Where is the ball?' }],
    ['«This is my mum. ___ name is Laura.»', ['Her', 'His', 'Its', 'She'], '«Her» es su (de ella) y «his» es su (de él).'],
    ['El hijo de tu tía es tu…', ['cousin', 'nephew', 'uncle', 'grandson'], '«Cousin» es primo o prima. «Nephew» es sobrino.'],
    ['What\'s the weather like?', ['It\'s rainy', 'It\'s sunny', 'It\'s snowy', 'It\'s windy'], '«Rain» es lluvia y «rainy», lluvioso.', { img: 'lluvia', en: 'What\'s the weather like?' }],
    ['«How ___ are you?» — «I\'m twelve.»', ['old', 'years', 'age', 'much'], 'En inglés la edad se dice con «to be»: «I am twelve».']
  ] },
  { nombre: 'Every day', q: [
    ['«My brother ___ football on Sundays.»', ['plays', 'play', 'playing', 'is play'], 'En presente simple se añade -s con «he, she, it».'],
    ['«I ___ like spiders.»', ['don\'t', 'doesn\'t', 'am not', 'not'], 'La negación con «I» es «don\'t». «Doesn\'t» va con «he, she, it».'],
    ['«___ you speak English?»', ['Do', 'Does', 'Are', 'Have'], 'Las preguntas en presente simple con «you» empiezan por «Do».'],
    ['«Look! The baby ___ now.»', ['is sleeping', 'sleeps', 'sleep', 'sleeping'], 'Para algo que pasa en este momento se usa el presente continuo: be + -ing.'],
    ['«I ___ get up at seven. Every single day!»', ['always', 'never', 'sometimes', 'rarely'], '«Always» es siempre, «never» es nunca y «rarely» es rara vez.'],
    ['¿Qué significa «I brush my teeth»?', ['Me lavo los dientes', 'Me peino', 'Me lavo las manos', 'Me duelen los dientes'], '«Teeth» es el plural irregular de «tooth».', { en: 'I brush my teeth' }],
    ['«There ___ three books on the desk.»', ['are', 'is', 'have', 'be'], '«There is» va con singular y «there are», con plural.'],
    ['What is this?', ['An umbrella', 'A raincoat', 'A hat', 'A bag'], 'Se dice «an» porque «umbrella» empieza por sonido de vocal.', { img: 'paraguas', en: 'What is this?' }],
    ['«Can you ___ a bike?»', ['ride', 'rides', 'riding', 'to ride'], 'Después de «can» el verbo va siempre en su forma base.'],
    ['¿Cómo pides algo con educación en una tienda?', ['Can I have a sandwich, please?', 'Give me a sandwich!', 'You have a sandwich.', 'I am a sandwich.'], 'Pedir con «Can I have…, please?» suena amable.', { en: 'Can I have a sandwich, please?' }]
  ] },
  { nombre: 'Past and comparisons', q: [
    ['«Yesterday I ___ to the cinema.»', ['went', 'go', 'goed', 'gone'], '«Go» es irregular: su pasado es «went».'],
    ['«We ___ very tired last night.»', ['were', 'was', 'are', 'be'], 'En pasado: «I/he/she/it was» y «you/we/they were».'],
    ['«An elephant is ___ than a mouse.»', ['bigger', 'big', 'more big', 'biggest'], 'Los adjetivos cortos forman el comparativo con -er: big, bigger.'],
    ['«This is the ___ film in the world!»', ['best', 'better', 'goodest', 'most good'], '«Good» es irregular: good, better, the best.'],
    ['¿Cuál es el pasado de «play»?', ['Played', 'Plaied', 'Playd', 'Plaid'], 'Si hay vocal antes de la y, solo se añade -ed.'],
    ['«Did you ___ your homework?»', ['do', 'did', 'done', 'does'], 'Con «did» el verbo vuelve a su forma base.'],
    ['«Maths is ___ difficult than Art for me.»', ['more', 'most', 'much', 'many'], 'Los adjetivos largos forman el comparativo con «more».'],
    ['Lee: «Tom has a dog. Its name is Max. It is brown.» ¿Quién es Max?', ['El perro de Tom', 'El hermano de Tom', 'El gato de Tom', 'Un amigo de Tom'], '«Its» se usa para animales y cosas: «Its name is Max».', { en: 'Tom has a dog. Its name is Max. It is brown.' }],
    ['¿Qué significa «How much is it?»', ['¿Cuánto cuesta?', '¿Cuántos hay?', '¿Qué hora es?', '¿Cómo es?'], '«How much» sirve para precios. «How many» sirve para contar cosas.', { en: 'How much is it?' }],
    ['«I\'m going ___ visit London next summer.»', ['to', 'at', 'for', 'in'], '«Going to» expresa planes para el futuro.']
  ] }
],
geografia: [
  { nombre: 'El mapa del mundo', q: [
    ['¿Qué continente está pintado de naranja?', ['África', 'América', 'Asia', 'Oceanía'], 'África es el segundo continente más poblado, después de Asia.', { img: 'mundo:África' }],
    ['¿Qué océano señala la flecha?', ['Atlántico', 'Pacífico', 'Índico', 'Ártico'], 'El Atlántico separa América de Europa y África.', { img: 'oceano:130:78' }],
    ['¿Qué línea imaginaria divide la Tierra en hemisferio norte y hemisferio sur?', ['El ecuador', 'El meridiano de Greenwich', 'El trópico de Cáncer', 'El círculo polar'], 'El ecuador está a la misma distancia de los dos polos.'],
    ['¿Cuál es el continente más grande?', ['Asia', 'África', 'América', 'Europa'], 'Ocupa cerca del 30 % de las tierras emergidas y es también el más poblado.'],
    ['¿Qué mide la latitud?', ['La distancia al ecuador', 'La altura sobre el mar', 'La distancia a Greenwich', 'El tamaño de un país'], 'Se mide en grados, de 0° en el ecuador a 90° en los polos. La longitud se mide desde Greenwich.'],
    ['¿Qué país europeo está pintado de naranja?', ['Italia', 'Grecia', 'Portugal', 'Francia'], 'Se reconoce por su forma de bota.', { img: 'eu:Italia' }],
    ['Cuando en España es verano, en Argentina es ___.', ['invierno', 'verano', 'primavera', 'otoño'], 'Están en hemisferios distintos y las estaciones van al revés.'],
    ['¿Para qué sirve la escala de un mapa?', ['Para saber las distancias reales', 'Para saber dónde está el norte', 'Para saber qué significan los símbolos', 'Para saber la hora'], 'En un mapa a escala 1:100.000, 1 cm equivale a 1 km.'],
    ['¿Qué país está pintado de naranja?', ['Alemania', 'Polonia', 'Francia', 'Austria'], 'Alemania está en el centro de Europa y su capital es Berlín.', { img: 'eu:Alemania' }],
    ['¿Cuál es el océano más grande?', ['Pacífico', 'Atlántico', 'Índico', 'Ártico'], 'El Pacífico es más extenso que todos los continentes juntos.']
  ] },
  { nombre: 'Relieve, ríos y clima', q: [
    ['¿Cómo se llama un terreno llano y elevado?', ['Meseta', 'Llanura', 'Valle', 'Cordillera'], 'La Meseta Central ocupa buena parte del interior de España.', { img: 'meseta' }],
    ['¿Cómo se llama la zona donde un río llega al mar?', ['Desembocadura', 'Nacimiento', 'Afluente', 'Cauce'], 'Algunas desembocaduras forman deltas, como la del Ebro.'],
    ['Un río que desemboca en otro río es un ___.', ['afluente', 'delta', 'lago', 'caudal'], 'El Segre, por ejemplo, es afluente del Ebro.'],
    ['¿Qué tierra está rodeada de agua por todas partes menos por una?', ['Una península', 'Una isla', 'Un archipiélago', 'Un golfo'], 'España y Portugal están en la península ibérica.'],
    ['¿Cuál es la montaña más alta del mundo sobre el nivel del mar?', ['El Everest', 'El Teide', 'El Mont Blanc', 'El Kilimanjaro'], 'Mide unos 8.849 metros y está en el Himalaya.'],
    ['Esta gráfica compara la altura de cuatro montañas: Everest, Mont Blanc, Teide y Kilimanjaro. ¿Qué barra es el Teide?', ['A', 'B', 'C', 'D'], 'El Teide es el pico más alto de España: 3.715 m. A es el Everest, B el Kilimanjaro y C el Mont Blanc.', { g: [['A', 8849, '8.849 m'], ['B', 5895, '5.895 m'], ['C', 4806, '4.806 m'], ['D', 3715, '3.715 m']], orden: true, bien: 3 }],
    ['¿Cómo es el clima mediterráneo?', ['Veranos secos y calurosos e inviernos suaves', 'Frío y con nieve todo el año', 'Lluvias abundantes todo el año', 'Calor todo el año y lluvias diarias'], 'Es el clima de buena parte de España, y también de zonas de Italia y Grecia.'],
    ['¿Qué diferencia hay entre tiempo y clima?', ['El tiempo es de un momento; el clima, de muchos años', 'Son exactamente lo mismo', 'El clima es de un momento; el tiempo, de muchos años', 'El tiempo es solo la lluvia'], '«Hoy llueve» habla del tiempo. «Aquí llueve poco» habla del clima.'],
    ['¿Qué instrumento mide la temperatura del aire?', ['El termómetro', 'El barómetro', 'El pluviómetro', 'El anemómetro'], 'El barómetro mide la presión, el pluviómetro la lluvia y el anemómetro el viento.'],
    ['¿Dónde crecen las selvas tropicales?', ['Cerca del ecuador', 'En los polos', 'En las cumbres más altas', 'En los desiertos'], 'Allí hace calor y llueve mucho todo el año.', { img: 'mundoEcuador' }]
  ] },
  { nombre: 'España y sus comunidades', q: [
    ['¿Qué comunidad autónoma está pintada?', ['Andalucía', 'Extremadura', 'Murcia', 'Castilla-La Mancha'], 'Andalucía es la comunidad con más habitantes de España.', { img: 'ccaa:Andalucía' }],
    ['¿Cuántas comunidades autónomas tiene España?', ['17', '15', '19', '50'], 'Además hay dos ciudades autónomas, Ceuta y Melilla. Las provincias son 50.'],
    ['¿Qué río es este?', ['Ebro', 'Tajo', 'Duero', 'Guadalquivir'], 'El Ebro nace en Cantabria y desemboca en el Mediterráneo, en Tarragona.', { img: 'rio:Ebro' }],
    ['¿Qué comunidad autónoma está pintada?', ['Aragón', 'Cataluña', 'Navarra', 'La Rioja'], 'La forman Huesca, Zaragoza y Teruel.', { img: 'ccaa:Aragón' }],
    ['¿Qué cordillera separa España de Francia?', ['Los Pirineos', 'Los Alpes', 'Sierra Nevada', 'La cordillera Cantábrica'], 'Su pico más alto es el Aneto, de unos 3.400 metros.'],
    ['¿Qué río pasa por Sevilla?', ['Guadalquivir', 'Tajo', 'Ebro', 'Miño'], 'Es navegable hasta Sevilla y desemboca en el Atlántico.', { img: 'rio:Guadalquivir' }],
    ['¿Qué comunidad autónoma está pintada?', ['Galicia', 'Asturias', 'Cantabria', 'País Vasco'], 'Está formada por A Coruña, Lugo, Ourense y Pontevedra.', { img: 'ccaa:Galicia' }],
    ['¿En qué isla está el Teide?', ['Tenerife', 'Mallorca', 'Gran Canaria', 'Lanzarote'], 'Es un volcán y el pico más alto de España.'],
    ['¿Qué comunidad autónoma está pintada?', ['Castilla y León', 'Castilla-La Mancha', 'Aragón', 'Extremadura'], 'Es la más extensa de España, con nueve provincias.', { img: 'ccaa:Castilla y León' }],
    ['¿Cuál es el río más largo de la península ibérica?', ['Tajo', 'Ebro', 'Duero', 'Guadiana'], 'El Tajo mide unos 1.000 km y desemboca en Lisboa. El Ebro es el más largo de los que van por completo por España.', { img: 'rio:Tajo' }]
  ] }
],
historia: [
  { nombre: 'La Prehistoria', q: [
    ['¿Qué invento marca el final de la Prehistoria?', ['La escritura', 'La rueda', 'El fuego', 'La cerámica'], 'Gracias a los textos escritos empezamos a tener Historia. Las primeras escrituras surgieron hace más de 5.000 años.'],
    ['¿Cómo vivían las personas en el Paleolítico?', ['Eran nómadas: cazaban y recolectaban', 'Cultivaban campos y vivían en ciudades', 'Comerciaban con monedas', 'Trabajaban en fábricas'], 'Se desplazaban en busca de alimento y usaban herramientas de piedra tallada.'],
    ['¿Qué dos actividades cambiaron la vida en el Neolítico?', ['La agricultura y la ganadería', 'La caza y la pesca', 'La minería y la imprenta', 'La navegación y la escritura'], 'Al producir sus alimentos, muchos grupos se hicieron sedentarios y fundaron poblados.'],
    ['¿En qué cueva española están los famosos bisontes pintados?', ['Altamira', 'Atapuerca', 'Nerja', 'Lascaux'], 'Altamira está en Cantabria. Lascaux también tiene pinturas, pero está en Francia.', { img: 'cueva' }],
    ['Vivir siempre en el mismo lugar es ser ___.', ['sedentario', 'nómada', 'primitivo', 'cazador'], 'La agricultura favoreció la vida sedentaria, porque hay que cuidar los campos.'],
    ['¿Qué yacimiento de Burgos es famoso por sus fósiles humanos?', ['Atapuerca', 'Altamira', 'Numancia', 'Itálica'], 'Allí se han encontrado algunos de los restos humanos más antiguos de Europa.'],
    ['¿Qué ventajas dio el control del fuego?', ['Calor, luz y comida cocinada', 'Escribir en papel', 'Viajar más rápido por mar', 'Contar los años'], 'También servía para ahuyentar a los animales.', { img: 'fuego' }],
    ['¿Qué época viene justo después de la Edad de Piedra?', ['La Edad de los Metales', 'La Edad Media', 'La Edad Moderna', 'La Edad Contemporánea'], 'Primero se trabajó el cobre, luego el bronce y después el hierro.'],
    ['¿Qué estudia un arqueólogo?', ['Los restos materiales del pasado', 'Las estrellas y los planetas', 'Los volcanes', 'Los idiomas actuales'], 'Excavan para encontrar herramientas, vasijas, tumbas o edificios.'],
    ['¿Qué es un dolmen?', ['Un monumento de grandes piedras', 'Una lanza de hierro', 'Un barco antiguo', 'Un animal extinguido'], 'Es un monumento megalítico que servía de tumba colectiva.', { img: 'dolmen' }]
  ] },
  { nombre: 'Egipto y Mesopotamia', q: [
    ['¿Junto a qué río creció la civilización egipcia?', ['El Nilo', 'El Tigris', 'El Tíber', 'El Danubio'], 'Sus crecidas dejaban un barro muy fértil para cultivar.'],
    ['¿Para qué se construyeron las grandes pirámides?', ['Como tumbas de los faraones', 'Como casas para los campesinos', 'Como almacenes de grano', 'Como teatros'], 'La mayor es la del faraón Keops, en Guiza.', { img: 'piramides' }],
    ['¿Cómo se llamaba el gobernante de Egipto?', ['Faraón', 'Emperador', 'Cónsul', 'Zar'], 'Los egipcios lo consideraban un dios vivo.'],
    ['Los signos de la escritura egipcia se llaman ___.', ['jeroglíficos', 'cuneiformes', 'números romanos', 'runas'], 'Se descifraron en el siglo XIX gracias a la piedra de Rosetta.', { img: 'jeroglifico' }],
    ['¿Entre qué dos ríos estaba Mesopotamia?', ['El Tigris y el Éufrates', 'El Nilo y el Níger', 'El Tajo y el Duero', 'El Indo y el Ganges'], 'Su nombre significa «tierra entre ríos». Hoy es sobre todo Irak.'],
    ['¿Cómo era la escritura de Mesopotamia?', ['Cuneiforme, con marcas en tablillas de arcilla', 'Jeroglífica, pintada en papiros', 'Alfabética, impresa en papel', 'Con números romanos'], 'Las marcas tenían forma de cuña, y de ahí viene su nombre.'],
    ['¿Por qué se momificaba a los muertos en Egipto?', ['Creían en otra vida después de la muerte', 'Para estudiar medicina', 'Para asustar a los ladrones', 'Porque no tenían cementerios'], 'Pensaban que se necesitaba el cuerpo en el más allá.', { img: 'sarcofago' }],
    ['¿Quién fue Hammurabi?', ['Un rey de Babilonia que dio un código de leyes', 'Un faraón que hizo una pirámide', 'Un filósofo griego', 'Un general romano'], 'El Código de Hammurabi se grabó en una gran piedra negra que está en el Louvre.'],
    ['¿Quiénes sabían leer y escribir en Egipto y trabajaban para el faraón?', ['Los escribas', 'Los campesinos', 'Los esclavos', 'Los artesanos'], 'Llevaban las cuentas, los impuestos y los documentos.'],
    ['¿En qué material escribían los egipcios, hecho con una planta del Nilo?', ['Papiro', 'Pergamino', 'Seda', 'Cartón'], 'De «papiro» viene nuestra palabra «papel».']
  ] },
  { nombre: 'Grecia y Roma', q: [
    ['¿En qué ciudad griega nació la democracia?', ['Atenas', 'Esparta', 'Troya', 'Corinto'], 'Solo podían votar los hombres ciudadanos: las mujeres, los esclavos y los extranjeros no.'],
    ['¿Qué edificio es este?', ['Un templo griego', 'Una pirámide', 'Un anfiteatro', 'Un castillo'], 'Es como el Partenón de Atenas, dedicado a la diosa Atenea.', { img: 'templo' }],
    ['¿En honor de qué dios se celebraban los Juegos Olímpicos?', ['Zeus', 'Poseidón', 'Marte', 'Apolo'], 'Se celebraban en Olimpia cada cuatro años.'],
    ['¿Para qué servía un acueducto romano?', ['Para llevar agua a la ciudad', 'Para defenderse de los enemigos', 'Para ver luchas', 'Para guardar el trigo'], 'El de Segovia es uno de los mejor conservados del mundo.', { img: 'acueducto' }],
    ['¿Quién fue el primer emperador de Roma?', ['Augusto', 'Julio César', 'Nerón', 'Trajano'], 'Julio César fue dictador, pero no emperador. Augusto empezó a gobernar en el 27 a. C.'],
    ['¿Qué idioma hablaban los romanos?', ['Latín', 'Griego moderno', 'Italiano', 'Árabe'], 'Del latín vienen el castellano, el catalán, el gallego, el francés y el italiano.'],
    ['¿Cómo llamaban los romanos a la península ibérica?', ['Hispania', 'Galia', 'Britania', 'Iberoamérica'], 'La Galia era más o menos la actual Francia.'],
    ['¿Qué número es XIV en números romanos?', ['14', '16', '9', '19'], 'X son 10 e IV son 4: 10 + 4 = 14.'],
    ['¿En qué año cayó el Imperio romano de Occidente?', ['476', '27 a. C.', '1492', '711'], 'Con esa fecha se suele dar por empezada la Edad Media.'],
    ['¿Quiénes luchaban en la arena del anfiteatro?', ['Los gladiadores', 'Los senadores', 'Los filósofos', 'Los escribas'], 'Muchos eran esclavos o prisioneros de guerra.', { img: 'casco' }]
  ] }
],
mates: [
  { nombre: 'Números y operaciones', q: [
    ['¿Cuánto es 3 + 4 × 2?', ['11', '14', '10', '24'], 'Primero se multiplica (4 × 2 = 8) y después se suma: 3 + 8 = 11.'],
    ['¿Cuánto es 5²?', ['25', '10', '7', '52'], '5² significa 5 × 5.'],
    ['¿Cuál de estos números es primo?', ['17', '15', '21', '27'], 'Solo se puede dividir entre 1 y 17. Los demás son múltiplos de 3.'],
    ['¿Cuánto es −3 + 5?', ['2', '−2', '8', '−8'], 'Desde −3 avanzas 5 pasos en la recta: −2, −1, 0, 1, 2.'],
    ['¿Cuál es la raíz cuadrada de 64?', ['8', '6', '32', '16'], 'Porque 8 × 8 = 64.'],
    ['¿Cuál es el mínimo común múltiplo de 4 y 6?', ['12', '24', '2', '10'], 'Es el menor número que está en las dos tablas. El 24 también es múltiplo común, pero no el menor.'],
    ['Por la mañana hay −4 °C y a mediodía, 7 °C. ¿Cuánto ha subido?', ['11 °C', '3 °C', '7 °C', '4 °C'], 'De −4 a 0 hay 4 grados, y de 0 a 7, otros 7.'],
    ['¿Entre qué número es divisible 135?', ['5', '2', '4', '10'], 'Acaba en 5, así que es divisible entre 5. No es par ni acaba en 0.'],
    ['¿Cuánto es (8 − 3) × 4?', ['20', '−4', '9', '32'], 'Los paréntesis van primero: 5 × 4 = 20.'],
    ['¿Cuánto es (−2) × (−6)?', ['12', '−12', '−8', '8'], 'Menos por menos da más.']
  ] },
  { nombre: 'Fracciones y porcentajes', q: [
    ['¿Qué fracción está pintada de naranja?', ['3/4', '1/4', '3/3', '4/3'], 'Hay 4 partes iguales y 3 están pintadas.', { img: 'frac:3:4' }],
    ['¿Qué fracción equivale a 1/2?', ['4/8', '2/6', '3/5', '1/4'], 'Si multiplicas arriba y abajo por 4, 1/2 se convierte en 4/8.'],
    ['¿Cuánto es el 10 % de 80?', ['8', '10', '80', '0,8'], 'Para hallar el 10 % basta con dividir entre 10.'],
    ['¿Cuánto es 1/4 + 2/4?', ['3/4', '3/8', '2/16', '1/2'], 'Con el mismo denominador se suman solo los numeradores.'],
    ['Una camiseta de 20 € tiene un 25 % de descuento. ¿Cuánto pagas?', ['15 €', '5 €', '10 €', '18 €'], 'El 25 % es la cuarta parte: 5 €. Pagas 20 − 5 = 15 €.'],
    ['¿Qué fracción está pintada de naranja?', ['2/6', '2/4', '4/6', '6/2'], 'Son 2 partes de 6. Simplificada es 1/3.', { img: 'frac:2:6' }],
    ['¿Cómo se escribe 0,5 en forma de porcentaje?', ['50 %', '5 %', '0,5 %', '500 %'], 'Se multiplica por 100: 0,5 × 100 = 50.'],
    ['¿Cuál de estas fracciones es mayor?', ['3/4', '1/2', '1/4', '2/8'], 'Como decimales son 0,75, 0,5, 0,25 y 0,25.'],
    ['¿Cuánto es 1/2 de 1/2?', ['1/4', '1', '2/2', '1/8'], 'La mitad de la mitad es un cuarto: 1/2 × 1/2 = 1/4.'],
    ['Con 3 entradas pagas 24 €. ¿Cuánto cuestan 5 entradas?', ['40 €', '29 €', '32 €', '120 €'], 'Una entrada cuesta 24 : 3 = 8 €, y 8 × 5 = 40 €.']
  ] },
  { nombre: 'Geometría y álgebra', q: [
    ['¿Qué figura es esta?', ['Hexágono', 'Pentágono', 'Octógono', 'Cuadrado'], 'Tiene 6 lados. Las celdas de un panal tienen esta forma.', { img: 'fig:6' }],
    ['¿Cuánto suman los ángulos de un triángulo?', ['180°', '90°', '360°', '270°'], 'Pasa en todos los triángulos planos, sean como sean.'],
    ['¿Qué tipo de ángulo es este?', ['Obtuso', 'Agudo', 'Recto', 'Llano'], 'Mide más de 90° y menos de 180°.', { img: 'ang:125' }],
    ['¿Cuál es el área de este rectángulo?', ['24 cuadrados', '10 cuadrados', '20 cuadrados', '12 cuadrados'], 'Base por altura: 6 × 4 = 24.', { img: 'cuadr:6:4' }],
    ['Si x + 7 = 12, ¿cuánto vale x?', ['5', '19', '7', '12'], 'Restas 7 a los dos lados: x = 12 − 7 = 5.'],
    ['¿Cuál es el perímetro de un cuadrado de 5 cm de lado?', ['20 cm', '25 cm', '10 cm', '15 cm'], 'Son 4 lados iguales: 4 × 5 = 20. El 25 sería el área, en cm².'],
    ['¿Cómo se escribe «el doble de un número» en álgebra?', ['2x', 'x + 2', 'x²', 'x : 2'], 'El doble es multiplicar por 2.'],
    ['El número π, que aparece en los círculos, vale aproximadamente…', ['3,14', '2,14', '4,13', '1,34'], 'Es la longitud de una circunferencia dividida entre su diámetro.'],
    ['Si 3x = 18, ¿cuánto vale x?', ['6', '15', '21', '54'], 'Divides los dos lados entre 3: x = 6.'],
    ['¿Cómo se llama un triángulo con los tres lados iguales?', ['Equilátero', 'Isósceles', 'Escaleno', 'Rectángulo'], 'El isósceles tiene dos lados iguales y el escaleno, ninguno.']
  ] }
],
naturales: [
  { nombre: "La Tierra en el universo", q: [
    ["¿Qué es el Sol?",["Una estrella","Un planeta","Un satélite","Un cometa"],"El Sol es una estrella: produce su propia luz. Los planetas solo reflejan la que les llega."],
    ["¿Qué planeta es este?",["Saturno","Marte","Venus","Mercurio"],"Es Saturno. Júpiter, Urano y Neptuno también tienen anillos, pero son mucho más difíciles de ver.",{"img":"saturno"}],
    ["La Tierra tarda ___ en dar una vuelta sobre sí misma.",["un día","una semana","un mes","un año"],"Ese giro se llama rotación y es la causa de que haya día y noche."],
    ["¿En qué imagen hay luna llena?",0,"En luna llena vemos iluminada toda la cara de la Luna que mira hacia la Tierra.",{"imgs":["lunaLlena","lunaNueva","lunaCuarto","lunaCreciente"]}],
    ["La Luna es el ___ natural de la Tierra.",["satélite","planeta","cometa","asteroide"],"Un satélite natural es un cuerpo que gira alrededor de un planeta."],
    ["¿Cuál es el planeta más grande del sistema solar?",["Júpiter","La Tierra","Saturno","Neptuno"],"Júpiter es tan grande que dentro cabrían más de mil Tierras."],
    ["La gráfica muestra cuántos días tarda cada planeta en dar la vuelta al Sol. ¿Qué barra es la Tierra?",["A","B","C","D"],"La Tierra tarda unos 365 días, o sea, un año. Las otras barras son Mercurio (A), Venus (B) y Marte (D).",{"g":[["A",88,"88 días"],["B",225,"225 días"],["C",365,"365 días"],["D",687,"687 días"]],"orden":true,"bien":2}],
    ["¿Cómo se llama la capa que señala la flecha?",["Núcleo","Manto","Corteza","Atmósfera"],"De fuera hacia dentro están la corteza, el manto y el núcleo, que es la capa más caliente.",{"img":"capas"}],
    ["El Sol, la Luna y la Tierra están alineados así. ¿Qué ocurre?",["Un eclipse de Sol","Un eclipse de Luna","Una luna llena","Una lluvia de estrellas"],"La Luna se pone delante del Sol y su sombra cae sobre una parte de la Tierra.",{"img":"eclipse"}],
    ["¿Por qué hay estaciones del año?",["Porque el eje de la Tierra está inclinado","Porque la Tierra se acerca y se aleja del Sol","Porque el Sol se apaga un poco en invierno","Porque la Luna nos tapa parte del calor"],"Por esa inclinación, los rayos del Sol llegan más directos a un hemisferio que al otro según la época del año."],
  ] },
  { nombre: "Aire, agua y rocas", q: [
    ["¿En qué imagen está el agua en estado sólido?",0,"El hielo es agua sólida. A nivel del mar, el agua pura se congela a 0 °C.",{"imgs":["cubito","gota","vapor","ola"]}],
    ["Cuando el agua líquida pasa a ser gas, decimos que se ___.",["evapora","condensa","congela","funde"],"La evaporación es el paso de líquido a gas. Cuando el gas vuelve a ser líquido, se condensa."],
    ["Esta gráfica muestra de qué está hecho el aire seco. ¿Qué gas es la barra A?",["Nitrógeno","Oxígeno","Dióxido de carbono","Hidrógeno"],"Casi cuatro quintas partes del aire son nitrógeno. La barra B es el oxígeno, el gas que necesitamos al respirar.",{"g":[["A",78,"78 %"],["B",21,"21 %"],["Otros",1,"1 %"]]}],
    ["¿Qué parte del ciclo del agua señala la flecha?",["Precipitación","Evaporación","Condensación","Infiltración"],"La precipitación es el agua que cae de las nubes: lluvia, nieve o granizo.",{"img":"ciclo"}],
    ["¿Cuál de estos minerales es el más duro?",["El diamante","El cuarzo","El yeso","El talco"],"En la escala de Mohs, el diamante tiene dureza 10, la máxima. El talco tiene la mínima, 1."],
    ["¿Cómo se llama la parte del volcán que señala la flecha?",["Cámara magmática","Cráter","Chimenea","Cono volcánico"],"En la cámara magmática se acumula el magma antes de subir por la chimenea.",{"img":"volcan"}],
    ["Así se reparte el agua de la Tierra. ¿Qué agua es la barra B?",["El agua dulce","El agua salada","El agua de los mares","El agua de los océanos"],"Solo un 2,5 % es agua dulce, y la mayor parte está en los glaciares y bajo tierra.",{"g":[["A",97.5,"97,5 %"],["B",2.5,"2,5 %"]]}],
    ["¿Qué rocas se forman cuando el magma se enfría?",["Las magmáticas","Las sedimentarias","Las metamórficas","Las calizas"],"También se llaman ígneas. El granito y el basalto son dos ejemplos."],
    ["¿Para qué nos sirve la capa de ozono?",["Filtra los rayos ultravioleta","Produce la lluvia","Mantiene la Luna en órbita","Frena el viento"],"El ozono absorbe gran parte de la radiación ultravioleta del Sol, que puede dañar a los seres vivos."],
    ["¿Qué gas de efecto invernadero sale del tubo de escape de un coche de gasolina?",["Dióxido de carbono","Oxígeno","Helio","Ozono"],"Al quemar gasolina se libera dióxido de carbono (CO₂), que retiene calor y contribuye al cambio climático."],
  ] },
  { nombre: "Los seres vivos", q: [
    ["¿De qué están formados todos los seres vivos?",["De células","De huesos","De hojas","De sangre"],"La célula es la unidad más pequeña con vida. Algunos seres vivos, como las bacterias, tienen solo una."],
    ["¿Cuál de estos animales es un anfibio?",0,"La rana nace en el agua y respira por branquias. De adulta respira por pulmones y también por la piel.",{"imgs":["rana","pez","pajaro","serpiente"]}],
    ["Las plantas fabrican su alimento mediante la ___.",["fotosíntesis","digestión","germinación","polinización"],"En la fotosíntesis usan la luz del Sol, agua y dióxido de carbono, y desprenden oxígeno."],
    ["¿Cuál de estos animales es un mamífero?",["El delfín","El tiburón","El pingüino","El cocodrilo"],"El delfín respira aire con pulmones y alimenta a sus crías con leche."],
    ["Fíjate en sus patas. ¿A qué grupo pertenece este animal?",["Arácnidos","Insectos","Crustáceos","Miriápodos"],"Las arañas tienen 8 patas. Los insectos tienen 6.",{"img":"arana"}],
    ["¿Cuál de estos seres vivos es un hongo?",0,"Las setas son hongos. No son plantas: no hacen la fotosíntesis y forman su propio reino.",{"imgs":["seta","flor","arbol","cactus"]}],
    ["¿Qué tienen todos los animales vertebrados?",["Columna vertebral","Cuatro patas","Pelo o plumas","Pulmones"],"Los peces, por ejemplo, son vertebrados aunque no tengan patas ni pelo."],
    ["La gráfica compara cuánto dura el embarazo de cuatro animales: ratón, gato, ser humano y elefante. ¿Qué barra es el ser humano?",["A","B","C","D"],"Unos 270 días son 9 meses. El ratón es A, el gato es B y el elefante es D. Son duraciones aproximadas.",{"g":[["A",20,"20 días"],["B",65,"65 días"],["C",270,"270 días"],["D",650,"650 días"]],"orden":true,"bien":2}],
    ["¿Qué tipo de célula es esta?",["Vegetal","Animal","Bacteriana","Un glóbulo rojo"],"Se reconoce por la pared celular, los cloroplastos verdes y la gran vacuola.",{"img":"celula"}],
    ["En un ecosistema, ¿quién descompone los restos de los seres muertos?",["Los hongos y las bacterias","Las plantas y las algas","Los animales herbívoros","Los grandes depredadores"],"Los descomponedores devuelven al suelo sustancias que las plantas vuelven a usar."],
  ] },
]
};
