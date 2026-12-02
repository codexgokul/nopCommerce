// Rounds the monetary value to two decimal places.
// @param value - Monetary value to be rounded.
// @returns The rounded monetary value.
export function roundPrice(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}
// Calculates the product line total based on unit price and quantity.
// @param price - Unit price of the product.
// @param quantity - Number of product units.
// @returns The rounded product line total.
export function calculateLineTotal(price: number, quantity: number): number {
    return roundPrice(price * quantity);
}
// Calculates the final order total including shipping and tax.
// @param subtotal - Total product cost before shipping and tax.
// @param shipping - Shipping charge applied to the order.
// @param tax - Tax amount applied to the order.
// @returns The rounded final order total.
export function calculateOrderTotal(
    subtotal: number,
    shipping: number,
    tax: number
): number {
    return roundPrice(subtotal + shipping + tax);
}