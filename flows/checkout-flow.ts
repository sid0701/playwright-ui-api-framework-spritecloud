import { PageManager } from '../pages/page-manager';
import { Customer } from '../test-data/ui/customer';
import { Product } from '../test-data/ui/products';

export class CheckoutFlow {
  constructor(private readonly pageManager: PageManager) {}

  async checkoutProducts(productsToCheckout: readonly Product[], customer: Customer) {
    await this.pageManager.inventoryPage.addProductsToCart(productsToCheckout);
    await this.pageManager.inventoryPage.openCart();
    await this.pageManager.yourCartPage.gotoCheckout();
    await this.pageManager.checkoutYourInformationPage.fillCustomerDetails(customer);
    await this.pageManager.checkoutYourInformationPage.continueCheckout();
  }
}
