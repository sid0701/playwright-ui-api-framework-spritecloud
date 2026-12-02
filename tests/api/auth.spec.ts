import { CurrentUserSchema, LoginResponseSchema } from '../../api/schemas/auth-schema';
import { ErrorSchema } from '../../api/schemas/error-schema';
import { env } from '../../config/env';
import { AUTH_ERRORS, HTTP_STATUS } from '../../constants/api';
import { test, expect } from '../../fixtures/api-fixtures';
import { INVALID_CREDENTIALS } from '../../test-data/api/auth';

test('logs in with valid credentials and returns a working token', async ({ authClient }) => {
  const { username, password } = env.api;
  const loginResponse = await authClient.login(username, password);
  expect(loginResponse.status()).toBe(HTTP_STATUS.ok);
  const session = LoginResponseSchema.parse(await loginResponse.json());
  expect(session.username).toBe(username);

  const currentUserResponse = await authClient.getCurrentUser(session.accessToken);
  expect(currentUserResponse.status()).toBe(HTTP_STATUS.ok);
  const currentUser = CurrentUserSchema.parse(await currentUserResponse.json());
  expect(currentUser.id).toBe(session.id);
});

test('returns 400 and an error message for invalid credentials', async ({ authClient }) => {
  const { username, password } = INVALID_CREDENTIALS;
  const loginResponse = await authClient.login(username, password);
  expect(loginResponse.status()).toBe(HTTP_STATUS.badRequest);
  const error = ErrorSchema.parse(await loginResponse.json());
  expect(error.message).toBe(AUTH_ERRORS.invalidCredentials);
});
