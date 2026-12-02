import { test as base, expect } from '@playwright/test';
import { AuthClient } from '../api/clients/auth-client';

export type APIFixtures = {
  authClient: AuthClient;
};

export const test = base.extend<APIFixtures>({
  authClient: async ({ request }, use) => {
    await use(new AuthClient(request));
  },
});

export { expect };
