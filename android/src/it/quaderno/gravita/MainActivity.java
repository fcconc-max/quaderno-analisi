package it.quaderno.gravita;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.ValueCallback;
import android.webkit.WebView;

/** Mostra la pagina inclusa nell'app. I progressi stanno nel localStorage della WebView. */
public class MainActivity extends Activity {
    private WebView web;

    @Override protected void onCreate(Bundle stato) {
        super.onCreate(stato);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    /** Il tasto Indietro chiude la mappa se è aperta, altrimenti mette l'app in secondo piano. */
    @Override public void onBackPressed() {
        web.evaluateJavascript("(()=>{const d=document.querySelector('dialog[open]');if(d)d.close();return !!d})()",
            new ValueCallback<String>() { // niente lambda: dalvik-exchange non le converte
                @Override public void onReceiveValue(String r) { if (!"true".equals(r)) moveTaskToBack(true); }
            });
    }

    @Override protected void onPause() { web.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
