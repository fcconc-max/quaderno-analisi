#!/bin/sh
# Costruisce android/gravita.apk. Servono: aapt, dalvik-exchange, zipalign, apksigner, un JDK, npm e python3
# (su Ubuntu: apt install aapt dalvik-exchange zipalign apksigner default-jdk-headless).
# La chiave di firma resta fuori dal repository: con una chiave diversa Android rifiuta l'aggiornamento.
set -e
Q="$(cd "$(dirname "$0")" && pwd)"
L="${LAVORO:-$Q/.lavoro}"
CHIAVE="${CHIAVE:-$L/chiave.jks}"
mkdir -p "$L"; cd "$L"
[ -f android.jar ] || curl -fL -o android.jar https://repo1.maven.org/maven2/org/robolectric/android-all/14-robolectric-10818077/android-all-14-robolectric-10818077.jar
[ -d node_modules/katex ] && [ -d node_modules/@fontsource/literata ] || npm i --no-save katex@0.16.9 @fontsource/literata@5
rm -rf assets classi *.dex base.apk allineato.apk; mkdir -p assets classi
python3 - "$Q/../gravita" <<'PY'
# Copia la pagina sostituendo librerie e caratteri di rete con copie interne
import re,sys,glob,base64,shutil
src=sys.argv[1]; N='node_modules/'
b=lambda p:'data:font/woff2;base64,'+base64.b64encode(open(p,'rb').read()).decode()
css=open(N+'katex/dist/katex.min.css').read()
css=re.sub(r'src:url\((fonts/[^)]+\.woff2)\)[^;}]*',lambda m:'src:url(%s) format("woff2")'%b(N+'katex/dist/'+m[1]),css)
for w in(400,600):css+='@font-face{font-family:Literata;font-weight:%d;src:url(%s) format("woff2")}'%(w,b(N+'@fontsource/literata/files/literata-latin-%d-normal.woff2'%w))
open('assets/stile.css','w').write(css)
h=open(src+'/index.html').read()
h=re.sub(r'<link [^>]*fonts\.googleapis\.com[^>]*>\n','',h)
h=re.sub(r'https://cdnjs[^"]+katex\.min\.css','stile.css',h)
h=re.sub(r'https://cdnjs[^"]+katex\.min\.js','katex.min.js',h)
assert 'https://' not in h,'resta un indirizzo di rete'
open('assets/index.html','w').write(h)
shutil.copy(N+'katex/dist/katex.min.js','assets/')
for f in glob.glob(src+'/*.js'):shutil.copy(f,'assets/')
PY
aapt package -f -M "$Q/AndroidManifest.xml" -S "$Q/res" -A assets -I android.jar -F base.apk
javac -nowarn -source 8 -target 8 -classpath android.jar -d classi $(find "$Q/src" -name '*.java')
dalvik-exchange --dex --min-sdk-version=26 --output=classes.dex classi
aapt add base.apk classes.dex >/dev/null
zipalign -f 4 base.apk allineato.apk
[ -f "$CHIAVE" ] || keytool -genkeypair -keystore "$CHIAVE" -storepass gravita -alias gravita -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Gravita"
apksigner sign --ks "$CHIAVE" --ks-pass pass:gravita --out "$Q/gravita.apk" allineato.apk
rm -f "$Q/gravita.apk.idsig"
apksigner verify --verbose "$Q/gravita.apk" | head -4
