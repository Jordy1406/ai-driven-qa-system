import { isIOS } from '../../screens/platform';
import { catalog } from '../../screens/CatalogScreen';
import { cart } from '../../screens/CartScreen';
import { checkout } from '../../screens/CheckoutScreen';
import { login } from '../../screens/LoginScreen';
import { checkoutMessages, payment, shipping } from '../../test-data/checkout';
import { demoUsers } from '../../test-data/users';

describe('Checkout', () => {
  it('checkout 1 produk sampai layar konfirmasi pesanan @regression', async () => {
    await catalog.waitUntilLoaded();
    await catalog.openFirstProduct();
    await catalog.addCurrentProductToCart();
    await catalog.openCart();
    await cart.waitUntilLoaded();
    await cart.proceedToCheckout();
    // Belum login -> app meminta login dulu
    await login.login(demoUsers.standard);
    await checkout.fillShipping(shipping);
    await checkout.fillPayment(payment);
    await checkout.placeOrder();
    await expect(checkout.completeHeader).toHaveText(checkoutMessages.complete);
    await expect(checkout.thankYouText).toHaveText(
      isIOS() ? checkoutMessages.thankYouIOS : checkoutMessages.thankYou,
    );
    await expect(checkout.continueShoppingButton).toBeDisplayed();
  });
});
