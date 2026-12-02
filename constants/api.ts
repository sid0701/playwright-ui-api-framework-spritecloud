export const AUTH_ERRORS = {
  invalidCredentials: 'Invalid credentials',
} as const;

export const PRODUCT_ERRORS = {
  notFound: (missingProductId: number): string => `Product with id '${missingProductId}' not found`,
} as const;

export const HTTP_STATUS = {
  ok: 200,
  created: 201,
  badRequest: 400,
  notFound: 404,
} as const;
