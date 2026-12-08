import { type Locator, type Page } from '@playwright/test';
import { URL_PATTERNS } from '../constants/ui';

export class YourCartPage {
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.checkoutButton = page.getByTestId('checkout');
  }

  async gotoCheckout(): Promise<void> {
    await this.checkoutButton.click();
    await this.page.waitForURL(URL_PATTERNS.checkoutYourInformation);
  }
}
