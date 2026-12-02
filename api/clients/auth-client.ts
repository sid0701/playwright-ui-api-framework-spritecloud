import { type APIRequestContext, type APIResponse } from '@playwright/test';

export class AuthClient {
  constructor(private readonly request: APIRequestContext) {}

  login(username: string, password: string): Promise<APIResponse> {
    return this.request.post('/auth/login', {
      data: { username, password },
    });
  }

  getCurrentUser(accessToken: string): Promise<APIResponse> {
    return this.request.get('/auth/me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  }
}
