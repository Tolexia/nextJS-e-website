import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getDatabase } from "firebase-admin/database";

const databaseURL = "https://nextjs-e-website-default-rtdb.europe-west1.firebasedatabase.app";

export function getAdminApp() {
  if (getApps().length > 0) {
    return getApp();
  }

  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) {
    const error = new Error("FIREBASE_SERVICE_ACCOUNT_JSON manquant");
    error.status = 503;
    throw error;
  }

  let credentials;
  try {
    credentials = JSON.parse(raw);
  } catch {
    const error = new Error("FIREBASE_SERVICE_ACCOUNT_JSON illisible");
    error.status = 503;
    throw error;
  }

  return initializeApp({
    credential: cert(credentials),
    databaseURL,
  });
}

export function getAdminDatabase() {
  return getDatabase(getAdminApp());
}

export async function verifyAdminToken(authorization) {
  const match = /^Bearer (.+)$/.exec(authorization || "");
  if (!match) {
    const error = new Error("Authentification requise");
    error.status = 401;
    throw error;
  }

  const decoded = await getAuth(getAdminApp()).verifyIdToken(match[1]);
  if (decoded.admin !== true) {
    const error = new Error("Compte non autorisé");
    error.status = 403;
    throw error;
  }
  return decoded;
}
