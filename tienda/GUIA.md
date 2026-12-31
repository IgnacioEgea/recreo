# Publicar Recreo en Google Play y App Store

La app lleva todo el juego dentro y funciona sin internet. Está hecha con Capacitor 9 a partir de los mismos archivos que la web.

- Identificador: `io.github.ignacioegea.recreo`. **No se puede cambiar después de publicar.**
- Textos, icono y capturas: carpeta `ficha/`.

## Preparar los archivos

Con Node 24: `cd tienda && npm install && npm run preparar`. Repítelo cada vez que cambie el juego.

GitHub también compila las apps solo cuando cambia esta carpeta, o a mano en la pestaña **Actions > Apps > Run workflow**. Al terminar, abajo se descargan `recreo-android-prueba` (para instalar en una tableta Android) y el paquete de Google Play sin firmar.

## Google Play

1. Crea la cuenta de desarrollador en Play Console: pago único de 25 USD, mayor de 18 años y verificación de identidad.
2. Abre `tienda/android` con Android Studio (2026.1.4 o posterior) y usa **Build > Generate Signed App Bundle**. Guarda bien la clave y no la subas al repositorio.
3. Crea la app en Play Console, sube el `.aab` y rellena la ficha con `ficha/TEXTOS.md`. Al ser para niños se aplica la política de Familias.
4. Las cuentas personales nuevas deben hacer antes una prueba cerrada con al menos 12 personas apuntadas durante 14 días seguidos.

## App Store (iPad y iPhone)

1. Apúntate al Apple Developer Program (cuota anual; mira el precio actual en su web).
2. Hace falta un Mac con Xcode 27 o posterior. Abre `tienda/ios/App/App.xcodeproj`, elige tu equipo en **Signing & Capabilities** y usa **Product > Archive > Distribute App**.
3. En App Store Connect crea la app con el mismo identificador, rellena la ficha, las preguntas de edad y el estado de comerciante de la Unión Europea.
4. Si eliges la categoría Niños no puede haber enlaces externos sin control parental. La app ya va sin ellos.

Apple puede rechazar apps que parezcan solo una web. A favor: funciona sin internet, no muestra ninguna web y está adaptada al iPad.

## Subir una versión nueva

Sube `versionCode` y `versionName` en `android/app/build.gradle`, y `CURRENT_PROJECT_VERSION` y `MARKETING_VERSION` en Xcode.

Requisitos consultados el 31 de diciembre de 2026 en las páginas de ayuda de Google Play, Apple y Capacitor.
