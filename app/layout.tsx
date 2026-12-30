/**
 * NOTE ON ADVERTISING / ADSENSE:
 * If Google AdSense or any ad script is ever added to this project, it MUST be loaded
 * only on non-Islamic routes. All Islamic sections (/quran, /duas, /islamic-studies,
 * /quiz/islamic-quiz) must remain strictly 100% ad-free. UI badges or notices do not block ads;
 * the ad script itself must not be injected or executed on those pathnames.
 */

import type { Metadata, Viewport } from 'next';
import { DM_Sans, Playfair_Display, Amiri, Amiri_Quran, Noto_Naskh_Arabic, Scheherazade_New } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Script from 'next/script';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import JsonLd from '@/components/JsonLd';
import { AuthProvider } from '@/contexts/AuthContext';
import { SOCIAL_LINKS, YOUTUBE_CHANNELS } from '@/lib/social';
import ServiceWorkerRegistrar from '@/components/pwa/ServiceWorkerRegistrar';
import MobileTabBar from '@/components/pwa/MobileTabBar';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-body' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display' });
const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  preload: false,
  variable: '--font-arabic',
});
const notoNaskh = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  preload: false,
  variable: '--font-indopak',
});
const scheherazadeNew = Scheherazade_New({
  weight: ['400', '600', '700'],
  subsets: ['arabic'],
  display: 'swap',
  preload: false,
  variable: '--font-scheherazade-new',
});
// Quran reader fonts: one self-hosted font per script, so every OS and
// browser shows the same letters. Never fall back to fonts installed on the
// user's device. display 'block' avoids a flash of a different font while
// loading; preload false keeps these files off non-Quran pages.
const amiriQuran = Amiri_Quran({
  subsets: ['arabic'],
  weight: '400',
  variable: '--font-quran-uthmani',
  display: 'block',
  preload: false,
});
// Official KFGQPC Hafs font for the QPC Hafs text (data/quran/qpc). It draws
// the ayah-end ornaments and the small alif in the name of Allah.
// KFGQPC licence: free to use and distribute, must not be modified or sold.
const qpcHafs = localFont({
  src: '../data/quran/fonts/kfgqpc-hafs-uthmanic-script-v2.2.woff2',
  variable: '--font-quran-qpc-hafs',
  display: 'block',
  preload: false,
});
// "AlQuran IndoPak by QuranWBW" for the QUL Indo-Pak Nastaleeq text (data/quran/indopak).
// It draws the ayah-end circles and numbers. Its licence says not to distribute it
// without written notice to QuranWBW (quranwbw@gmail.com).
// "QCF_FullSurah_HD_COLOR-v1" (King Fahd Complex): surah names in calligraphy (lib/surahNames.ts).
// Downloaded only on pages that show a surah name.
const surahNames = localFont({
  src: '../data/quran/fonts/qcf-surah-names-v1.woff2',
  variable: '--font-surah-names',
  display: 'block',
  preload: false,
});

const indopakNastaleeq = localFont({
  src: '../data/quran/fonts/alquran-indopak-quranwbw.woff2',
  variable: '--font-quran-indopak',
  display: 'block',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://eduforeveryone.com'),
  title: 'EduForEveryone: Free Education for All',
  description: 'Free, high-quality courses, notes, and quizzes for every student. No fees. No barriers.',
  alternates: { canonical: './' },
  openGraph: {
    siteName: 'EduForEveryone',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/Main_Logo.jpg', width: 800, height: 800, alt: 'EduForEveryone' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [{ url: '/Main_Logo.jpg', width: 800, height: 800, alt: 'EduForEveryone' }],
  },
  // PWA install metadata. The manifest itself lives in app/manifest.ts.
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
  appleWebApp: {
    capable: true,
    title: 'EduForEveryone',
    // 'default' keeps the iOS status bar legible against the light gray body.
    statusBarStyle: 'default',
  },
};

export const viewport: Viewport = {
  themeColor: '#0f766e',
  width: 'device-width',
  initialScale: 1,
  // Required for env(safe-area-inset-*) so the bottom tab bar clears the
  // iPhone home indicator.
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isProduction = process.env.NODE_ENV === 'production';

  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} ${amiri.variable} ${notoNaskh.variable} ${scheherazadeNew.variable} ${indopakNastaleeq.variable} ${surahNames.variable} ${amiriQuran.variable} ${qpcHafs.variable}`}
    >
      <body className="font-body bg-gray-50 min-h-screen flex flex-col text-gray-900 antialiased">
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "EduForEveryone",
          url: "https://eduforeveryone.com",
          logo: "https://eduforeveryone.com/Main_Logo.jpg",
          sameAs: [...Object.values(SOCIAL_LINKS).filter(Boolean), ...YOUTUBE_CHANNELS.map((c) => c.url)],
        }} />
        <AuthProvider>

          {isProduction && (
            <>
              <Script
                src="https://www.googletagmanager.com/gtm.js?id=GTM-W78WWQWH"
                strategy="afterInteractive"
              />

              <Script
                src="https://www.googletagmanager.com/gtag/js?id=G-F7MCW76675"
                strategy="afterInteractive"
              />

              <Script id="google-analytics" strategy="afterInteractive">
                {`
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'G-F7MCW76675', {
                    page_path: window.location.pathname${process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview' ? ',\n                    debug_mode: true' : ''}
                  });
                `}
              </Script>
            </>
          )}

          <ServiceWorkerRegistrar />

          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />

          {/*
            Bottom tab bar is fixed, so the footer needs clearance underneath
            it on mobile. Spacer rather than body padding so it disappears
            cleanly at lg, where the tab bar is hidden.
          */}
          <div
            aria-hidden="true"
            className="lg:hidden h-14 pb-[env(safe-area-inset-bottom)]"
          />
          <MobileTabBar />
          <SpeedInsights />
          <Analytics />

        </AuthProvider>
      </body>
    </html>
  );
}