// Shows the demo stock it would set, then writes it with --write. Needs `firebase login`.
import { demoStockUpdates } from "../src/lib/demoStock.mjs";
import { getAccessToken } from "./firebaseCliToken.mjs";

const SHOES_URL = "https://nextjs-e-website-default-rtdb.europe-west1.firebasedatabase.app/shoes.json";

const response = await fetch(SHOES_URL);
if (!response.ok) {
  throw new Error(`Lecture des produits refusée (${response.status}).`);
}
const shoes = await response.json();
const updates = demoStockUpdates(shoes);

for (const [id, shoe] of Object.entries(shoes ?? {})) {
  const sizes = updates[`${id}/sizes`];
  const detail = sizes
    ? Object.entries(sizes).map(([key, stock]) => `${key.slice(2)}: ${stock}`).join(", ")
    : "pointures déjà saisies, inchangé";
  console.log(`${shoe.name} -> ${detail}`);
}

if (Object.keys(updates).length === 0) {
  console.log("Rien à écrire.");
} else if (!process.argv.includes("--write")) {
  console.log("Rien n'a été écrit. Relance avec --write pour enregistrer.");
} else {
  const written = await fetch(SHOES_URL, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${await getAccessToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });
  if (!written.ok) {
    throw new Error(`Écriture refusée (${written.status}) : ${await written.text()}`);
  }
  console.log("Stock enregistré.");
}
