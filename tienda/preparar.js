// Copia el juego a www/ para meterlo dentro de las apps de Android y de iPhone/iPad. Uso: npm run preparar
const fs = require('fs'), path = require('path'), raiz = path.join(__dirname, '..'), www = path.join(__dirname, 'www');
fs.rmSync(www, { recursive: true, force: true }); fs.mkdirSync(www);
let html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
const js = html.match(/[\w-]+\.js(?=")/g);
for (const f of [...js, 'laminas.js', 'mapas.js', 'estudio.js', 'extras.js', 'problemas.js', 'atlas', 'style.css', 'privacidad.html', 'icono.svg', 'icono-192.png', 'datos', 'fuentes', 'voces']) fs.cpSync(path.join(raiz, f), path.join(www, f), { recursive: true });
fs.copyFileSync(path.join(__dirname, 'voz-android.js'), path.join(www, 'voz-android.js'));
// La app no necesita el manifiesto web ni las etiquetas para compartir en redes; sí la voz del sistema en Android.
html = html.replace(/<link rel="manifest"[^>]*>\n?/, '').replace(/<meta property="og:[^>]*>\n?/g, '').replace(/<script/, '<script src="voz-android.js"></script>\n<script');
fs.writeFileSync(path.join(www, 'index.html'), html);
console.log('www/ listo');
