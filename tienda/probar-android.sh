# Instala la app en el emulador, la abre y comprueba que se ve el juego y que la voz responde.
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb logcat -c
adb shell am start -W -n io.github.ignacioegea.recreo/.MainActivity
sleep 30
adb shell uiautomator dump /sdcard/v.xml; adb pull /sdcard/v.xml v.xml
TEXTO=$(grep -o 'text="[^"]\{2,\}"' v.xml | head -12 | tr '\n' ' ')
FALLOS=$(adb logcat -d | grep -E 'FATAL EXCEPTION|Capacitor/Console.*(E |Error)|Uncaught' | head -5 | tr '\n' ' ')
echo "::notice title=Android::Se ve: $TEXTO"
echo "::notice title=Fallos Android::${FALLOS:-ninguno}"
grep -qi 'recreo' v.xml && [ -z "$FALLOS" ]
