import { androidId, iosVisible, pick } from './platform';

/** Layar "My Cart". Android diverifikasi F2.2, iOS F3.5. */
export class CartScreen {
  get productTitles() {
    // iOS: StaticText pertama yang tampil di tiap sel tabel (judul/harga/qty tidak punya id)
    return $$(
      pick(
        androidId('titleTV'),
        '-ios class chain:**/XCUIElementTypeTable/XCUIElementTypeCell/XCUIElementTypeStaticText[`visible == 1`][1]',
      ),
    );
  }

  get itemCount() {
    return $(
      pick(
        androidId('itemsTV'),
        iosVisible('type == "XCUIElementTypeStaticText" AND name ENDSWITH " Items"'),
      ),
    );
  }

  get totalPrice() {
    // iOS: total = StaticText "$29.99" (tanpa spasi; harga item pakai spasi "$ 29.99")
    return $(
      pick(
        androidId('totalPriceTV'),
        iosVisible('type == "XCUIElementTypeStaticText" AND name MATCHES "^[$][0-9.,]+$"'),
      ),
    );
  }

  get checkoutButton() {
    return $(pick('~Confirms products for checkout', '~ProceedToCheckout'));
  }

  async waitUntilLoaded() {
    await this.checkoutButton.waitForDisplayed();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

export const cart = new CartScreen();
