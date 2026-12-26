import { androidId, normalizePrice, pick } from './platform';

/** Layar detail produk (setelah tap gambar produk di katalog). Android diverifikasi F2.2, iOS F3.5. */
export class ProductScreen {
  get title() {
    // iOS: nama produk = StaticText tanpa id, yang pertama tampil di dalam scroll view layar detail
    return $(
      pick(
        androidId('productTV'),
        '-ios class chain:**/XCUIElementTypeScrollView/**/XCUIElementTypeStaticText[`visible == 1`][1]',
      ),
    );
  }

  get price() {
    return $(pick(androidId('priceTV'), '~Price'));
  }

  get addToCartButton() {
    return $(pick('~Tap to add product to cart', '~AddToCart'));
  }

  /** Teks harga tanpa spasi ("$ 29.99" -> "$29.99"), supaya bisa dibandingkan dengan total di cart */
  async priceText() {
    return normalizePrice(await this.price.getText());
  }

  async waitUntilLoaded() {
    await this.addToCartButton.waitForDisplayed();
  }
}

export const product = new ProductScreen();
