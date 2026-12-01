import { type Page } from '@playwright/test';
import { CheckoutOverviewPage } from './checkout-overview-page';
import { CheckoutYourInformationPage } from './checkout-your-information-page';
import { InventoryPage } from './inventory-page';
import { LoginPage } from './login-page';
import { YourCartPage } from './your-cart-page';

export class PageManager {
  readonly checkoutOverviewPage: CheckoutOverviewPage;
  readonly checkoutYourInformationPage: CheckoutYourInformationPage;
  readonly inventoryPage: InventoryPage;
  readonly loginPage: LoginPage;
  readonly yourCartPage: YourCartPage;

  constructor(private readonly page: Page) {
    this.checkoutOverviewPage = new CheckoutOverviewPage(page);
    this.checkoutYourInformationPage = new CheckoutYourInformationPage(page);
    this.inventoryPage = new InventoryPage(page);
    this.loginPage = new LoginPage(page);
    this.yourCartPage = new YourCartPage(page);
  }
}
