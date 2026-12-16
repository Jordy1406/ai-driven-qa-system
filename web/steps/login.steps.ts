import { Given, When, Then, expect } from '../fixtures/fixtures';
import { users, UserKey } from '../../test-data/users';

function getUser(key: string) {
  if (!(key in users)) throw new Error(`Unknown user key "${key}" (lihat test-data/users.ts)`);
  return users[key as UserKey];
}

// Guard: membuktikan scenario login benar-benar jalan di fresh context (tanpa storageState).
Given('I have no active session', async ({ context }) => {
  const cookies = await context.cookies();
  expect(cookies.filter((c) => c.name === 'session-username')).toHaveLength(0);
});

Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.expectLoaded();
});

When('I log in as {string}', async ({ loginPage }, userKey: string) => {
  const user = getUser(userKey);
  await loginPage.login(user.username, user.password);
});

When(
  'I log in as {string} leaving {string} empty',
  async ({ loginPage }, userKey: string, emptyField: string) => {
    const user = getUser(userKey);
    const username = emptyField === 'username' ? '' : user.username;
    const password = emptyField === 'password' ? '' : user.password;
    await loginPage.login(username, password);
  },
);

When('I log in as {string} with spaces around the username', async ({ loginPage }, userKey: string) => {
  const user = getUser(userKey);
  await loginPage.login(`  ${user.username}  `, user.password);
});

Then('I should see the Products page', async ({ page, inventoryPage }) => {
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.title).toHaveText('Products');
  await expect(inventoryPage.inventoryList).toBeVisible();
});

Then('I should see the login error {string}', async ({ loginPage }, error: string) => {
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toHaveText(error);
});

Then('I should still be on the login page', async ({ page, loginPage }) => {
  await expect(page).not.toHaveURL(/inventory\.html/);
  await expect(loginPage.loginButton).toBeVisible();
  await expect(loginPage.usernameInput).toBeVisible();
});
