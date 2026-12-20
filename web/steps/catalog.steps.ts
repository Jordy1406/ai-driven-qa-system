import { Given, When, Then, expect } from '../fixtures/fixtures';

Given('I am on the products page', async ({ inventoryPage }) => {
  await inventoryPage.goto();
  await inventoryPage.expectLoaded();
});

When('I sort the products by {string}', async ({ inventoryPage }, label: string) => {
  await inventoryPage.sortBy(label);
});

Then('the product prices should be in ascending order', async ({ inventoryPage }) => {
  const prices = await inventoryPage.productPrices();
  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Then('the product names should be in reverse alphabetical order', async ({ inventoryPage }) => {
  const names = await inventoryPage.productNames();
  expect(names.length).toBeGreaterThan(1);
  expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
});
