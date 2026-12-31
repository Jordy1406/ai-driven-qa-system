import { androidId, isIOS, pick } from './platform';

/**
 * Screen Object untuk Sauce Labs My Demo App (katalog produk + header).
 *
 * Android: locator diverifikasi lewat page source Appium di emulator (F2.2, app 2.3.0).
 * iOS: diverifikasi di simulator (F3.5, app 2.4.0). Prioritas: accessibility id (~) > resource-id. Tanpa XPath.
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
    // iOS: Button bernama "AddToCart" (label "Add To Cart"); "~Add To Cart" hanya mengenai StaticText di dalamnya
    return isIOS() ? $('~AddToCart') : $('~Tap to add product to cart');
  }

  /** Angka di ikon keranjang (header/tab). Tidak tampil kalau keranjang kosong. */
  get cartBadge() {
    // iOS: badge = StaticText berisi angka saja, tanpa id (di tab Cart). XCUITest menandainya visible=false di layar
    // detail, jadi tanpa filter visible; sebelum ada isi keranjang elemen ini tidak ada / tidak tampil.
    return $(
      pick(
        androidId('cartTV'),
        '-ios predicate string:type == "XCUIElementTypeStaticText" AND name MATCHES "^[0-9]+$"',
      ),
    );
  }

  get cartIcon() {
    return $(pick('~View cart', '~Cart-tab-item'));
  }

  async waitUntilLoaded() {
    await this.firstProduct.waitForDisplayed({ timeout: 30_000 });
  }

  /**
   * Nama + harga produk pertama. iOS: harga di katalog TIDAK terbaca (accessibility id menimpa teks:
   * semua label "Product Price"), jadi price = undefined dan harga diambil dari layar detail (lihat product.priceText()).
   */
  async firstProductInfo(): Promise<{ name: string; price?: string }> {
    await this.waitUntilLoaded();
    const name = await this.productTitles[0].getText();
    if (isIOS()) return { name };
    return { name, price: await this.productPrices[0].getText() };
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
