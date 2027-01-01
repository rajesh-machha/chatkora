import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'CHATKORA | Flavour That Brings Food Alive.',
  description: 'Discover CHATKORA Signature Mint Chutney. Retail packs and food-service enquiries.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Preload only the three font files used in the initial viewport. */}
        <link
          rel="preload"
          href="/fonts/lato-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/playfair-display-variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/poppins-semibold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
