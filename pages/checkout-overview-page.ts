import { type Locator, type Page } from '@playwright/test';
import { parsePrice } from '../utils/price';
import { URL_PATTERNS } from '../constants/ui';

export class CheckoutOverviewPage {
  private readonly totalLabel: Locator;

  constructor(private readonly page: Page) {
    this.totalLabel = page.getByTestId('total-label');
  }

  async getTotal(): Promise<number> {
    await this.page.waitForURL(URL_PATTERNS.checkoutOverview);
    const totalText = await this.totalLabel.textContent();
    if (!totalText) {
      throw new Error('Checkout total has no text');
    }
    return parsePrice(totalText);
  }
}
