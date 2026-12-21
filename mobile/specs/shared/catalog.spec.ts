import { catalog } from '../../screens/CatalogScreen';

// Logika test dipakai bersama Android & iOS; locator diatur di CatalogScreen.
describe('Katalog produk', () => {
  it('menampilkan katalog saat app dibuka @smoke', async () => {
    await catalog.waitUntilLoaded();
    await expect(catalog.firstProduct).toBeDisplayed();
  });

  it('membuka detail produk dan menambah ke keranjang @regression', async () => {
    await catalog.waitUntilLoaded();
    await catalog.openFirstProduct();
    await catalog.addCurrentProductToCart();
    // TODO(Fase 2/3): tambahkan assertion jumlah item di ikon keranjang
  });
});
