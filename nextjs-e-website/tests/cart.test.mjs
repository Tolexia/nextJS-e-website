import assert from "node:assert/strict";
import test from "node:test";
import { addLine, cartCents, formatCents, normalizeCart, setLineQuantity } from "../src/lib/cart.mjs";

const shoe = { id: "a", name: "Run", price: "107.95", size: 42, sizes: { eu41: 2, eu42: 4 } };

test("la même paire ajoutée deux fois tient sur une ligne", () => {
  const cart = addLine(addLine([], shoe, 1), shoe, 2);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].nb, 3);
});

test("la quantité ne dépasse ni le stock ni 10", () => {
  assert.equal(addLine([], shoe, 9)[0].nb, 4);
  assert.equal(addLine([], { ...shoe, sizes: { eu42: 50 } }, 40)[0].nb, 10);
  assert.equal(setLineQuantity(addLine([], shoe, 1), "a:42", 8)[0].nb, 4);
});

test("une paire sans stock renseigné n'entre pas dans le panier", () => {
  assert.deepEqual(addLine([], { ...shoe, sizes: undefined }, 1), []);
});

test("une quantité nulle retire la ligne", () => {
  assert.deepEqual(setLineQuantity(addLine([], shoe, 1), "a:42", 0), []);
});

test("un ancien panier est fusionné et nettoyé", () => {
  const cart = normalizeCart([{ ...shoe, nb: 1 }, { ...shoe, nb: 1 }, { name: "Vieux", nb: 1 }, { ...shoe, size: undefined, nb: 1 }, null]);
  assert.deepEqual(cart.map((line) => [line.id, line.nb]), [["a", 2]]);
  assert.deepEqual(normalizeCart("x"), []);
});

test("le total est juste au centime", () => {
  assert.equal(formatCents(cartCents(addLine([], shoe, 3))), "$323.85");
});

test("chaque pointure a sa ligne et son stock", () => {
  const cart = addLine(addLine([], shoe, 1), { ...shoe, size: 41 }, 5);
  assert.deepEqual(cart.map((line) => [line.size, line.nb]), [[42, 1], [41, 2]]);
  assert.deepEqual(setLineQuantity(cart, "a:41", 0).map((line) => line.size), [42]);
});
