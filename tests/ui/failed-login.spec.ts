import { test, expect } from '../../fixtures/ui-fixtures';
import { env } from '../../config/env';
import { LOGIN_ERRORS } from '../../constants/ui';
import { INVALID_CREDENTIALS } from '../../test-data/ui/login';

const loginCases = [
  {
    scenario: 'user with invalid credentials',
    username: INVALID_CREDENTIALS.username,
    password: INVALID_CREDENTIALS.password,
    errorMessage: LOGIN_ERRORS.invalidCredentials,
  },
  {
    scenario: 'locked out user',
    username: env.ui.lockedOutUser,
    password: env.ui.password,
    errorMessage: LOGIN_ERRORS.lockedOutUser,
  },
] as const;

for (const { scenario, username, password, errorMessage } of loginCases) {
  test(`Shows an error message when ${scenario} tries to log in`, async ({ pageManager }) => {
    await pageManager.loginPage.goto();
    await pageManager.loginPage.login(username, password);
    await expect(pageManager.loginPage.errorMessage).toHaveText(errorMessage);
  });
}
