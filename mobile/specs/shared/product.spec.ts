import { catalog } from '../../screens/CatalogScreen';
import { product } from '../../screens/ProductScreen';

describe('Detail produk', () => {
  it('detail produk menampilkan nama & harga yang sama dengan di katalog @regression', async () => {
    const fromCatalog = await catalog.firstProductInfo();
    await catalog.openFirstProduct();
    await product.waitUntilLoaded();
    await expect(product.title).toHaveText(fromCatalog.name);
    if (fromCatalog.price !== undefined) {
      await expect(product.price).toHaveText(fromCatalog.price);
    } else {
      // iOS: harga di katalog tidak terbaca (label "Product Price"), jadi tidak bisa dibandingkan dengan detail.
      // Pengganti yang bisa dipastikan: harga detail berformat mata uang. Lihat pertanyaan di docs/PROGRESS.md.
      await expect(product.price).toHaveText(expect.stringMatching(/^\$ ?\d+\.\d{2}$/));
    }
  });
});
