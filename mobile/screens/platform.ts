/**
 * Helper pemilih locator per platform.
 * Android: diverifikasi di emulator (F2.2, 2026-12-21, My Demo App 2.3.0) lewat page source Appium.
 * iOS: diverifikasi di iPhone 16 Pro simulator (F3.5, 2026-12-22, My Demo App 2.4.0) lewat page source Appium.
 * Kalau locator iOS belum ada, test langsung gagal dengan pesan jelas (lebih baik daripada menebak locator).
 */
export const isIOS = () => driver.isIOS;

/**
 * Simulator iOS (DEVICE=virtual). Di simulator Xcode 27 yang headless, keyboard software tidak bisa
 * ditutup lewat Appium dan menutupi form -> test yang butuh mengetik di form dilewati (lihat docs/ai-pitfalls.md).
 */
export const isIOSSimulator = () => driver.isIOS && process.env.DEVICE === 'virtual';

/** resource-id Android My Demo App, mis. androidId('cartTV') */
export const androidId = (id: string) => `id=com.saucelabs.mydemoapp.android:id/${id}`;

/** iOS predicate string (bukan XPath), hanya elemen yang sedang tampil (layar lain tetap ada di tree) */
export const iosVisible = (predicate: string) => `-ios predicate string:(${predicate}) AND visible == 1`;

export function pick(android: string, ios?: string): string {
  if (!isIOS()) return android;
  if (!ios) throw new Error(`Locator iOS untuk "${android}" belum diverifikasi (butuh dump page source iOS)`);
  return ios;
}

/** "$ 29.99" == "$29.99": layar iOS memakai spasi di detail/cart-item tapi tidak di total */
export const normalizePrice = (text: string) => text.replace(/\s+/g, '');
