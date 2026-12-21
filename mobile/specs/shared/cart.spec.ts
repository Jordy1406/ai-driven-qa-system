import { catalog } from '../../screens/CatalogScreen';
import { cart } from '../../screens/CartScreen';

describe('Keranjang', () => {
  it('keranjang berisi produk yang ditambah, jumlah 1 item, total = harga produk @regression', async () => {
    const chosen = await catalog.firstProductInfo();
    await catalog.openFirstProduct();
    await catalog.addCurrentProductToCart();
    await catalog.openCart();
    await cart.waitUntilLoaded();
    await expect(cart.productTitles).toBeElementsArrayOfSize(1);
    await expect(cart.productTitles[0]).toHaveText(chosen.name);
    await expect(cart.itemCount).toHaveText('1 Items');
    await expect(cart.totalPrice).toHaveText(chosen.price);
  });
});
