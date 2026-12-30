import { catalog } from '../../screens/CatalogScreen';
import { menu } from '../../screens/MenuScreen';
import { permissionDialog } from '../../screens/PermissionDialog';
import { qrScanner } from '../../screens/QrScannerScreen';
import { geoLocation } from '../../screens/GeoLocationScreen';
import { webView } from '../../screens/WebViewScreen';
import { androidDevice } from '../../screens/androidDevice';
import { geoPoint, offlineError, permissions, webViewSite } from '../../test-data/device';

/**
 * S-D1: skenario kondisi device nyata, HANYA Android (izin runtime, lokasi, jaringan, rotasi lewat adb/Appium).
 * Semua perilaku diamati dulu di emulator API 34 + My Demo App 2.3.0 (uiautomator dump, 2026-12-30).
 *
 * Kandidat PLAYBOOK yang TIDAK dibuat karena app 2.3.0 tidak mendukungnya (dicek dari APK):
 * - Deep link: manifest tidak punya intent-filter VIEW/scheme apa pun -> tidak ada URL deep link.
 * - Dark mode: tema app Theme.MaterialComponents.Light (bukan DayNight), tidak ada resource night milik app.
 * - Bahasa ID/EN: string app hanya bahasa Inggris (terjemahan "in" hanya untuk library androidx/material).
 *
 * Urutan test penting untuk WebView: tiap spec = sesi baru (data app dibersihkan), jadi cache WebView kosong
 * saat test "internet mati" jalan. Kalau test online dijalankan lebih dulu, halaman bisa tampil dari cache.
 */
describe('Kondisi device Android', () => {
  beforeEach(async () => {
    await catalog.waitUntilLoaded();
  });

  afterEach(async () => {
    // Selalu kembalikan kondisi device, juga kalau test gagal di tengah jalan
    await androidDevice.networkOn();
    await androidDevice.restoreRotation();
    // Kembali ke katalog untuk test berikutnya (tanpa restart app, lihat catatan flaky di login.spec.ts)
    await androidDevice.bringAppToFront();
    // Dialog error WebView yang tertinggal (test gagal sebelum OK) menutupi tombol menu
    if (await webView.errorDialogOk.isDisplayed()) await webView.errorDialogOk.click();
    await menu.openItem('Catalog');
  });

  it('izin kamera: dialog izin sistem muncul saat buka QR Code Scanner, diizinkan -> preview kamera tampil @regression', async () => {
    await androidDevice.revokePermission(permissions.camera);
    await catalog.waitUntilLoaded();
    await menu.openItem('QR Code Scanner');
    await expect(permissionDialog.message).toHaveText(
      expect.stringContaining('take pictures and record video'),
    );
    await permissionDialog.allowWhileUsingApp();
    await expect(qrScanner.title).toHaveText('QR Code Scanner');
    await expect(qrScanner.cameraPreview).toBeDisplayed();
    expect(await androidDevice.isPermissionGranted(permissions.camera)).toBe(true);
  });

  // Klarifikasi (guardrail #6): perilaku saat izin kamera DITOLAK tidak tertulis di mana pun.
  // Teramati di 2.3.0: tolak 1x -> dialog muncul lagi; tolak 2x ("don't ask again") -> kembali ke katalog tanpa pesan.
  // Pertanyaan: kalau user menolak izin kamera, apa yang seharusnya tampil? Kembali ke katalog tanpa pesan
  // (perilaku sekarang), atau pesan penjelasan / tombol ke Settings? Dan apakah dialog boleh muncul 2x berturut-turut?
  it.skip('izin kamera ditolak -> (expected belum ditentukan) @regression', () => {});

  it('lokasi dari Appium (mock GPS) tampil sama persis di layar Geo Location @regression', async () => {
    await driver.setGeoLocation(geoPoint);
    await menu.openItem('Geo Location');
    await geoLocation.waitUntilLoaded();
    await expect(geoLocation.latitude).toHaveText(String(geoPoint.latitude));
    await expect(geoLocation.longitude).toHaveText(String(geoPoint.longitude));
  });

  it('internet mati: WebView menampilkan dialog Error ERR_INTERNET_DISCONNECTED lalu halaman error @regression', async () => {
    await androidDevice.networkOff();
    await menu.openItem('WebView');
    await webView.open(webViewSite.url);
    await expect(webView.errorDialogTitle).toHaveText(offlineError.dialogTitle);
    await expect(webView.errorDialogMessage).toHaveText(offlineError.code);
    await webView.errorDialogOk.click();
    await expect(webView.errorPageTitle).toHaveText(offlineError.pageTitle);
    await expect(webView.errorPageDescription).toHaveText(`Description: ${offlineError.code}`);
    await expect(webView.siteLoginButton).not.toBeDisplayed();
  });

  it('internet pulih: setelah gagal saat offline, situs yang sama berhasil dimuat di WebView @regression', async () => {
    await androidDevice.networkOff();
    await menu.openItem('WebView');
    await webView.open(webViewSite.url);
    await expect(webView.errorDialogTitle).toHaveText(offlineError.dialogTitle);
    await webView.errorDialogOk.click();

    await androidDevice.networkOn();
    await menu.openItem('WebView');
    await webView.open(webViewSite.url);
    await expect(webView.siteLoginButton).toHaveText(webViewSite.loginButtonText, { wait: 45_000 });
    await expect(webView.errorDialogTitle).not.toBeDisplayed();
  });

  // Expected "tetap portrait" berasal dari AndroidManifest app 2.3.0: MainActivity screenOrientation=portrait.
  // Klarifikasi kalau produk ingin mendukung landscape: test ini harus diubah (bukan dihapus).
  it('rotasi ke landscape: app tetap portrait dan isi keranjang tidak hilang @regression', async () => {
    await catalog.openFirstProduct();
    await catalog.addCurrentProductToCart();
    await expect(catalog.cartBadge).toHaveText('1');

    await androidDevice.requestLandscape();
    // Beri waktu sistem memproses permintaan rotasi; kalau app tidak dikunci, layar berputar dan test merah
    await driver
      .waitUntil(async () => (await driver.getOrientation()) === 'LANDSCAPE', {
        timeout: 5_000,
      })
      .catch(() => undefined);
    expect(await driver.getOrientation()).toBe('PORTRAIT');
    await expect(catalog.cartBadge).toHaveText('1');
    await expect(catalog.addToCartButton).toBeDisplayed();
  });
});
