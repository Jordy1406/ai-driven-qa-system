import { pick } from './platform';

/** Menu samping (hamburger). Android diverifikasi F2.2. */
export class MenuScreen {
  get menuButton() {
    return $(pick('~View menu'));
  }

  get loginItem() {
    return $(pick('~Login Menu Item'));
  }

  async openLogin() {
    await this.menuButton.click();
    await this.loginItem.click();
  }
}

export const menu = new MenuScreen();
