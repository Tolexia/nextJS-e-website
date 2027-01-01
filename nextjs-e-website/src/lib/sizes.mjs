import { readStock } from "./stock.mjs";

export const SIZES = Array.from({ length: 14 }, (_, index) => 35 + index);

// Stock lives in shoes/{id}/sizes/eu42. The prefix keeps Firebase from reading number keys as an array.
export function sizeKey(size) {
  return `eu${size}`;
}

export function isSize(size) {
  return SIZES.includes(size);
}

export function sizeStock(product, size) {
  return isSize(size) ? readStock(product?.sizes?.[sizeKey(size)]) : null;
}

export function offeredSizes(product) {
  return SIZES
    .map((size) => ({ size, stock: sizeStock(product, size) }))
    .filter(({ stock }) => stock !== null);
}

// null: no size was ever filled in, so the pair cannot be ordered.
export function totalStock(product) {
  const offered = offeredSizes(product);
  return offered.length === 0 ? null : offered.reduce((sum, { stock }) => sum + stock, 0);
}
