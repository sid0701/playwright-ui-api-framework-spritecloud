import { test as base, expect } from '@playwright/test';
import { AuthClient } from '../api/clients/auth-client';
import { ProductsClient } from '../api/clients/products-client';
import { CartClient } from '../api/clients/cart-client';

export type APIFixtures = {
  authClient: AuthClient;
  productsClient: ProductsClient;
  cartClient: CartClient;
};

export const test = base.extend<APIFixtures>({
  authClient: async ({ request }, use) => {
    await use(new AuthClient(request));
  },
  productsClient: async ({ request }, use) => {
    await use(new ProductsClient(request));
  },
  cartClient: async ({ request }, use) => {
    await use(new CartClient(request));
  },
});

export { expect };
