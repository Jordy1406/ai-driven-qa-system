import { androidId, pick } from './platform';

/** Layar "My Cart". Android diverifikasi F2.2. */
export class CartScreen {
  get productTitles() {
    return $$(pick(androidId('titleTV')));
  }

  get itemCount() {
    return $(pick(androidId('itemsTV')));
  }

  get totalPrice() {
    return $(pick(androidId('totalPriceTV')));
  }

  get checkoutButton() {
    return $(pick('~Confirms products for checkout'));
  }

  async waitUntilLoaded() {
    await this.checkoutButton.waitForDisplayed();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

export const cart = new CartScreen();
