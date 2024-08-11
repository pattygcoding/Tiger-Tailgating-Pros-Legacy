'use client';

import React from 'react';
import { Menu } from '@/menu';
import { SocialIcons } from '@/components/social-icons';
import ScrollToTop from '@/components/scroll-to-top/ScrollToTop';
import FirebaseAnalytics from '@/components/firebase-analytics/FirebaseAnalytics';

export default function SiteChrome({ children }) {
  return (
    <>
      <ScrollToTop />
      <Menu />
      <div className="s_c">
        <main>{children}</main>
        <SocialIcons />
      </div>
      <FirebaseAnalytics />
    </>
  );
}
