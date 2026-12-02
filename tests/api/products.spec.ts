import { ProductSchema } from '../../api/schemas/product-schema';
import { test, expect } from '../../fixtures/api-fixtures';
import { PRODUCTS } from '../../test-data/api/products';

test('gets a product by id and validates its content', async ({ productsClient }) => {
  const expectedProduct = PRODUCTS.essenceMascara;
  const productResponse = await productsClient.getProduct(expectedProduct.id);
  expect(productResponse.status()).toBe(200);
  const product = ProductSchema.parse(await productResponse.json());
  expect(product).toMatchObject(expectedProduct);
});
