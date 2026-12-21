import { androidId, pick } from './platform';

/** Layar detail produk (setelah tap gambar produk di katalog). Android diverifikasi F2.2. */
export class ProductScreen {
  get title() {
    return $(pick(androidId('productTV')));
  }

  get price() {
    return $(pick(androidId('priceTV')));
  }

  get addToCartButton() {
    return $(pick('~Tap to add product to cart', '~Add To Cart'));
  }

  async waitUntilLoaded() {
    await this.addToCartButton.waitForDisplayed();
  }
}

export const product = new ProductScreen();
