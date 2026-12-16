import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { users } from '../../test-data/users';
import { STANDARD_USER_AUTH } from '../fixtures/fixtures';

// Login standard_user sekali, simpan cookie + localStorage ke storageState.
setup('authenticate as standard_user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await inventoryPage.expectLoaded();
  await expect(page).toHaveURL(/inventory\.html/);

  await page.context().storageState({ path: STANDARD_USER_AUTH });
});
