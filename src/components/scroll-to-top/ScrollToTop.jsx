'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Scrolls to the top on every route change (was the CRA ScrollToTop HOC).
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
