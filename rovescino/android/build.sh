#!/bin/sh
# Crea rovescino/rovescino.apk. Su Ubuntu servono:
#   apt-get install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 default-jdk-headless
set -e
cd "$(dirname "$0")"
JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
KEY=${KEYSTORE:-$PWD/rovescino.keystore}   # non va in git: serve la stessa chiave per aggiornare l'app
rm -rf build; mkdir -p build/classes
[ -f "$KEY" ] || keytool -genkeypair -keystore "$KEY" -storepass android -keypass android -alias rovescino \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Rovescino"
javac -nowarn -source 8 -target 8 -bootclasspath "$JAR" -d build/classes $(find src -name '*.java')
dalvik-exchange --dex --output=build/classes.dex build/classes
aapt package -f -M AndroidManifest.xml -S res -A ../app -I "$JAR" -0 arsc -F build/base.apk
(cd build && aapt add base.apk classes.dex >/dev/null)
zipalign -f 4 build/base.apk build/allineato.apk
apksigner sign --ks "$KEY" --ks-pass pass:android --key-pass pass:android --out ../rovescino.apk build/allineato.apk
apksigner verify --min-sdk-version 21 --verbose ../rovescino.apk
rm -rf build ../rovescino.apk.idsig
