import { Page, Locator } from '@playwright/test';

/**
 * BasePage: utilitas bersama. Page object hanya berisi aksi + locator.
 * Assertion bisnis ada di step definitions (Then).
 */
export abstract class BasePage {
  /** Path relatif terhadap baseURL. */
  protected abstract readonly path: string;
  readonly title: Locator;

  constructor(protected readonly page: Page) {
    this.title = page.getByTestId('title');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }

  get url(): string {
    return this.page.url();
  }
}
