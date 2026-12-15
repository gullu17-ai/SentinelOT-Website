import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { isPublicSite, siteUrl } from '@/lib/content';
import './globals.css';
import Navigation from '@/components/Navigation';
import { Footer } from '@/components/Site';
import StructuredData from '@/components/StructuredData';
import { siteEntities } from '@/lib/structured-data';
const plexSans = localFont({
  src: [
    { path: './fonts/ibm-plex-sans-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/ibm-plex-sans-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/ibm-plex-sans-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/ibm-plex-sans-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
});
const plexMono = localFont({
  src: [
    { path: './fonts/ibm-plex-mono-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/ibm-plex-mono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'SentinelOT | Offline-first OT/ICS Security & Monitoring', template: '%s | SentinelOT' },
  description: 'Offline-first OT/ICS monitoring research prototype from FAST NUCES Islamabad: passive asset discovery, protocol-aware alerts, local vulnerability matching.',
  applicationName: 'SentinelOT',
  category: 'Industrial cybersecurity',
  creator: 'SentinelOT research team',
  publisher: 'SentinelOT',
  alternates: { canonical: '/' },
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/media/sentinelot-mark.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' },
  robots: { index: isPublicSite, follow: true, ...(isPublicSite ? { googleBot: { index: true, follow: true, 'max-image-preview': 'large' as const, 'max-snippet': -1, 'max-video-preview': -1 } } : {}) },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || 'cw6Ilp5BAVuwBmW5MfqTwkvPQuz6v57l0YkM6uhqROA', other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined },
  openGraph: { title: 'SentinelOT | Offline-first OT/ICS Security', siteName: 'SentinelOT', locale: 'en_US', description: 'Passive industrial network monitoring, asset discovery and explainable alerts. A research prototype from FAST NUCES Islamabad.', type: 'website', url: '/', images: [{ url: '/social-preview.png', width: 1200, height: 630, alt: 'SentinelOT. Offline-first visibility for industrial networks. Research prototype.' }] },
  twitter: { card: 'summary_large_image', title: 'SentinelOT | Offline-first OT/ICS Security', description: 'Passive industrial network monitoring, asset discovery and explainable alerts. A research prototype from FAST NUCES Islamabad.', images: ['/social-preview.png'] },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`}><body id="top"><StructuredData data={siteEntities} /><a className="skip-link" href="#main">Skip to content</a><Navigation /><main id="main">{children}</main><Footer /></body></html>;
}
