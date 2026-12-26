'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import React from 'react';

export default function BotraWidget() {
  const pathname = usePathname();
  const widgetId = process.env.NEXT_PUBLIC_BOTRAAI_WIDGET_ID?.trim();

  if (!widgetId || pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <Script
      id="botraai-widget"
      src={`https://www.botraai.com/widget/${encodeURIComponent(widgetId)}/embed.js`}
      strategy="afterInteractive"
    />
  );
}
