import { test as base, expect } from '@playwright/test';
import { AuthClient } from '../api/clients/auth-client';
import { ProductsClient } from '../api/clients/products-client';
import { CartsClient } from '../api/clients/carts-client';

export type APIFixtures = {
  authClient: AuthClient;
  productsClient: ProductsClient;
  cartClient: CartsClient;
};

export const test = base.extend<APIFixtures>({
  authClient: async ({ request }, use) => {
    await use(new AuthClient(request));
  },
  productsClient: async ({ request }, use) => {
    await use(new ProductsClient(request));
  },
  cartClient: async ({ request }, use) => {
    await use(new CartsClient(request));
  },
});

export { expect };
