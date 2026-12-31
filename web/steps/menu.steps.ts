import { When, Then, expect } from '../fixtures/fixtures';

When('I log out from the side menu', async ({ inventoryPage }) => {
  await inventoryPage.expectLoaded();
  await inventoryPage.logout();
});

Then('I should be back on the login page without a session', async ({ page, context, loginPage }) => {
  await expect(page).toHaveURL(/saucedemo\.com\/$/);
  await expect(loginPage.loginButton).toBeVisible();
  const cookies = await context.cookies();
  expect(cookies.filter((c) => c.name === 'session-username')).toHaveLength(0);
});
