export const TAX_RATE = 0.08;

export const PRODUCT_SORT_OPTIONS = {
  nameAtoZ: 'az',
  nameZtoA: 'za',
  priceLtoH: 'lohi',
  priceHtoL: 'hilo',
} as const;

export type ProductSortOption = (typeof PRODUCT_SORT_OPTIONS)[keyof typeof PRODUCT_SORT_OPTIONS];
