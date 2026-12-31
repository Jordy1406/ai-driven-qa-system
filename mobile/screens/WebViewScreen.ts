import { androidId } from './platform';

/**
 * Layar "WebView" (menu samping): isi URL HTTPS lalu "Go To Site".
 * Diverifikasi lewat uiautomator dump (S-D1, 2026-12-30). HANYA Android.
 * - Field URL tidak punya accessibility id -> resource-id. Tombol punya accessibility id.
 * - Saat gagal memuat, app menampilkan dialog "Error" (alertTitle/message), lalu halaman "Error Loading Page".
 */
export class WebViewScreen {
  get urlField() {
    return $(androidId('urlET'));
  }

  get goButton() {
    return $('~Tap to view content of given url');
  }

  /** Dialog error milik app (AlertDialog bawaan Android: resource-id android:id/...) */
  get errorDialogTitle() {
    return $('id=android:id/alertTitle');
  }

  get errorDialogMessage() {
    return $('id=android:id/message');
  }

  get errorDialogOk() {
    return $('id=android:id/button1');
  }

  /** Halaman error di dalam app setelah dialog ditutup */
  get errorPageTitle() {
    return $(androidId('errorTV'));
  }

  get errorPageDescription() {
    return $(androidId('errorNameTV'));
  }

  /**
   * Tombol Login di halaman SauceDemo yang dimuat WebView (bukti halaman benar-benar tampil).
   * Konten web tidak punya accessibility id; di native context atribut HTML id="login-button" muncul sebagai
   * resource-id -> UiSelector (bukan XPath). Teks atribut elemen WebView sendiri terbaca kosong lewat Appium.
   */
  get siteLoginButton() {
    return $('-android uiautomator:new UiSelector().resourceId("login-button")');
  }

  async open(url: string) {
    await this.urlField.waitForDisplayed();
    await this.urlField.setValue(url);
    await this.goButton.click();
  }
}

export const webView = new WebViewScreen();
