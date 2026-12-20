import { test as base, createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInfoPage } from '../pages/CheckoutInfoPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { defaultProduct } from '../../test-data/checkout';

/** Path storageState hasil web/setup/auth.setup.ts */
export const STANDARD_USER_AUTH = 'playwright/.auth/standard_user.json';

/** Tag untuk scenario/feature yang WAJIB jalan tanpa sesi login (fresh context). */
export const NO_AUTH_TAG = '@no-auth';

type PageObjects = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
  /** Precondition: keranjang bersih lalu berisi tepat 1 barang (defaultProduct). */
  cartWithItem: { productSlug: string };
};

export const test = base.extend<PageObjects>({
  // Project `golden` memakai storageState standard_user secara default.
  // Feature/scenario bertag @no-auth dipaksa memakai context kosong.
  storageState: async ({ $tags, storageState }, use) => {
    await use($tags.includes(NO_AUTH_TAG) ? { cookies: [], origins: [] } : storageState);
  },

  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutInfoPage: async ({ page }, use) => use(new CheckoutInfoPage(page)),
  checkoutOverviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  checkoutCompletePage: async ({ page }, use) => use(new CheckoutCompletePage(page)),

  cartWithItem: async ({ page, inventoryPage }, use) => {
    await inventoryPage.goto();
    await inventoryPage.expectLoaded();
    // Cart SauceDemo disimpan di localStorage ('cart-contents') dan ikut ter-capture
    // di storageState. Bersihkan dulu agar tiap test independen.
    await page.evaluate(() => window.localStorage.removeItem('cart-contents'));
    await page.reload();
    await inventoryPage.expectLoaded();
    await expect(inventoryPage.cartBadge).toHaveCount(0);

    await inventoryPage.addToCart(defaultProduct);
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await use({ productSlug: defaultProduct });
  },
});

export { expect };
export const { Given, When, Then, Before, After } = createBdd(test);
