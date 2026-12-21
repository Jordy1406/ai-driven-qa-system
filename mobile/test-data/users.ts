/**
 * Akun demo My Demo App Android (2.3.0). Sumber: daftar "Usernames / Password" yang DITAMPILKAN
 * di layar Login app itu sendiri (dibaca lewat page source Appium, F2.4 2026-12-21). Bukan data asli/PII.
 */
export const demoUsers = {
  standard: { username: 'bod@example.com', password: '10203040' },
  lockedOut: { username: 'alice@example.com', password: '10203040' },
  /** username diisi, password sengaja dikosongkan */
  missingPassword: { username: 'bod@example.com', password: '' },
};

/** Pesan error yang tampil di app (teks diamati langsung di emulator, bukan dikarang) */
export const loginMessages = {
  lockedOut: 'Sorry this user has been locked out.',
  passwordRequired: 'Enter Password',
};
