import { Given, When, Then, expect } from '../fixtures/fixtures';
import { checkoutInfo, checkoutErrors } from '../../test-data/checkout';

type InfoKey = keyof typeof checkoutInfo;
type FieldKey = keyof typeof checkoutErrors;

function getInfo(key: string) {
  if (!(key in checkoutInfo)) throw new Error(`Unknown checkout data "${key}" (lihat test-data/checkout.ts)`);
  return checkoutInfo[key as InfoKey];
}

function assertField(field: string): asserts field is FieldKey {
  if (!(field in checkoutErrors)) throw new Error(`Unknown checkout field "${field}"`);
}

// Precondition via fixture (bukan langkah UI di body scenario).
Given('I have an item in my cart', async ({ cartWithItem }) => {
  expect(cartWithItem.productSlug).toBeTruthy();
});

Given('I am on the checkout information page', async ({ inventoryPage, cartPage, checkoutInfoPage }) => {
  await inventoryPage.openCart();
  await cartPage.expectLoaded();
  await expect(cartPage.cartItems).toHaveCount(1);
  await cartPage.checkout();
  await checkoutInfoPage.expectLoaded();
});

When('I fill the checkout information with {string} data', async ({ checkoutInfoPage }, dataKey: string) => {
  await checkoutInfoPage.fillInfo(getInfo(dataKey));
});

When(
  'I fill the checkout information with {string} data except {string}',
  async ({ checkoutInfoPage }, dataKey: string, field: string) => {
    assertField(field);
    await checkoutInfoPage.fillInfo({ ...getInfo(dataKey), [field]: '' });
  },
);

When('I continue the checkout', async ({ checkoutInfoPage }) => {
  await checkoutInfoPage.continue();
});

When('I cancel the checkout', async ({ checkoutInfoPage }) => {
  await checkoutInfoPage.cancel();
});

Then('I should see the {string} page', async ({ page, checkoutOverviewPage }, title: string) => {
  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(checkoutOverviewPage.title).toHaveText(title);
  await checkoutOverviewPage.expectLoaded();
});

Then('I should see the checkout error for {string}', async ({ checkoutInfoPage }, field: string) => {
  assertField(field);
  await expect(checkoutInfoPage.errorMessage).toBeVisible();
  await expect(checkoutInfoPage.errorMessage).toHaveText(checkoutErrors[field]);
});

Then('I should still be on the checkout information page', async ({ page, checkoutInfoPage }) => {
  await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  await expect(checkoutInfoPage.continueButton).toBeVisible();
});

Then('I should be back on the cart page', async ({ page, cartPage }) => {
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(cartPage.title).toHaveText('Your Cart');
  await cartPage.expectLoaded();
});
