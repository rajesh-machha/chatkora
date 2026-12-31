import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'CHATKORA | Flavour That Brings Food Alive.',
  description: 'Discover CHATKORA Signature Mint Chutney. Retail packs and food-service enquiries.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
