import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutOverviewPage extends BasePage {
  protected readonly path = '/checkout-step-two.html';
  readonly finishButton: Locator;

  constructor(page: Page) {
    super(page);
    this.finishButton = page.getByTestId('finish');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.finishButton).toBeVisible();
  }
}
