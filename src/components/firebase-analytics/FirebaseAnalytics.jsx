'use client';

import { useEffect } from 'react';

// Mounts Firebase Analytics once, in the browser only (no UI).
// The SDK is imported dynamically so it is never evaluated during SSR/prerender.
export default function FirebaseAnalytics() {
  useEffect(() => {
    let cancelled = false;
    import('@/lib/firebase/client')
      .then(({ initFirebaseAnalytics }) => {
        if (!cancelled) initFirebaseAnalytics();
      })
      .catch(() => {
        // Analytics is best-effort; never block the UI on it.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}

