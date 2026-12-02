import { ErrorSchema } from '../../api/schemas/error-schema';
import { DeletedProductSchema, ProductSchema } from '../../api/schemas/product-schema';
import { HTTP_STATUS, PRODUCT_ERRORS } from '../../constants/api';
import { test, expect } from '../../fixtures/api-fixtures';
import { MISSING_PRODUCT_ID, PRODUCTS } from '../../test-data/api/products';

test('gets a product by id and validates its content', async ({ productsClient }) => {
  const expectedProduct = PRODUCTS.essenceMascara;
  const productResponse = await productsClient.getProduct(expectedProduct.id);
  expect(productResponse.status()).toBe(HTTP_STATUS.ok);
  const product = ProductSchema.parse(await productResponse.json());
  expect(product).toMatchObject(expectedProduct);
});

test('deletes a product', async ({ productsClient }) => {
  const productToDelete = PRODUCTS.chanelNoir;
  const deleteResponse = await productsClient.deleteProduct(productToDelete.id);
  expect(deleteResponse.status()).toBe(HTTP_STATUS.ok);
  const deletedProduct = DeletedProductSchema.parse(await deleteResponse.json());
  expect(deletedProduct).toMatchObject(productToDelete);
});

test('returns 404 when deleting a product that does not exist', async ({ productsClient }) => {
  const deleteResponse = await productsClient.deleteProduct(MISSING_PRODUCT_ID);
  expect(deleteResponse.status()).toBe(HTTP_STATUS.notFound);
  const error = ErrorSchema.parse(await deleteResponse.json());
  expect(error.message).toBe(PRODUCT_ERRORS.notFound(MISSING_PRODUCT_ID));
});
