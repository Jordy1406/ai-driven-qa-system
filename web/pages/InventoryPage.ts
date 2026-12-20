import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  protected readonly path = '/inventory.html';
  readonly inventoryList: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly sortSelect: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryList = page.getByTestId('inventory-list');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
  }

  /** label = teks opsi di dropdown, mis. "Price (low to high)". */
  async sortBy(label: string): Promise<void> {
    await this.sortSelect.selectOption({ label });
  }

  async productNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  /** Harga produk sesuai urutan tampil, "$29.99" -> 29.99. */
  async productPrices(): Promise<number[]> {
    return (await this.itemPrices.allTextContents()).map((p) => Number(p.replace('$', '')));
  }

  addToCartButton(productSlug: string): Locator {
    return this.page.getByTestId(`add-to-cart-${productSlug}`);
  }

  async addToCart(productSlug: string): Promise<void> {
    await this.addToCartButton(productSlug).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.inventoryList).toBeVisible();
  }
}
