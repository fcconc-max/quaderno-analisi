package it.quaderno.sudoku;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.ValueCallback;
import android.webkit.WebView;

/** Mostra sudoku.html, che sta dentro l'app. Nessun permesso, nessun accesso a internet. */
public class Gioco extends Activity {
  // Indietro: chiude il foglio aperto, poi torna alla pagina principale, poi esce.
  private static final String INDIETRO =
      "(function(){var d=document.querySelector('dialog[open]');if(d){d.close();return true}"
      + "if(location.hash&&location.hash!=='#casa'){location.hash='casa';return true}return false})()";
  private WebView web;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    web = new WebView(this);
    web.setBackgroundColor(getResources().getColor(R.color.sfondo, getTheme()));
    web.getSettings().setJavaScriptEnabled(true);
    web.getSettings().setDomStorageEnabled(true);
    web.getSettings().setAllowFileAccess(false);
    web.getSettings().setTextZoom(100);
    setContentView(web);
    web.loadUrl("file:///android_asset/sudoku.html");
  }
  @Override protected void onPause() { web.onPause(); super.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }
  @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
  @Override public void onBackPressed() {
    web.evaluateJavascript(INDIETRO, new ValueCallback<String>() {
      @Override public void onReceiveValue(String fatto) { if (!"true".equals(fatto)) finish(); }
    });
  }
}
