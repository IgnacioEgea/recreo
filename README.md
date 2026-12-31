# Recreo (nombre provisional)
Juego educativo desde los 4 años hasta 2º de ESO. Web estática, sin instalación: abre `index.html`.
- Preguntas: 3.601. 4 años 525; 5 años 511; 6 a 8 años 526; 8 a 10 años 507; 10 a 12 años 520; 1º de ESO 504; 2º de ESO 508. Cada partida elige 10 (5 en 4 y 5 años) y da prioridad a las menos vistas. La primera opción es la correcta.
- `preguntas/*.txt`: aquí se escriben las preguntas nuevas, una por línea. `herramientas/mates.js`, `contar.js`, `contar5.js` e `ingles6.js` crean las de Matemáticas, contar y vocabulario de inglés con plantillas y datos fijos.
- `node herramientas/montar.js` genera `banco-mas-infantil.js`, `banco-mas-primaria.js`, `banco-mas-eso.js`, `banco-5anos.js` y `banco-2eso.js`. `node herramientas/validar.js` busca repetidas, opciones iguales y dibujos que faltan (con `--parecidas`, también las que se parecen).
- `banco-primaria*.js`, `banco-eso.js`, `banco-eso2.js` (segunda tanda de 1º) y `banco-infantil.js`: las primeras 900, escritas directamente.
- Añade siempre al final de cada lista y no borres ni reordenes: el progreso guarda la posición de cada pregunta.
- `CURRICULO.md`: de dónde sale el temario.
- `dibujos.js`, `dibujos2.js`, `dibujos3.js`, `dibujos4.js` y `dibujos5.js`: ilustraciones propias en SVG, figuras con parámetros (`reloj:3:30`, `frac:3:4`, `ccaa:Galicia`) y escenas del menú.
- `mapas.js`: trazados generados. España: Instituto Geográfico Nacional (CC BY 4.0) vía es-atlas. Mundo, Europa y ríos: Natural Earth (dominio público).
- `bancos.js`: descarga las preguntas (y los mapas) de cada etapa solo cuando hacen falta. Si añades un archivo de preguntas, ponlo en `GRUPOS`.
- `efectos.js`: fondo en capas, confeti y música (melodía propia creada con Web Audio, sin archivos). Respeta la opción de reducir movimiento.
- `juego.js`: menú, partidas, repaso de fallos, voz, sonidos, perfil y logros. El progreso va en localStorage (`recreo-v1`); no cambies las claves.
