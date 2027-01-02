# Recreo (nombre provisional)
Juego educativo desde los 4 años hasta 2º de Bachillerato, con un modo de inglés de B1 a C2 y profesional. Web estática, sin instalación: abre `index.html`.
- Preguntas: 7.665 (el recuento por curso sale al ejecutar `empaquetar.js`). Cada partida elige 10 (5 en 4 y 5 años) y da prioridad a las menos vistas. La primera opción es la correcta.
- `preguntas/*.txt`: aquí se escriben las preguntas nuevas, una por línea. `herramientas/mates.js`, `contar.js`, `contar5.js` e `ingles6.js` crean las de Matemáticas, contar y vocabulario de inglés con plantillas y datos fijos.
- `node herramientas/montar.js` genera en `bancos/` los archivos `banco-mas-infantil.js`, `banco-mas-primaria.js`, `banco-mas-eso.js`, `banco-5anos.js` y `banco-2eso.js`. `node herramientas/validar.js` busca repetidas, opciones iguales y dibujos que faltan (con `--parecidas`, también las que se parecen).
- En `bancos/`: `banco-primaria*.js`, `banco-eso.js`, `banco-eso2.js` (segunda tanda de 1º) y `banco-infantil.js`: las primeras 900, escritas directamente.
- `reparto.js`: qué preguntas de Primaria van a 2º, 4º y 6º; el resto van a 1º, 3º y 5º. Al añadir preguntas de Primaria, apunta aquí las del segundo curso de cada pareja.
- `node herramientas/empaquetar.js`: **siempre antes de publicar**, aunque solo cambie el código. Genera `datos/*.js` (un archivo por curso, lo que descarga el navegador) y `sw.js` (juego sin conexión).
- Añade siempre al final de cada lista y no borres ni reordenes: el progreso guarda la posición de cada pregunta.
- `preguntas/cursos/*.txt`: los bancos nuevos, uno por curso, con definiciones, fórmulas, piezas, cuentas a mano, lecturas y escuchas. El formato está explicado al principio de `herramientas/cursos.js`.
- `estudio.js`: modo «Estudiar» (apuntes, tarjetas, preguntas sin prisa, mapas, cuerpo humano, siluetas y mapas mentales). No da estrellas; solo apunta qué temas se han visto y la mejor ronda de cada mapa.
- `atlas/*.js`: los mapas mudos, generados con `herramientas/mapas/atlas.js` (Instituto Geográfico Nacional, CC BY 4.0, y Natural Earth). `atlas/cuerpo-*.js`: esqueleto, órganos y partes del cuerpo, dibujados por `herramientas/mapas/cuerpo.js`. `preguntas/mentales.txt`: los mapas mentales; `preguntas/iconos-mentales.txt`: el dibujo de cada rama.
- `recreo.js` y `laminas.js` los genera `empaquetar.js` juntando los demás archivos: no los edites. El primero basta para ver el menú y el segundo trae los dibujos.
- `cuentas.js`: cuentas a mano y la pizarra que se abre junto a cualquier pregunta con el botón «Dibujar».
- `juegos.js`: ahorcado con pistas, sopa de letras, parejas, mapas, el cuerpo, un minuto y rompecabezas. Usan las definiciones del curso y se ajustan a la edad y a la pantalla.
- `extras.js`: reto del día, duelo por turnos, premios, examen, problemas, ajustes, copia del progreso y familias. Se descarga la primera vez que se abre una de esas pantallas.
- `problemas.js`: problemas paso a paso con números que cambian. Tras tocarlos, `node herramientas/probar-problemas.js` (añade `todos` para leerlos).
- `diario.js`: repaso a 1, 3 y 7 días y registro diario para las familias. `ropa.js`: premios del personaje.
- `iconos.js`: icono y colores de cada materia (diseño de mayores y mapas mentales).
- `CURRICULO.md`: de dónde sale el temario.
- `dibujos.js`, `dibujos2.js`, `dibujos3.js`, `dibujos4.js`, `dibujos5.js`, `dibujos6.js` y `dibujos7.js`: ilustraciones propias en SVG, figuras con parámetros (`reloj:3:30`, `frac:3:4`, `ccaa:Galicia`) y escenas del menú.
- `mapas.js`: trazados generados. España: Instituto Geográfico Nacional (CC BY 4.0) vía es-atlas. Mundo, Europa y ríos: Natural Earth (dominio público).
- `bancos.js`: descarga las preguntas del curso elegido cuando hacen falta. `mapas.js` solo se baja si la partida tiene mapas.
- `recreo.webmanifest`, `icono-*.png` y `captura-*.png`: app instalable desde el navegador (botón «Descargar la app» del menú). Con la app instalada se guardan todos los cursos para jugar sin conexión.
- `efectos.js`: fondo en capas, confeti y música (melodía propia creada con Web Audio, sin archivos). Respeta la opción de reducir movimiento.
- `explica/*.txt`: la segunda explicación de cada pregunta de Primaria y ESO, una línea `número|texto`. `nombres.js`: cómo se llama cada dibujo («la vaca»), para decir al niño qué ha tocado.
- `lectura.js`: qué se lee en voz alta en cada momento. `voz.js`: lo dice con las frases grabadas de `voces/` (mujer y hombre) o, si falta alguna, con la voz del dispositivo. Para grabar más: `herramientas/voces/LEEME.md`.
- `carrera.js`: el final de cada nivel, con el avatar saltando por casillas hasta la meta.
- `juego.js`: menú, partidas, repaso de fallos, voz, sonidos, perfil y logros. El progreso va en localStorage (`recreo-v1`); no cambies las claves.

## Apps para las tiendas

`tienda/` tiene los proyectos de Android y de iPhone/iPad, los textos y las capturas. Los pasos están en `tienda/GUIA.md`. GitHub Actions (`.github/workflows/apps.yml`) compila las dos apps y comprueba que arrancan; no publica nada.

## Idiomas
`idiomas/menus.txt`, `infantil.txt` y `nombres.txt`: una línea por frase, `castellano | català | euskara | galego`. `empaquetar.js` los convierte en `datos/ca.js`, `eu.js` y `gl.js`; `idioma.js` los aplica. Lo que no está traducido sale en castellano. Las traducciones están sin revisar por hablantes nativos.

## Iconos y capturas
`node herramientas/iconos.js` genera todos los iconos y las pantallas de inicio. `node herramientas/capturas.js <dirección>` genera las capturas de la web y de las tiendas. Los dos necesitan Playwright.
