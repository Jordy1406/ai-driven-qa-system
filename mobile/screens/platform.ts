/**
 * Helper pemilih locator per platform.
 * Android: sudah diverifikasi di emulator (F2.2, 2026-12-21, My Demo App 2.3.0) lewat page source Appium.
 * iOS: belum diverifikasi. Kalau locator iOS belum diisi, test langsung gagal dengan pesan jelas
 * (lebih baik daripada menebak locator). TODO(Fase 3): isi cabang iOS di F3.5.
 */
export const isIOS = () => driver.isIOS;

/** resource-id Android My Demo App, mis. androidId('cartTV') */
export const androidId = (id: string) => `id=com.saucelabs.mydemoapp.android:id/${id}`;

export function pick(android: string, ios?: string): string {
  if (!isIOS()) return android;
  if (!ios) throw new Error(`TODO(Fase 3): locator iOS untuk "${android}" belum diverifikasi`);
  return ios;
}

/** Mulai dari state bersih: data app dihapus lalu app dibuka lagi (keranjang kosong, belum login). */
export async function resetApp() {
  if (isIOS()) throw new Error('TODO(Fase 3): resetApp untuk iOS belum dibuat');
  const appId = await driver.getCurrentPackage();
  await driver.execute('mobile: clearApp', { appId });
  await driver.activateApp(appId);
}
