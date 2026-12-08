import { type PageManager } from '../pages/page-manager';
import { type Customer } from '../test-data/ui/customer';
import { type Product } from '../test-data/ui/products';

export class CheckoutFlow {
  constructor(private readonly pageManager: PageManager) {}

  async checkoutProducts(
    productsToCheckout: readonly Product[],
    customer: Customer,
  ): Promise<void> {
    await this.pageManager.inventoryPage.addProductsToCart(productsToCheckout);
    await this.pageManager.inventoryPage.openCart();
    await this.pageManager.yourCartPage.gotoCheckout();
    await this.pageManager.checkoutYourInformationPage.fillCustomerDetails(customer);
    await this.pageManager.checkoutYourInformationPage.continueCheckout();
  }
}
