/**
 * Helper kondisi device Android (jaringan, rotasi, izin) lewat `mobile: shell`.
 * Butuh Appium dengan relaxedSecurity (sudah diset di wdio.shared.conf.ts).
 * HANYA Android: dipakai oleh specs/android/.
 * Perintah diverifikasi manual lewat adb di emulator Pixel_3a API 34 (S-D1, 2026-12-30).
 */
const APP_PACKAGE = 'com.saucelabs.mydemoapp.android';

const shell = (command: string, args: string[] = []) =>
  driver.execute('mobile: shell', { command, args }) as Promise<string>;

/** "Active default network: none" = tidak ada jaringan aktif (wifi & data mati) */
async function hasDefaultNetwork(): Promise<boolean> {
  const out = await shell('dumpsys', ['connectivity']);
  const line = out.split('\n').find((l) => l.includes('Active default network:')) ?? '';
  return !line.includes('none');
}

let savedRotation: { accelerometer: string; user: string } | undefined;

export const androidDevice = {
  /** Matikan wifi + data seluler, tunggu sampai Android benar-benar tidak punya jaringan */
  async networkOff() {
    await shell('svc', ['wifi', 'disable']);
    await shell('svc', ['data', 'disable']);
    await driver.waitUntil(async () => !(await hasDefaultNetwork()), {
      timeout: 20_000,
      timeoutMsg: 'Jaringan emulator masih aktif setelah svc wifi/data disable',
    });
  },

  /** Nyalakan lagi wifi + data, tunggu sampai ada jaringan default. WAJIB dipanggil di afterEach/after. */
  async networkOn() {
    await shell('svc', ['wifi', 'enable']);
    await shell('svc', ['data', 'enable']);
    await driver.waitUntil(hasDefaultNetwork, {
      timeout: 30_000,
      timeoutMsg: 'Jaringan emulator belum kembali setelah svc wifi/data enable',
    });
  },

  /**
   * Cabut izin dan hapus flag "sudah ditanya", supaya dialog izin sistem muncul lagi
   * (capability autoGrantPermissions memberi semua izin saat install).
   */
  async revokePermission(permission: string) {
    await shell('pm', ['revoke', APP_PACKAGE, permission]);
    await shell('pm', ['clear-permission-flags', APP_PACKAGE, permission, 'user-set', 'user-fixed']);
    // Android mematikan proses app saat izin yang sudah diberikan dicabut -> buka lagi app-nya
    await driver.activateApp(APP_PACKAGE);
  },

  /**
   * Minta sistem memutar layar ke landscape lewat setting rotasi (auto-rotate mati, user_rotation=1 = 90 derajat).
   * `driver.setOrientation('LANDSCAPE')` tidak bisa dipakai: UiAutomator2 menolak dengan
   * "Screen rotation cannot be changed ... Is it locked programmatically?" karena activity app dikunci portrait.
   * Nilai awal disimpan supaya restoreRotation() bisa mengembalikannya.
   */
  async requestLandscape() {
    savedRotation ??= {
      accelerometer: (await shell('settings', ['get', 'system', 'accelerometer_rotation'])).trim(),
      user: (await shell('settings', ['get', 'system', 'user_rotation'])).trim(),
    };
    await shell('settings', ['put', 'system', 'accelerometer_rotation', '0']);
    await shell('settings', ['put', 'system', 'user_rotation', '1']);
  },

  /** Kembalikan setting rotasi ke nilai sebelum requestLandscape(). WAJIB dipanggil di afterEach/after. */
  async restoreRotation() {
    if (!savedRotation) return;
    await shell('settings', ['put', 'system', 'user_rotation', savedRotation.user]);
    await shell('settings', ['put', 'system', 'accelerometer_rotation', savedRotation.accelerometer]);
    savedRotation = undefined;
  },

  /** Pastikan app di depan (aman dipanggil kalau app sudah terbuka) */
  async bringAppToFront() {
    await driver.activateApp(APP_PACKAGE);
  },

  async isPermissionGranted(permission: string): Promise<boolean> {
    const out = await shell('dumpsys', ['package', APP_PACKAGE]);
    return out.includes(`${permission}: granted=true`);
  },
};
