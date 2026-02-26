import type { Metadata } from 'next';
import { Bebas_Neue, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SkipLink from '@/components/SkipLink';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://autococodesign.ro'),
  title: {
    default: 'Auto Coco Design | Service Auto Timișoara',
    template: '%s | Auto Coco Design',
  },
  description:
    'Auto Coco Design – service auto profesional în Timișoara. Reparații mecanice, roți, electric, coliziuni. Calitate și experiență pentru mașina ta.',
  keywords: [
    'service auto Timișoara',
    'reparații mecanice',
    'reparații coliziuni',
    'Auto Coco Design',
    'reparații electrice',
    'geometrie roți',
  ],
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className={`${bebasNeue.variable} ${sourceSans.variable}`}>
      <body className="font-body antialiased bg-white text-coco-black">
        <SkipLink />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
