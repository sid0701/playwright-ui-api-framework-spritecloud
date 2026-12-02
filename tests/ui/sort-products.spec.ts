import { env } from '../../config/env';
import { PRODUCT_SORT_OPTIONS } from '../../constants/ui';
import { expect, test } from '../../fixtures/ui-fixtures';
import { PRODUCTS } from '../../test-data/ui/products';
import { sortZtoA } from '../../utils/sorting';

test('Validate that products can be correctly sorted from Z to A', async ({ pageManager }) => {
  await pageManager.loginPage.goto();
  await pageManager.loginPage.login(env.ui.standardUser, env.ui.password);
  await pageManager.inventoryPage.sortProducts(PRODUCT_SORT_OPTIONS.nameZtoA);
  const actualProductNameOrder = await pageManager.inventoryPage.getNamesOfAllProducts();
  const expectedProductNameOrder = sortZtoA(Object.values(PRODUCTS).map((product) => product.name));
  expect(actualProductNameOrder).toEqual(expectedProductNameOrder);
});
