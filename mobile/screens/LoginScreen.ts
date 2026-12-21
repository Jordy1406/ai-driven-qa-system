import { androidId, pick } from './platform';

/** Layar Login. Android diverifikasi F2.2 (field tidak punya accessibility id -> resource-id). */
export class LoginScreen {
  get username() {
    return $(pick(androidId('nameET')));
  }

  get password() {
    return $(pick(androidId('passwordET')));
  }

  get loginButton() {
    return $(pick('~Tap to login with given credentials'));
  }

  /** Pesan error di bawah field username (mis. username kosong) */
  get usernameError() {
    return $(pick(androidId('nameErrorTV')));
  }

  /** Pesan error di bawah field password (password kosong / user terkunci) */
  get passwordError() {
    return $(pick(androidId('passwordErrorTV')));
  }

  async waitUntilLoaded() {
    await this.loginButton.waitForDisplayed();
  }

  async login(user: { username: string; password: string }) {
    await this.waitUntilLoaded();
    await this.username.setValue(user.username);
    // Selalu kosongkan dulu supaya sisa input test sebelumnya tidak terbawa
    await this.password.clearValue();
    if (user.password) await this.password.addValue(user.password);
    await this.loginButton.click();
  }
}

export const login = new LoginScreen();
