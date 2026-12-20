import { Given, When, Then, expect } from '../fixtures/fixtures';

Given('I am on the cart page', async ({ inventoryPage, cartPage }) => {
  await inventoryPage.openCart();
  await cartPage.expectLoaded();
  await expect(cartPage.cartItems).toHaveCount(1);
});

When('I remove the item from the cart', async ({ cartPage, cartWithItem }) => {
  await cartPage.removeItem(cartWithItem.productSlug);
});

// Badge keranjang ada di header semua halaman, jadi step ini dipakai di keranjang & konfirmasi.
Then('my cart should be empty', async ({ inventoryPage }) => {
  await expect(inventoryPage.cartBadge).toHaveCount(0);
});

Then('the cart page should list no items', async ({ page, cartPage }) => {
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(cartPage.cartItems).toHaveCount(0);
});
