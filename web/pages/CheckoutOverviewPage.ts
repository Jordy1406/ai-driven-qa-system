import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export type OrderSummary = { subtotal: number; tax: number; total: number };

/** Ambil angka dari label seperti "Item total: $29.99" / "Tax: $2.40". */
function parseAmount(text: string | null): number {
  const match = text?.match(/\$([\d.]+)/);
  if (!match) throw new Error(`Tidak menemukan angka di label: "${text}"`);
  return Number(match[1]);
}

export class CheckoutOverviewPage extends BasePage {
  protected readonly path = '/checkout-step-two.html';
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    super(page);
    this.finishButton = page.getByTestId('finish');
    this.cancelButton = page.getByTestId('cancel');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.itemPrices = page.getByTestId('inventory-item-price');
  }

  async summary(): Promise<OrderSummary> {
    return {
      subtotal: parseAmount(await this.subtotalLabel.textContent()),
      tax: parseAmount(await this.taxLabel.textContent()),
      total: parseAmount(await this.totalLabel.textContent()),
    };
  }

  /** Harga tiap barang di ringkasan, mis. [29.99, 9.99]. */
  async itemPriceValues(): Promise<number[]> {
    return (await this.itemPrices.allTextContents()).map(parseAmount);
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.finishButton).toBeVisible();
  }
}
