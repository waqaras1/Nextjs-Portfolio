import SiteSignalAnalytics from '@/components/analytics/SiteSignalAnalytics';
import UmamiAnalytics from '@/components/analytics/UmamiAnalytics';
import BackToTop from '@/components/common/BackToTop';
import BotraWidget from '@/components/common/BotraWidget';
import Footer from '@/components/common/Footer';
import Navbar from '@/components/common/Navbar';
import { ThemeProvider } from '@/components/common/ThemeProviders';
import { Toaster } from '@/components/ui/sonner';
import { generateMetadata as getMetadata } from '@/config/Meta';
import ReactLenis from 'lenis/react';
import { ViewTransitions } from 'next-view-transitions';
import { Instrument_Serif } from 'next/font/google';

import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['italic', 'normal'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

export const metadata = getMetadata('/');

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        className={instrumentSerif.variable}
        suppressHydrationWarning
      >
        <head>
          <UmamiAnalytics />
        </head>
        <body className="bg-[#F3F3F5] font-sans text-[#09090B] antialiased selection:bg-zinc-900 selection:text-white dark:bg-[#09090B] dark:text-[#FAFAFA] dark:selection:bg-white dark:selection:text-zinc-950">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <ReactLenis root>
              <Navbar />
              {children}
              <Footer />
              <BackToTop />
              <Toaster position="bottom-right" />
              <BotraWidget />
              <SiteSignalAnalytics />
            </ReactLenis>
          </ThemeProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
