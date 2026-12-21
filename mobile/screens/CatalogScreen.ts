/**
 * Screen Object untuk Sauce Labs My Demo App (katalog produk).
 *
 * PENTING: locator di bawah adalah TITIK AWAL dan WAJIB dicek dulu di Appium Inspector
 * atau lewat mobile-mcp (Fase 2/3). Prioritas: accessibility id (~) > resource-id > XPath.
 * Logika test ada di specs/shared, locator per platform cukup diubah di sini.
 */
const isIOS = () => driver.isIOS;

export class CatalogScreen {
  // TODO(Fase 2/3): verifikasi locator ini
  get productTitles() {
    return isIOS() ? $$('~Product Name') : $$('id=com.saucelabs.mydemoapp.android:id/titleTV');
  }

  get firstProduct() {
    return isIOS()
      ? $('~Product Image')
      : $('(//android.widget.ImageView[@content-desc="Product Image"])[1]');
  }

  get addToCartButton() {
    return isIOS() ? $('~Add To Cart') : $('~Tap to add product to cart');
  }

  async waitUntilLoaded() {
    await this.firstProduct.waitForDisplayed({ timeout: 30_000 });
  }

  async openFirstProduct() {
    await this.firstProduct.click();
  }

  async addCurrentProductToCart() {
    await this.addToCartButton.waitForDisplayed();
    await this.addToCartButton.click();
  }
}

export const catalog = new CatalogScreen();
