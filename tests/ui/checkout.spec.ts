import { env } from '../../config/env';
import { TAX_RATE, URL_PATTERNS } from '../../constants/ui';
import { expect, test } from '../../fixtures/ui-fixtures';
import { DEFAULT_CUSTOMER } from '../../test-data/ui/customer';
import { PRODUCTS } from '../../test-data/ui/products';
import { totalIncludingTax } from '../../utils/calculator';

test('Validate the final price of 2 checked out items', async ({
  page,
  pageManager,
  checkoutFlow,
}) => {
  const productsToCheckout = [PRODUCTS.backpack, PRODUCTS.onesie];
  const itemTotal = productsToCheckout.reduce((sum, p) => sum + p.price, 0);
  await pageManager.loginPage.goto();
  await pageManager.loginPage.login(env.ui.standardUser, env.ui.password);
  await expect(page).toHaveURL(URL_PATTERNS.inventory);
  await checkoutFlow.checkoutProducts(productsToCheckout, DEFAULT_CUSTOMER);
  await expect(page).toHaveURL(URL_PATTERNS.checkoutOverview);
  const actualTotal = await pageManager.checkoutOverviewPage.getTotal();
  expect(actualTotal).toBeCloseTo(totalIncludingTax(itemTotal, TAX_RATE), 2);
});
