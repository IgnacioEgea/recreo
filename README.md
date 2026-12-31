# Recreo (nombre provisional)
Juego educativo para Primaria y 1º de ESO. Web estática, sin instalación: abre `index.html`.
- `banco-primaria.js`, `banco-eso.js` y sus segundas tandas (`…2.js`): 720 preguntas (2 etapas, 6 asignaturas, 3 niveles de 20). Cada partida elige 10 y da prioridad a las menos vistas. La primera opción es la correcta. Añade las nuevas siempre al final: el progreso guarda la posición de cada pregunta.
- `CURRICULO.md`: de dónde sale el temario.
- `dibujos.js` y `dibujos2.js`: ilustraciones propias en SVG, figuras con parámetros (`reloj:3:30`, `frac:3:4`, `ccaa:Galicia`) y escenas del menú.
- `mapas.js`: trazados generados. España: Instituto Geográfico Nacional (CC BY 4.0) vía es-atlas. Mundo, Europa y ríos: Natural Earth (dominio público).
- `juego.js`: menú, partidas, repaso de fallos, voz, sonidos, perfil y logros. El progreso va en localStorage (`recreo-v1`); no cambies las claves.
