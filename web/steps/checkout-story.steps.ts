import { Given, When, Then, expect } from '../fixtures/fixtures';
import { checkoutInfo, extraProduct } from '../../test-data/checkout';

Given('I also add the extra product to my cart', async ({ inventoryPage }) => {
  await inventoryPage.addToCart(extraProduct);
  await expect(inventoryPage.cartBadge).toHaveText('2');
});

When(
  'I check out the cart with valid information',
  async ({ inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    await expect(cartPage.cartItems).toHaveCount(2);
    await cartPage.checkout();
    await checkoutInfoPage.expectLoaded();
    await checkoutInfoPage.fillInfo(checkoutInfo.valid);
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.expectLoaded();
  },
);

Then('the item total should equal the sum of the item prices', async ({ checkoutOverviewPage }) => {
  const prices = await checkoutOverviewPage.itemPriceValues();
  expect(prices).toHaveLength(2);
  const { subtotal } = await checkoutOverviewPage.summary();
  expect(subtotal).toBeCloseTo(
    prices.reduce((a, b) => a + b, 0),
    2,
  );
});
