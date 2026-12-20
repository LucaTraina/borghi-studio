package app.borghistudio;

import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.Toast;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.HashMap;
import java.util.Map;

/**
 * Two web views in one app: Borghi Studio (the planner) and midjourney.com.
 * The planner sends prompts to a small helper script that this activity injects in the Midjourney page;
 * the helper sends the finished images back. Nothing else is added to either page.
 */
public class MainActivity extends Activity {
    static final String APP_URL = "https://lucatraina.github.io/borghi-studio/";
    static final String APP_HOST = "lucatraina.github.io";
    static final String MJ_URL = "https://www.midjourney.com/imagine";
    static final int REQ_FILE = 7;

    WebView appView, mjView;
    Button btnApp, btnMj;
    volatile String bridgeSrc = null;
    ValueCallback<Uri[]> fileCb;
    final Map<String, OutputStream> saves = new HashMap<>();
    final Map<String, Uri> saveUris = new HashMap<>();

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setFitsSystemWindows(true);
        FrameLayout stack = new FrameLayout(this);
        root.addView(stack, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));

        mjView = new WebView(this);
        appView = new WebView(this);
        stack.addView(mjView, new FrameLayout.LayoutParams(-1, -1));
        stack.addView(appView, new FrameLayout.LayoutParams(-1, -1));
        appView.setBackgroundColor(Color.WHITE);
        mjView.setBackgroundColor(Color.BLACK);

        LinearLayout bar = new LinearLayout(this);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        bar.setBackgroundColor(Color.parseColor("#1d1c1a"));
        bar.setGravity(Gravity.CENTER);
        btnApp = tab("Borghi Studio");
        btnMj = tab("Midjourney");
        bar.addView(btnApp, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        bar.addView(btnMj, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        root.addView(bar, new LinearLayout.LayoutParams(-1, -2));
        setContentView(root);
        btnApp.setOnClickListener(v -> show(false));
        btnMj.setOnClickListener(v -> show(true));

        setup(appView);
        setup(mjView);
        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(mjView, true);

        appView.addJavascriptInterface(new AppBridge(), "BSNative");
        mjView.addJavascriptInterface(new MjBridge(), "BSNativeMJ");

        appView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (APP_HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
                return true;
            }
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return mjFileResponse(r); }
        });
        try {
            android.webkit.ServiceWorkerController.getInstance().setServiceWorkerClient(new android.webkit.ServiceWorkerClient() {
                @Override
                public WebResourceResponse shouldInterceptRequest(WebResourceRequest r) { return mjFileResponse(r); }
            });
        } catch (Exception e) { }
        appView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                try {
                    Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                    i.addCategory(Intent.CATEGORY_OPENABLE);
                    i.setType("*/*");
                    i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                    startActivityForResult(i, REQ_FILE);
                } catch (Exception e) { fileCb = null; return false; }
                return true;
            }
        });
        appView.setDownloadListener((url, ua, cd, mime, len) -> {
            if (url != null && url.startsWith("http")) { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { } }
        });

        mjView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView v, String url) { inject(); }
        });
        mjView.setWebChromeClient(new WebChromeClient());

        if (b == null) {
            appView.loadUrl(APP_URL);
            mjView.loadUrl(MJ_URL);
        } else {
            appView.restoreState(b.getBundle("app"));
            mjView.restoreState(b.getBundle("mj"));
        }
        show(false);
    }

    Button tab(String t) {
        Button x = new Button(this);
        x.setText(t);
        x.setAllCaps(false);
        x.setTextColor(Color.WHITE);
        x.setBackgroundColor(Color.TRANSPARENT);
        return x;
    }

    void setup(WebView w) {
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setSupportMultipleWindows(false);
        s.setJavaScriptCanOpenWindowsAutomatically(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
    }

    void show(boolean mj) {
        (mj ? mjView : appView).bringToFront();
        btnMj.setAlpha(mj ? 1f : .55f);
        btnApp.setAlpha(mj ? .55f : 1f);
        showingMj = mj;
    }
    boolean showingMj = false;

    /** Put the helper in the Midjourney page (only there, never on the sign-in pages). */
    void inject() {
        final String src = bridgeSrc;
        if (src == null) return;
        String url = mjView.getUrl();
        if (url == null) return;
        String host = Uri.parse(url).getHost();
        if (host == null || !host.endsWith("midjourney.com")) return;
        mjView.evaluateJavascript("(function(){" + src + ";bsBridgeMain('native')})()", null);
    }

    /** Images fetched by the helper are handed to the planner as ordinary files under /__mj/. */
    WebResourceResponse mjFileResponse(WebResourceRequest r) {
        Uri u = r.getUrl();
        String p = u.getPath();
        if (!APP_HOST.equals(u.getHost()) || p == null || !p.contains("/__mj/")) return null;
        Map<String, String> h = new HashMap<>();
        h.put("Cache-Control", "no-store");
        try {
            WebResourceResponse resp = new WebResourceResponse("image/png", null, new FileInputStream(mjFile(p.substring(p.lastIndexOf('/') + 1))));
            resp.setResponseHeaders(h);
            return resp;
        } catch (Exception e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, new java.io.ByteArrayInputStream(new byte[0]));
        }
    }

    File mjFile(String name) {
        File d = new File(getCacheDir(), "mj");
        d.mkdirs();
        return new File(d, name.replaceAll("[^A-Za-z0-9._-]", "_"));
    }

    /** Called by the planner page. */
    class AppBridge {
        @JavascriptInterface public void setBridge(String src) { bridgeSrc = src; runOnUiThread(() -> inject()); }
        @JavascriptInterface public void toMJ(final String json) {
            runOnUiThread(() -> mjView.evaluateJavascript("window.__bsIn&&window.__bsIn(" + json + ")", null));
        }
        @JavascriptInterface public void showMJ() { runOnUiThread(() -> show(true)); }
        @JavascriptInterface public void showApp() { runOnUiThread(() -> show(false)); }
        @JavascriptInterface public void reloadMJ() { runOnUiThread(() -> mjView.loadUrl(MJ_URL)); }
        @JavascriptInterface public void fileDone(String name) { try { mjFile(name).delete(); } catch (Exception e) { } }
        @JavascriptInterface public int version() { return 1; }

        /** Save a file made by the planner into Download/Borghi Studio. */
        @JavascriptInterface public String saveBegin(String name, String mime) {
            try {
                ContentValues cv = new ContentValues();
                cv.put(MediaStore.Downloads.DISPLAY_NAME, name.replaceAll("[\\\\/:*?\"<>|]", "_"));
                if (mime != null && mime.length() > 0) cv.put(MediaStore.Downloads.MIME_TYPE, mime);
                cv.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/Borghi Studio");
                Uri u = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                if (u == null) return "";
                OutputStream o = getContentResolver().openOutputStream(u);
                if (o == null) return "";
                String id = "s" + System.nanoTime();
                synchronized (saves) { saves.put(id, o); saveUris.put(id, u); }
                return id;
            } catch (Exception e) { return ""; }
        }
        @JavascriptInterface public boolean saveChunk(String id, String b64) {
            try {
                OutputStream o;
                synchronized (saves) { o = saves.get(id); }
                if (o == null) return false;
                o.write(Base64.decode(b64, Base64.DEFAULT));
                return true;
            } catch (Exception e) { return false; }
        }
        @JavascriptInterface public boolean saveEnd(String id, final String label) {
            try {
                OutputStream o;
                synchronized (saves) { o = saves.remove(id); saveUris.remove(id); }
                if (o == null) return false;
                o.close();
                if (label != null && label.length() > 0) runOnUiThread(() -> Toast.makeText(MainActivity.this, label, Toast.LENGTH_LONG).show());
                return true;
            } catch (Exception e) { return false; }
        }
    }

    /** Called by the helper inside the Midjourney page. */
    class MjBridge {
        @JavascriptInterface public void toApp(final String json) {
            runOnUiThread(() -> appView.evaluateJavascript("window.__bsFromMJ&&window.__bsFromMJ(" + json + ")", null));
        }
        @JavascriptInterface public boolean chunk(String name, String b64, boolean first) {
            try (FileOutputStream o = new FileOutputStream(mjFile(name), !first)) {
                o.write(Base64.decode(b64, Base64.DEFAULT));
                return true;
            } catch (Exception e) { return false; }
        }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req != REQ_FILE) { super.onActivityResult(req, res, data); return; }
        if (fileCb == null) return;
        Uri[] out = null;
        if (res == RESULT_OK && data != null) {
            if (data.getClipData() != null) {
                int n = data.getClipData().getItemCount();
                out = new Uri[n];
                for (int i = 0; i < n; i++) out[i] = data.getClipData().getItemAt(i).getUri();
            } else if (data.getData() != null) out = new Uri[]{data.getData()};
        }
        fileCb.onReceiveValue(out);
        fileCb = null;
    }

    @Override
    public void onBackPressed() {
        if (showingMj) { if (mjView.canGoBack()) mjView.goBack(); else show(false); }
        else if (appView.canGoBack()) appView.goBack();
        else moveTaskToBack(true);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        Bundle a = new Bundle(), m = new Bundle();
        appView.saveState(a);
        mjView.saveState(m);
        out.putBundle("app", a);
        out.putBundle("mj", m);
    }
}
