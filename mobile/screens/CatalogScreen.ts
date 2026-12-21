import { androidId, isIOS, pick } from './platform';

/**
 * Screen Object untuk Sauce Labs My Demo App (katalog produk + header).
 *
 * Android: locator diverifikasi lewat page source Appium di emulator (F2.2, app 2.3.0).
 * Prioritas: accessibility id (~) > resource-id. Tanpa XPath.
 * iOS: TODO(Fase 3) verifikasi di Appium Inspector / mobile-mcp.
 * Catatan: WebdriverIO di repo ini pakai strict selector -> `$()` yang cocok >1 elemen error,
 * jadi untuk "produk pertama" pakai `$$()[0]`.
 */
export class CatalogScreen {
  get productTitles() {
    return isIOS() ? $$('~Product Name') : $$('~Product Title');
  }

  get productPrices() {
    return $$(pick('~Product Price'));
  }

  get firstProduct() {
    return $$('~Product Image')[0]; // sama di Android & iOS
  }

  /** Tombol "Add to cart" di layar detail produk */
  get addToCartButton() {
    return isIOS() ? $('~Add To Cart') : $('~Tap to add product to cart');
  }

  /** Angka di ikon keranjang (header). Tidak tampil kalau keranjang kosong. */
  get cartBadge() {
    return $(pick(androidId('cartTV')));
  }

  get cartIcon() {
    return $(pick('~View cart'));
  }

  async waitUntilLoaded() {
    await this.firstProduct.waitForDisplayed({ timeout: 30_000 });
  }

  async firstProductInfo() {
    await this.waitUntilLoaded();
    return {
      name: await this.productTitles[0].getText(),
      price: await this.productPrices[0].getText(),
    };
  }

  async openFirstProduct() {
    await this.firstProduct.click();
  }

  async addCurrentProductToCart() {
    await this.addToCartButton.waitForDisplayed();
    await this.addToCartButton.click();
  }

  async openCart() {
    await this.cartIcon.click();
  }
}

export const catalog = new CatalogScreen();
