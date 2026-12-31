# Instala la app en el emulador, la abre y pregunta a la propia página si el juego y la voz funcionan.
ID=io.github.ignacioegea.recreo
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb logcat -c
adb shell am start -W -n $ID/.MainActivity
sleep 20
PID=$(adb shell pidof $ID | tr -d '\r')
echo "::notice title=Fallos Android::$(adb logcat -d | grep -A6 'FATAL EXCEPTION' | grep -A6 "$ID" | head -6 | tr '\n' ' ' | grep . || echo ninguno)"
[ -n "$PID" ] || { echo "::error title=Android::La app no sigue abierta"; exit 1; }
adb forward tcp:9222 localabstract:webview_devtools_remote_$PID
node probar-android.js
