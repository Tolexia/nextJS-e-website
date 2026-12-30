import assert from "node:assert/strict";
import test from "node:test";
import { releaseReservedStock, reserveProductStock } from "../src/lib/stockReserve.mjs";

// In-memory database that, like Firebase, first runs a transaction with null for a value it has not read.
function fakeDb(data) {
  const read = (path) => path.split("/").reduce((node, key) => node?.[key] ?? null, data);
  const write = (path, value) => {
    const keys = path.split("/");
    const last = keys.pop();
    keys.reduce((node, key) => (node[key] ??= {}), data)[last] = value;
  };
  const snapshot = (path) => ({ val: () => read(path), exists: () => read(path) !== null });
  const ref = (path) => ({
    get: async () => snapshot(path),
    set: async (value) => write(path, value),
    child: (sub) => ref(`${path}/${sub}`),
    transaction: async (update) => {
      if (update(null) === undefined) {
        return { committed: false, snapshot: { val: () => null } };
      }
      const next = update(read(path));
      if (next !== undefined) {
        write(path, next);
      }
      return { committed: next !== undefined, snapshot: snapshot(path) };
    },
  });
  return { ref };
}

const line = { id: "a", name: "Run", size: 42, quantity: 2 };

test("la réservation ne touche que la pointure choisie", async () => {
  const data = { shoes: { a: { sizes: { eu41: 3, eu42: 3 } } } };
  await reserveProductStock(fakeDb(data), line);
  assert.deepEqual(data.shoes.a.sizes, { eu41: 3, eu42: 1 });
  await assert.rejects(reserveProductStock(fakeDb(data), line), /Not enough pairs left: Run, EU 42/);
  await assert.rejects(reserveProductStock(fakeDb(data), { ...line, size: 45 }), /not available in EU 45/);
  assert.deepEqual(data.shoes.a.sizes.eu42, 1);
});

test("le stock de chaque pointure est rendu une seule fois", async () => {
  const data = {
    shoes: { a: { sizes: { eu41: 0, eu42: 1 } } },
    orders: { o: { status: "en attente de paiement", items: [line, { ...line, size: 41, quantity: 1 }] } },
  };
  await releaseReservedStock(fakeDb(data), "o");
  await releaseReservedStock(fakeDb(data), "o");
  assert.deepEqual(data.shoes.a.sizes, { eu41: 1, eu42: 3 });
});
