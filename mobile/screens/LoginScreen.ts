import { androidId, isIOS, pick } from './platform';

/**
 * Layar Login. Android diverifikasi F2.2 (field tidak punya accessibility id -> resource-id).
 * iOS diverifikasi F3.5: field tanpa id (class chain per tipe), error muncul sebagai dialog alert (tombol ~OK).
 */
export class LoginScreen {
  get username() {
    return $(pick(androidId('nameET'), '-ios class chain:**/XCUIElementTypeTextField'));
  }

  get password() {
    return $(pick(androidId('passwordET'), '-ios class chain:**/XCUIElementTypeSecureTextField'));
  }

  get loginButton() {
    // iOS: "~Login" cocok dengan 3 elemen (judul, tombol, label tombol) -> pilih Button-nya saja
    return $(
      pick(
        '~Tap to login with given credentials',
        '-ios class chain:**/XCUIElementTypeButton[`name == "Login"`]',
      ),
    );
  }

  /** Pesan error di bawah field username (mis. username kosong). iOS: teks di dalam dialog alert. */
  get usernameError() {
    return $(pick(androidId('nameErrorTV'), '~Username is required'));
  }

  /** Pesan error di bawah field password (password kosong / user terkunci). iOS: teks dialog BELUM teramati. */
  get passwordError() {
    return $(pick(androidId('passwordErrorTV')));
  }

  /** iOS: tombol OK pada dialog alert error */
  get alertOk() {
    return $('~OK');
  }

  /** iOS: tombol nama user di daftar demo ("~nama" cocok dengan Button + StaticText -> pilih Button saja) */
  private iosUserShortcut = (username: string) =>
    `-ios class chain:**/XCUIElementTypeButton[\`name == "${username}"\`]`;

  async waitUntilLoaded() {
    await this.loginButton.waitForDisplayed();
  }

  async login(user: { username: string; password: string }) {
    await this.waitUntilLoaded();
    if (isIOS()) {
      // Daftar user demo di layar login: tap nama = mengisi username + password sekaligus (tanpa keyboard).
      // Mengetik memunculkan keyboard yang menutupi tombol Login di simulator (lihat docs/ai-pitfalls.md).
      await $(this.iosUserShortcut(user.username)).click();
    } else {
      await this.username.setValue(user.username);
      // Selalu kosongkan dulu supaya sisa input test sebelumnya tidak terbawa
      await this.password.clearValue();
      if (user.password) await this.password.addValue(user.password);
    }
    await this.loginButton.click();
  }
}

export const login = new LoginScreen();
