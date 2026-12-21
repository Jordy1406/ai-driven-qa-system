import { catalog } from '../../screens/CatalogScreen';
import { product } from '../../screens/ProductScreen';

describe('Detail produk', () => {
  it('detail produk menampilkan nama & harga yang sama dengan di katalog @regression', async () => {
    const fromCatalog = await catalog.firstProductInfo();
    await catalog.openFirstProduct();
    await product.waitUntilLoaded();
    await expect(product.title).toHaveText(fromCatalog.name);
    await expect(product.price).toHaveText(fromCatalog.price);
  });
});
