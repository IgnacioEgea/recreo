# Compila para el simulador, instala en un iPad y comprueba que la app sigue abierta.
set -o pipefail
XC=$(ls -d /Applications/Xcode_*.app | grep -vi beta | sort -V | tail -1); sudo xcode-select -s "$XC"; echo "::notice title=Xcode::$(xcodebuild -version | tr '\n' ' ')"
cd ios/App
xcodebuild -project App.xcodeproj -scheme App -sdk iphonesimulator -configuration Debug -destination 'generic/platform=iOS Simulator' -derivedDataPath /tmp/dd CODE_SIGNING_ALLOWED=NO build > /tmp/xc.txt 2>&1 || { echo "::error title=iOS::$(grep -E 'error:' /tmp/xc.txt | sort -u | head -6 | tr '\n' ' ' | head -c 1500)"; tail -40 /tmp/xc.txt; exit 1; }
ID=$(xcrun simctl list devices available | grep iPad | head -1 | grep -oE '[0-9A-F-]{36}')
xcrun simctl boot "$ID"; xcrun simctl bootstatus "$ID" -b
xcrun simctl install "$ID" /tmp/dd/Build/Products/Debug-iphonesimulator/App.app
xcrun simctl launch "$ID" io.github.ignacioegea.recreo
sleep 25
VIVA=$(xcrun simctl spawn "$ID" launchctl list | grep -c 'io.github.ignacioegea.recreo')
echo "::notice title=iPad::App abierta en el simulador: $VIVA"
[ "$VIVA" -ge 1 ]
