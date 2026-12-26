package it.quaderno.rovescino;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.ValueCallback;
import android.webkit.WebView;

/** Mostra il gioco, tutto contenuto nell'app: nessun server e nessun permesso di rete. */
public class MainActivity extends Activity implements ValueCallback<String> {
    private WebView web;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().setStatusBarColor(0xFF123D2B);
        getWindow().setNavigationBarColor(0xFF123D2B);
        web = new WebView(this);
        web.setBackgroundColor(0xFF123D2B);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setTextZoom(100);
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.indietro ? indietro() : false", this);
    }

    @Override
    public void onReceiveValue(String chiuso) {
        if (!"true".equals(chiuso)) finish();
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }
}
