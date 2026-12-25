#!/bin/sh
# Crea sudoku-estremo.apk. Servono: aapt, zipalign, apksigner, javac, dalvik-exchange, android.jar (pacchetti Ubuntu/Debian) e una chiave di firma.
# Uso: CHIAVE=chiave.jks PASSWORD=... strumenti/crea-apk.sh
# La chiave non va mai messa nel repository: serve la stessa per poter aggiornare l'app installata.
set -eu
cd "$(dirname "$0")/.."
AJ=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
mkdir -p "$T/assets" "$T/gen" "$T/classi"
cp sudoku.html sudoku-motore.js sudoku-schemi.js "$T/assets/"
aapt package -f -m -J "$T/gen" -M android/AndroidManifest.xml -S android/res -A "$T/assets" -I "$AJ" -0 arsc -F "$T/a.apk"
javac -nowarn -source 8 -target 8 -bootclasspath "$AJ" -d "$T/classi" $(find android/src "$T/gen" -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output="$T/classes.dex" "$T/classi"
(cd "$T" && aapt add a.apk classes.dex >/dev/null)
zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$CHIAVE" --ks-pass env:PASSWORD --out sudoku-estremo.apk "$T/b.apk"
rm -f sudoku-estremo.apk.idsig
