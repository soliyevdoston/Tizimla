import type { Metadata } from 'next';
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@/components/shared/Analytics';
import '../styles/globals.css';

const sans = Inter_Tight({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-sans',
  display: 'swap',
});

const serif = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://tizimla.uz'),
  title: {
    default: 'Tizimla — Sistemalar quramiz, muammolarni hal qilamiz',
    template: '%s — Tizimla',
  },
  description:
    "Tizimla — biznes va muassasalarni avtomatlashtirilgan raqamli ekotizimga aylantiruvchi mustaqil studiya.",
  openGraph: {
    type: 'website',
    locale: 'uz_UZ',
    url: 'https://tizimla.uz',
    siteName: 'Tizimla',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="uz"
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
