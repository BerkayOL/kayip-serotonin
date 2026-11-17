import type { Metadata, Viewport } from 'next';
import { DM_Serif_Display, DM_Sans } from 'next/font/google';
import './globals.css';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { PlayerBar } from '@/components/music/PlayerBar';
import { PlayerProvider } from '@/components/music/PlayerProvider';
import { BRAND_COLORS } from '@/lib/brand';
import { siteMetadata } from '@/lib/metadata';

const dmSerifDisplay = DM_Serif_Display({
  variable: '--font-dm-serif',
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: BRAND_COLORS.background,
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: `${siteMetadata.name} — Bağımsız Müzik Projesi`,
    template: `%s — ${siteMetadata.name}`,
  },
  description: siteMetadata.description,
  metadataBase: new URL(siteMetadata.url),
  openGraph: {
    type: 'website',
    locale: siteMetadata.locale,
    url: siteMetadata.url,
    siteName: siteMetadata.name,
    title: siteMetadata.name,
    description: siteMetadata.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMetadata.name,
    description: siteMetadata.description,
  },
  icons: {
    icon: [
      { url: '/images/logo.png', type: 'image/png' },
      { url: '/icon.png', type: 'image/png' },
    ],
    shortcut: '/images/logo.png',
    apple: '/images/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="tr"
      className={`${dmSerifDisplay.variable} ${dmSans.variable}`}
    >
      <body className="flex flex-col min-h-dvh">
        <a href="#main-content" className="skip-link">
          İçeriğe geç
        </a>
        <PlayerProvider>
          <SiteNav />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <PlayerBar />
          <SiteFooter />
        </PlayerProvider>
      </body>
    </html>
  );
}
