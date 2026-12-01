import { test as base, expect } from '@playwright/test';
import { PageManager } from '../pages/page-manager';
import { CheckoutFlow } from '../flows/checkout-flow';

export type TestOptions = {
  pageManager: PageManager;
  checkoutFlow: CheckoutFlow;
};

export const test = base.extend<TestOptions>({
  pageManager: async ({ page }, use) => {
    await use(new PageManager(page));
  },

  checkoutFlow: async ({ pageManager }, use) => {
    await use(new CheckoutFlow(pageManager));
  },
});

export { expect };
