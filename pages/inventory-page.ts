import { type Locator, type Page } from '@playwright/test';
import { Product } from '../test-data/products';

export class InventoryPage {
  private readonly productCards: Locator;
  private readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.productCards = page.getByTestId('inventory-item');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  private productCard(productName: string): Locator {
    return this.productCards.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(productName, { exact: true }),
    });
  }

  async addProductsToCart(products: readonly Product[]): Promise<void> {
    for (const product of products) {
      await this.productCard(product.name).getByRole('button', { name: 'Add to cart' }).click();
    }
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
