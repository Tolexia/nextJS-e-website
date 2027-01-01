import assert from "node:assert/strict";
import test from "node:test";
import { isAwaitingPayment } from "../src/lib/orderDeletion.mjs";

const now = Date.parse("2026-01-02T12:00:00Z");
const order = { status: "en attente de paiement", date: "2026-01-02T10:00:00Z" };

test("une commande encore payable est protégée de la suppression", () => {
  assert.equal(isAwaitingPayment(order, now), true);
});

test("une commande payée, expirée ou dont le stock est rendu peut être supprimée", () => {
  assert.equal(isAwaitingPayment({ ...order, status: "payée" }, now), false);
  assert.equal(isAwaitingPayment({ ...order, date: "2026-01-01T10:00:00Z" }, now), false);
  assert.equal(isAwaitingPayment({ ...order, restored: { a: { eu42: true } } }, now), false);
  assert.equal(isAwaitingPayment({ status: order.status }, now), false);
});
