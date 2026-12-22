import { pick } from './platform';

/** Menu samping (hamburger). Android diverifikasi F2.2; iOS F3.5 (tab "More"). */
export class MenuScreen {
  get menuButton() {
    return $(pick('~View menu', '~More-tab-item'));
  }

  get loginItem() {
    // iOS: Button "LogOut-menu-item" (berlabel "Log In" saat belum login)
    return $(pick('~Login Menu Item', '~LogOut-menu-item'));
  }

  async openLogin() {
    await this.menuButton.click();
    await this.loginItem.click();
  }
}

export const menu = new MenuScreen();
