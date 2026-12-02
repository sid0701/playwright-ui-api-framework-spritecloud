import { CurrentUserSchema, LoginResponseSchema } from '../../api/schemas/auth-schema';
import { env } from '../../config/env';
import { test, expect } from '../../fixtures/api-fixtures';

test('logs in with valid credentials and returns a working token', async ({ authClient }) => {
  const { username, password } = env.api;
  const loginResponse = await authClient.login(username, password);
  expect(loginResponse.status()).toBe(200);
  const session = LoginResponseSchema.parse(await loginResponse.json());
  expect(session.username).toBe(username);

  const currentUserResponse = await authClient.getCurrentUser(session.accessToken);
  expect(currentUserResponse.status()).toBe(200);
  const currentUser = CurrentUserSchema.parse(await currentUserResponse.json());
  expect(currentUser.id).toBe(session.id);
});
