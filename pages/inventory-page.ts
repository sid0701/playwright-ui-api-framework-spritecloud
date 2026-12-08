import { type Locator, type Page } from '@playwright/test';
import { type Product } from '../test-data/ui/products';
import { URL_PATTERNS, type ProductSortOption } from '../constants/ui';

export class InventoryPage {
  private readonly productCards: Locator;
  private readonly cartLink: Locator;
  private readonly sortProductsDropdown: Locator;
  private readonly productNames: Locator;

  constructor(private readonly page: Page) {
    this.productCards = page.getByTestId('inventory-item');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sortProductsDropdown = page.getByTestId('product-sort-container');
    this.productNames = page.getByTestId('inventory-item-name');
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
    await this.page.waitForURL(URL_PATTERNS.yourCart);
  }

  async sortProducts(productSortOption: ProductSortOption): Promise<void> {
    await this.sortProductsDropdown.selectOption(productSortOption);
  }

  async getNamesOfAllProducts(): Promise<string[]> {
    return await this.productNames.allInnerTexts();
  }
}
