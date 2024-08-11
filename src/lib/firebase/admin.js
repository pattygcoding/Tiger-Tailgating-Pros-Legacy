// Firebase Admin SDK (server only). Never import this from a client component.
import { getApps, initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

export function isFirebaseAdminConfigured() {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY
  );
}

export function getFirebaseAdminApp() {
  if (!isFirebaseAdminConfigured()) return null;
  if (getApps().length) return getApps()[0];

  // Env vars store the key as a single line with literal \n escapes.
  const privateKey = process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n');

  return initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey,
    }),
  });
}

/** Returns a Firestore instance, or null when the admin SDK is not configured. */
export function getDb() {
  const app = getFirebaseAdminApp();
  if (!app) return null;
  return getFirestore(app);
}
