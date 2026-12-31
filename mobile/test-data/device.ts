/**
 * Data untuk skenario kondisi device Android (S-D1). Sintetis, bukan data pengguna.
 * Sumber teks yang diharapkan: diamati langsung di emulator API 34 + My Demo App 2.3.0 (uiautomator dump, 2026-12-30).
 */

/** Koordinat sintetis (Monas, Jakarta). Nilai dipilih yang tampil persis sama di layar (format Double Java). */
export const geoPoint = { latitude: -6.2088, longitude: 106.8456, altitude: 0 };

/** Situs untuk layar WebView: target latihan web repo ini (SauceDemo). Hanya 1 kali buka halaman, bukan load test. */
export const webViewSite = {
  url: 'https://www.saucedemo.com',
  loginButtonText: 'Login', // tombol login halaman SauceDemo
};

/** Teks yang tampil saat internet mati (dialog + halaman error milik app) */
export const offlineError = {
  dialogTitle: 'Error',
  code: 'net::ERR_INTERNET_DISCONNECTED',
  pageTitle: 'Error Loading Page',
};

export const permissions = {
  camera: 'android.permission.CAMERA',
};
