import { catalog } from '../../screens/CatalogScreen';

// Logika test dipakai bersama Android & iOS; locator diatur di CatalogScreen.
describe('Katalog produk', () => {
  it('menampilkan katalog saat app dibuka @smoke', async () => {
    await catalog.waitUntilLoaded();
    await expect(catalog.firstProduct).toBeDisplayed();
    await expect(catalog.productTitles).toBeElementsArrayOfSize({ gte: 1 });
  });

  it('tambah produk ke keranjang -> angka di ikon keranjang = 1 @smoke', async () => {
    await catalog.waitUntilLoaded();
    await expect(catalog.cartBadge).not.toBeDisplayed(); // keranjang awal kosong
    await catalog.openFirstProduct();
    await catalog.addCurrentProductToCart();
    await expect(catalog.cartBadge).toHaveText('1');
  });
});
