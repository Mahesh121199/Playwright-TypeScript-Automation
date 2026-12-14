import type { Locator, Page } from '@playwright/test';

export class SauceDemoPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logo: Locator;
  readonly bannerBrand: Locator;
 readonly inventoryItemNames: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.logo = page.locator('div.app_logo');
    this.bannerBrand = page.getByRole('banner').getByText('Swag Labs');
    this.inventoryItemNames = page.locator('div.inventory_item_name');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getInventoryItemNames(): Promise<string[]> {
    return this.inventoryItemNames.allTextContents();
  }
}