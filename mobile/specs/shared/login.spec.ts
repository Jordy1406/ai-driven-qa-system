import { isIOS } from '../../screens/platform';
import { catalog } from '../../screens/CatalogScreen';
import { login } from '../../screens/LoginScreen';
import { menu } from '../../screens/MenuScreen';
import { demoUsers, loginMessages } from '../../test-data/users';

// Kredensial dibaca dari daftar demo yang ditampilkan di layar Login app (test-data/users.ts).
// Klarifikasi (guardrail #6): di app 2.3.0, password SALAH untuk bod@example.com dan username
// yang tidak terdaftar tetap DITERIMA (langsung masuk katalog, tanpa pesan error). Tidak ada aturan
// tertulis apakah ini sengaja, jadi skenario "password salah -> error" belum dibuat. Diganti
// 2 skenario gagal yang perilakunya jelas: user terkunci & password kosong.
// Urutan sengaja: skenario gagal dulu (tetap di layar Login), login sukses TERAKHIR.
// Tidak restart app di antara test: restart (clearApp + activateApp) di emulator RAM 8 GB
// sempat bikin UiAutomator2 timeout "root AccessibilityNodeInfo" (flaky, triase: Timing).
describe('Login', () => {
  before(async () => {
    await catalog.waitUntilLoaded();
    await menu.openLogin();
  });

  it('user terkunci tidak bisa login dan melihat pesan error @regression', async function () {
    // Klarifikasi iOS: daftar user app iOS 2.4.0 tidak memuat user terkunci (alice/john/visual/bob semua bisa login)
    // -> belum ada skenario terkunci yang bisa diamati. Tanya: user iOS mana yang terkunci (jika ada)?
    if (isIOS()) return this.skip();
    await login.login(demoUsers.lockedOut);
    await expect(login.passwordError).toHaveText(loginMessages.lockedOut);
    await expect(login.loginButton).toBeDisplayed();
  });

  it('password kosong -> pesan "Enter Password" @regression', async function () {
    // iOS: mengosongkan password memunculkan keyboard yang menutupi tombol Login di simulator, dan teks dialog
    // error password kosong iOS belum teramati. Verifikasi di iPhone asli (F3.4).
    if (isIOS()) return this.skip();
    await login.login(demoUsers.missingPassword);
    await expect(login.passwordError).toHaveText(loginMessages.passwordRequired);
    await expect(login.loginButton).toBeDisplayed();
  });

  it('login dengan akun demo yang ditampilkan di layar login -> kembali ke katalog @regression', async () => {
    await login.login(demoUsers.standard);
    await catalog.waitUntilLoaded();
    await expect(login.loginButton).not.toBeDisplayed();
    await expect(catalog.firstProduct).toBeDisplayed();
  });
});
