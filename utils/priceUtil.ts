
/// Converts US-style currency text into a numeric price.
// @param price - Price displayed as currency text.
// @returns The numeric price value.
// @throws Error if the price cannot be converted into a valid number.
export function parsePrice(price: string): number {
  const value = price.replace(/[^0-9.-]/g, "");
  if (!value || !Number.isFinite(Number(value))) {
    throw new Error(`Invalid price: ${price}`);
  }
  return Number(value);
}
// Formats the price to two decimal places.
// @param price - Numeric price to be formatted.
// @returns The formatted price as a string.
export function formatPrice(price: number): string {
  return price.toFixed(2);
}
// Rounds the price value to two decimal places.
// @param price - Numeric price to be rounded.
// @returns The rounded price as a number.
export function roundPrice(price: number): number {
  return Math.round((price + Number.EPSILON) * 100) / 100;
}