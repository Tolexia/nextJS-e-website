import { isSize, sizeKey } from "./sizes.mjs";
import { readStock, stockAfterRelease, stockAfterReserve } from "./stock.mjs";

function conflict(message) {
  const error = new Error(message);
  error.status = 409;
  return error;
}

function stockRef(db, line) {
  return db.ref(`shoes/${line.id}/sizes/${sizeKey(line.size)}`);
}

// Firebase first runs a transaction on its local cache, where an unread value is null.
// Giving null back, rather than aborting, makes it try again with the server's value.
function changeStock(ref, change) {
  return ref.transaction((current) => {
    if (current === null) {
      return null;
    }
    const next = change(current);
    return next === null ? undefined : next;
  });
}

export async function reserveProductStock(db, line) {
  const result = await changeStock(stockRef(db, line), (current) => stockAfterReserve(current, line.quantity));

  if (!result.committed || result.snapshot.val() === null) {
    const stock = readStock(result.snapshot.val());
    throw conflict(stock === null
      ? `${line.name} is not available in EU ${line.size}`
      : `Not enough pairs left: ${line.name}, EU ${line.size}`);
  }
}

export async function releaseProductStock(db, line) {
  return changeStock(stockRef(db, line), (current) => stockAfterRelease(current, line.quantity));
}

export async function releaseReservedStock(db, orderId) {
  const orderRef = db.ref(`orders/${orderId}`);
  const snapshot = await orderRef.get();
  if (!snapshot.exists()) {
    return;
  }

  const order = snapshot.val();
  if (order.status === "payée" || !Array.isArray(order.items)) {
    return;
  }

  for (const line of order.items) {
    if (!line || typeof line.id !== "string" || !isSize(line.size) || !Number.isInteger(line.quantity) || line.quantity < 1) {
      continue;
    }

    const marker = orderRef.child(`restored/${line.id}/${sizeKey(line.size)}`);
    const claim = await marker.transaction((current) => (current === true ? undefined : true));
    if (!claim.committed) {
      continue;
    }

    const restored = await releaseProductStock(db, line);
    if (!restored.committed) {
      await marker.set(false);
    }
  }
}
