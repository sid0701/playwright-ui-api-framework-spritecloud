import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

const isCI = !!process.env.CI;

export default defineConfig({
  fullyParallel: true,
  forbidOnly: isCI, // a stray test.only fails the CI run
  retries: isCI ? 1 : 0, // retry once in CI only, so flakiness stays visible locally
  workers: isCI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    trace: 'retain-on-failure', // full trace for any failed test
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: env.ui.baseUrl,
        testIdAttribute: 'data-test',
      },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: env.api.baseUrl }, // no browser is launched for API tests
    },
  ],
});
