import type { Metadata, Viewport } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google';
import './portfolio.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://fortunealebiosu.dev'),
  title: 'Fortune Alebiosu — Product engineer, building Trace',
  description:
    'Fullstack, product-minded. Fortune Alebiosu takes ideas from first sketch to shipped, on web and mobile. Currently building Trace, a pre-launch review by specialist AI reviewers.',
  alternates: {
    canonical: 'https://fortunealebiosu.dev/',
  },
  openGraph: {
    title: 'Fortune Alebiosu — Product engineer, building Trace',
    description:
      'Fullstack, product-minded. Currently building Trace, a pre-launch review by specialist AI reviewers.',
    url: 'https://fortunealebiosu.dev/',
    images: [{ url: 'https://fortunealebiosu.dev/assets/og.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: [
      { url: '/assets/favicon.svg', type: 'image/svg+xml' },
      { url: '/assets/favicon-32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: '/assets/apple-touch-icon.png',
  },
  verification: {
    google: 'CbBtPM3tMTrn1_aEgueq4S1_PrNX2Qs5Z-AKwznwc7g',
  },
};

export const viewport: Viewport = {
  // Needed so env(safe-area-inset-*) is non-zero on notched iPhones.
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#EDE8DD' },
    { media: '(prefers-color-scheme: dark)', color: '#151412' },
  ],
};

const themeBoot = `
(function () {
  try {
    var t = localStorage.getItem('fa-theme');
    if (!t) t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
  } catch (e) {}
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        {/* Same Google Fonts URL as the approved static preview (includes opsz axis). */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        {children}
        <GoogleAnalytics gaId="G-BZ5CJ8DH33" />
      </body>
    </html>
  );
}
