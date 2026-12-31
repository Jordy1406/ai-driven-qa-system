import { catalog } from '../../screens/CatalogScreen';
import { cart } from '../../screens/CartScreen';
import { product } from '../../screens/ProductScreen';

describe('Keranjang', () => {
  it('keranjang berisi produk yang ditambah, jumlah 1 item, total = harga produk @regression', async () => {
    const chosen = await catalog.firstProductInfo();
    await catalog.openFirstProduct();
    // Android: harga dari katalog. iOS: harga katalog tidak terbaca (id menimpa teks) -> ambil dari layar detail,
    // spasi dinormalisasi ("$ 29.99" == "$29.99"). Perbandingan dengan total di cart tetap ketat.
    let expectedPrice = chosen.price;
    if (expectedPrice === undefined) {
      await product.waitUntilLoaded();
      expectedPrice = await product.priceText();
    }
    await catalog.addCurrentProductToCart();
    await catalog.openCart();
    await cart.waitUntilLoaded();
    await expect(cart.productTitles).toBeElementsArrayOfSize(1);
    await expect(cart.productTitles[0]).toHaveText(chosen.name);
    await expect(cart.itemCount).toHaveText('1 Items');
    await expect(cart.totalPrice).toHaveText(expectedPrice);
  });
});
