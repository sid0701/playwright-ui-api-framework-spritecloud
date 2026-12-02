import { test as base, expect } from '@playwright/test';
import { AuthClient } from '../api/clients/auth-client';
import { ProductsClient } from '../api/clients/products-client';

export type APIFixtures = {
  authClient: AuthClient;
  productsClient: ProductsClient;
};

export const test = base.extend<APIFixtures>({
  authClient: async ({ request }, use) => {
    await use(new AuthClient(request));
  },

  productsClient: async ({ request }, use) => {
    await use(new ProductsClient(request));
  },
});

export { expect };
