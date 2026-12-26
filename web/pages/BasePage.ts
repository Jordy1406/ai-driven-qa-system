import { Page, Locator } from '@playwright/test';

/**
 * BasePage: utilitas bersama. Page object hanya berisi aksi + locator.
 * Assertion bisnis ada di step definitions (Then).
 */
export abstract class BasePage {
  /** Path relatif terhadap baseURL. */
  protected abstract readonly path: string;
  readonly title: Locator;
  /** Menu samping (ada di semua halaman setelah login). */
  readonly openMenuButton: Locator;
  readonly logoutLink: Locator;

  constructor(protected readonly page: Page) {
    this.title = page.getByTestId('title');
    this.openMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.getByTestId('logout-sidebar-link');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }

  async logout(): Promise<void> {
    await this.openMenuButton.click();
    await this.logoutLink.click();
  }

  get url(): string {
    return this.page.url();
  }
}
