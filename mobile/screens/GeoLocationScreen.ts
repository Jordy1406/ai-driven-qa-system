import { androidId } from './platform';

/**
 * Layar "Geo Location" (menu samping). Teks layar sendiri menyebut koordinat bisa diubah lewat Appium.
 * Field tidak punya accessibility id -> resource-id. Diverifikasi lewat uiautomator dump (S-D1, 2026-12-30). HANYA Android.
 * Catatan: koordinat dibaca saat layar dibuka; perubahan lokasi saat layar sudah terbuka tidak langsung tampil.
 */
export class GeoLocationScreen {
  get title() {
    return $(androidId('locationTV'));
  }

  get latitude() {
    return $(androidId('latitudeTV'));
  }

  get longitude() {
    return $(androidId('longitudeTV'));
  }

  async waitUntilLoaded() {
    await this.title.waitForDisplayed();
  }
}

export const geoLocation = new GeoLocationScreen();
