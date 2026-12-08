export const TAX_RATE = 0.08;

export const URL_PATTERNS = {
  inventory: /\/inventory\.html$/,
  yourCart: /\/cart\.html$/,
  checkoutYourInformation: /\/checkout-step-one\.html$/,
  checkoutOverview: /\/checkout-step-two\.html$/,
} as const;

export const PRODUCT_SORT_OPTIONS = {
  nameAtoZ: 'az',
  nameZtoA: 'za',
  priceLtoH: 'lohi',
  priceHtoL: 'hilo',
} as const;

export type ProductSortOption = (typeof PRODUCT_SORT_OPTIONS)[keyof typeof PRODUCT_SORT_OPTIONS];

export const LOGIN_ERRORS = {
  lockedOutUser: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
} as const;
