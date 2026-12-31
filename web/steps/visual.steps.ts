import { Then, expect } from '../fixtures/fixtures';

Then('the products page should match the visual baseline', async ({ page }) => {
  // Baseline di web/__screenshots__/ (snapshotPathTemplate di playwright.config.ts).
  await expect(page).toHaveScreenshot('products-page.png', { fullPage: true, animations: 'disabled' });
});
