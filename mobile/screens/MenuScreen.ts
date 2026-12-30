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

  /**
   * Android: item menu selain Login tidak punya accessibility id (content-desc kosong, dicek S-D1 2026-12-30),
   * jadi dipilih lewat UiSelector resource-id + teks item (bukan XPath). iOS belum diverifikasi.
   */
  async openItem(label: 'QR Code Scanner' | 'Geo Location' | 'WebView' | 'Catalog') {
    await this.menuButton.click();
    const item = $(
      pick(
        `-android uiautomator:new UiSelector().resourceId("com.saucelabs.mydemoapp.android:id/itemTV").text("${label}")`,
      ),
    );
    await item.waitForDisplayed();
    await item.click();
  }

  async openLogin() {
    await this.menuButton.click();
    await this.loginItem.click();
  }
}

export const menu = new MenuScreen();
