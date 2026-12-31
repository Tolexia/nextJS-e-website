import { getAccessToken } from "./firebaseCliToken.mjs";

const PROJECT_ID = "nextjs-e-website";
const ADMIN_UID = "HCydGlgDx3gJRpvtnvEWeV9sx7A3";
const ADMIN_EMAIL = "axelcroizepro@gmail.com";

const writeAdminDocument = async (accessToken) => {
  const url = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/${encodeURIComponent("(default)")}/documents/users/${ADMIN_UID}?updateMask.fieldPaths=email&updateMask.fieldPaths=is_admin`;
  const response = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fields: {
        email: { stringValue: ADMIN_EMAIL },
        is_admin: { booleanValue: true },
      },
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Écriture Firestore refusée (${response.status}) : ${detail}`);
  }
};

const setAdminClaim = async (accessToken) => {
  const response = await fetch(`https://identitytoolkit.googleapis.com/v1/projects/${PROJECT_ID}/accounts:update`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      localId: ADMIN_UID,
      customAttributes: JSON.stringify({ admin: true }),
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Claim admin refusé (${response.status}) : ${detail}`);
  }
};

const readAdminClaim = async (accessToken) => {
  const response = await fetch(`https://identitytoolkit.googleapis.com/v1/projects/${PROJECT_ID}/accounts:lookup`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ localId: [ADMIN_UID] }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Lecture du claim refusée (${response.status}) : ${detail}`);
  }

  const data = await response.json();
  return data.users?.[0]?.customAttributes ?? null;
};

const accessToken = await getAccessToken();
await writeAdminDocument(accessToken);
await setAdminClaim(accessToken);
const customAttributes = await readAdminClaim(accessToken);

console.log(`Document users/${ADMIN_UID} écrit avec is_admin=true.`);
console.log(`Claim Auth : ${customAttributes}`);
