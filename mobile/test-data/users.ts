/**
 * Akun demo My Demo App Android (2.3.0). Sumber: daftar "Usernames / Password" yang DITAMPILKAN
 * di layar Login app itu sendiri (dibaca lewat page source Appium, F2.4 2026-12-21). Bukan data asli/PII.
 * iOS (app 2.4.0, F3.5): daftar di layar Login berisi bob@, alice@, john@, visual@ (password sama) dan TIDAK ada
 * user terkunci (semuanya bisa login), jadi `lockedOut` hanya berlaku di Android.
 * `standard` platform-aware: dibaca saat dipakai (driver baru ada saat test jalan).
 */
const androidStandard = { username: 'bod@example.com', password: '10203040' };
const iosStandard = { username: 'bob@example.com', password: '10203040' };

export const demoUsers = {
  get standard() {
    return driver.isIOS ? iosStandard : androidStandard;
  },
  lockedOut: { username: 'alice@example.com', password: '10203040' },
  /** username diisi, password sengaja dikosongkan */
  missingPassword: { username: 'bod@example.com', password: '' },
};

/** Pesan error yang tampil di app (teks diamati langsung di emulator, bukan dikarang) */
export const loginMessages = {
  lockedOut: 'Sorry this user has been locked out.',
  passwordRequired: 'Enter Password',
};
