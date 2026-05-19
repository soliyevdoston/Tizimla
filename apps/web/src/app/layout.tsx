import type { Metadata } from 'next';
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { Toaster } from 'sonner';
import { Analytics } from '@/components/shared/Analytics';
import JsonLd from '@/components/seo/JsonLd';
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
        <JsonLd data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Tizimla',
            url: 'https://tizimla.uz',
            logo: 'https://tizimla.uz/og.png',
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: '+998-90-000-00-00',
              contactType: 'customer support',
              availableLanguage: ['uz', 'ru'],
            },
            sameAs: [],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Tizimla',
            url: 'https://tizimla.uz',
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://tizimla.uz/uz/journal?q={search_term_string}',
              'query-input': 'required name=search_term_string',
            },
          },
        ]} />
        {children}
        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: '#22180F',
              border: '1px solid #4A3A2A',
              color: '#EDE2D0',
              fontFamily: 'var(--font-sans)',
            },
          }}
        />
        <Analytics />
      </body>
    </html>
  );
}
