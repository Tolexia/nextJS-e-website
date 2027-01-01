import { sizeKey, totalStock } from "./sizes.mjs";

const RANGES = { homme: [40, 46], femme: [36, 41] };
const QUANTITIES = [4, 7, 0, 9, 3, 6, 2, 8, 5];

// Only pairs without any size are filled in, so stock typed in the back office is never replaced.
export function demoStockUpdates(shoes) {
  const updates = {};
  Object.entries(shoes ?? {}).forEach(([id, shoe], index) => {
    if (totalStock(shoe) !== null) {
      return;
    }
    const [first, last] = RANGES[shoe.gender] ?? [36, 46];
    const sizes = {};
    for (let size = first; size <= last; size += 1) {
      sizes[sizeKey(size)] = QUANTITIES[(size - first + index * 2) % QUANTITIES.length];
    }
    updates[`${id}/sizes`] = sizes;
    updates[`${id}/stock`] = null;
  });
  return updates;
}
