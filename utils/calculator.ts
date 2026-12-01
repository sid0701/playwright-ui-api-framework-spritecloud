export function totalIncludingTax(itemTotal: number, taxRate: number): number {
  return itemTotal * (1 + taxRate);
}
