export function parsePrice(priceInText: string): number {
  const value = Number(priceInText.replace(/[^0-9.]/g, ''));
  if (Number.isNaN(value)) {
    throw new Error(`Could not parse a price from ${priceInText}`);
  }
  return value;
}
