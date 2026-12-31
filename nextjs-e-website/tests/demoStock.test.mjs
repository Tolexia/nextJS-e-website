import assert from "node:assert/strict";
import test from "node:test";
import { demoStockUpdates } from "../src/lib/demoStock.mjs";
import { offeredSizes } from "../src/lib/sizes.mjs";

test("remplit les paires sans pointure et retire l'ancien stock", () => {
  const updates = demoStockUpdates({ a: { gender: "homme", stock: 3 }, b: { gender: "femme" } });
  assert.deepEqual(offeredSizes({ sizes: updates["a/sizes"] }).map(({ size }) => size), [40, 41, 42, 43, 44, 45, 46]);
  assert.deepEqual(offeredSizes({ sizes: updates["b/sizes"] }).map(({ size }) => size), [36, 37, 38, 39, 40, 41]);
  assert.equal(updates["a/stock"], null);
});

test("ne touche pas une paire dont les pointures sont déjà saisies", () => {
  assert.deepEqual(demoStockUpdates({ a: { gender: "homme", sizes: { eu42: 0 } } }), {});
});
