import { catalog } from '../../screens/CatalogScreen';
import { product } from '../../screens/ProductScreen';
import { isIOS } from '../../screens/platform';

describe('Detail produk', () => {
  it('Android: detail produk menampilkan nama & harga yang sama dengan di katalog @regression', async function () {
    if (isIOS()) return this.skip(); // iOS punya test sendiri di bawah (harga katalog iOS tidak terbaca)
    const fromCatalog = await catalog.firstProductInfo();
    await catalog.openFirstProduct();
    await product.waitUntilLoaded();
    await expect(product.title).toHaveText(fromCatalog.name);
    await expect(product.price).toHaveText(fromCatalog.price!);
  });

  it('iOS: detail produk menampilkan nama yang sama dengan katalog & harga berformat valid @regression', async function () {
    if (!isIOS()) return this.skip();
    // Harga di katalog iOS tidak terbaca (label "Product Price", lihat docs/bug-reports/ios-catalog-price-a11y.md),
    // jadi harga TIDAK dibandingkan dengan katalog; hanya nama yang dibandingkan + format harga detail.
    const fromCatalog = await catalog.firstProductInfo();
    await catalog.openFirstProduct();
    await product.waitUntilLoaded();
    await expect(product.title).toHaveText(fromCatalog.name);
    await expect(product.price).toHaveText(expect.stringMatching(/^\$ ?\d+\.\d{2}$/));
  });
});
