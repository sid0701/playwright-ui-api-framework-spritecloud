export const AUTH_ERRORS = {
  invalidCredentials: 'Invalid credentials',
} as const;

export const PRODUCT_ERRORS = {
  notFound: (missingProductId: number): string => `Product with id '${missingProductId}' not found`,
};
