// Firebase client SDK (browser). Safe to ship -- values come from NEXT_PUBLIC_*.
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
  );
}

export function getFirebaseApp() {
  if (!isFirebaseConfigured()) return null;
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

let analyticsStarted = false;

/**
 * Initialises Firebase Analytics once, in the browser only.
 * Returns the Analytics instance, or null when unsupported / unconfigured.
 */
export async function initFirebaseAnalytics() {
  if (analyticsStarted) return null;
  const app = getFirebaseApp();
  if (!app) return null;
  try {
    if (await isSupported()) {
      analyticsStarted = true;
      return getAnalytics(app);
    }
  } catch {
    // Analytics is unavailable (SSR, privacy mode, blocked cookies) -- ignore.
  }
  return null;
}
