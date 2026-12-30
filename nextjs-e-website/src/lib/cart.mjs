import { priceToCents } from "./money.mjs";
import { readStock } from "./stock.mjs";

// The checkout API refuses more than 10 of the same pair.
export const MAX_PER_LINE = 10;

export function maxQuantity(item) {
  const stock = readStock(item?.stock);
  return stock === null ? 0 : Math.min(stock, MAX_PER_LINE);
}

function toQuantity(value) {
  const quantity = Math.floor(Number(value));
  return Number.isFinite(quantity) && quantity > 0 ? quantity : 0;
}

// Older carts could hold the same pair on several lines, or lines without an id
// that the checkout API cannot price.
export function normalizeCart(items) {
  return (Array.isArray(items) ? items : []).reduce((cart, item) => (
    item && typeof item.id === "string" ? addLine(cart, item, item.nb) : cart
  ), []);
}

export function addLine(cart, item, quantity) {
  const added = toQuantity(quantity);
  if (!item?.id || added === 0) {
    return cart;
  }
  const existing = cart.find((line) => line.id === item.id);
  const nb = Math.min((existing?.nb || 0) + added, maxQuantity(item));
  if (nb === 0) {
    return cart;
  }
  return existing
    ? cart.map((line) => (line.id === item.id ? { ...line, ...item, nb } : line))
    : [...cart, { ...item, nb }];
}

export function setLineQuantity(cart, id, quantity) {
  const nb = toQuantity(quantity);
  if (nb === 0) {
    return cart.filter((line) => line.id !== id);
  }
  return cart.map((line) => (line.id === id ? { ...line, nb: Math.min(nb, maxQuantity(line)) } : line));
}

export function lineCents(line) {
  try {
    return priceToCents(line.price) * line.nb;
  } catch {
    return 0;
  }
}

export function cartCents(cart) {
  return cart.reduce((sum, line) => sum + lineCents(line), 0);
}

export function formatCents(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function formatPrice(price) {
  try {
    return formatCents(priceToCents(price));
  } catch {
    return "";
  }
}
