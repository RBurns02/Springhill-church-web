import type { Metadata } from 'next';
import { Inter, Fraunces, Great_Vibes } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import './spc-redesign.css';
import './spc-pages.css';
import './spc-motion.css';
import './spc-site-cleanup.css';
import './spc-heritage.css';
import './spc-stage.css';
import './spc-christmas.css';
import { seasonScript } from '@/lib/season';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import SpcMotion from '@/components/SpcMotion';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap', style: ['normal', 'italic'], axes: ['opsz', 'SOFT'] });
const greatVibes = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--font-script', display: 'swap' });

export const metadata: Metadata = {
  title: 'Springhill Pentecostal Church',
  description: 'A warm, Spirit-filled community in Wesson, MS. Join us for worship, prayer, and fellowship every Sunday.',
  metadataBase: new URL('https://www.spcwesson.com'),
  openGraph: {
    title: 'Springhill Pentecostal Church',
    description: 'A Spirit-filled community in Wesson, MS. Everyone is welcome.',
    type: 'website',
    images: [{ url: '/og-springhill.png', width: 1200, height: 630, alt: 'Springhill Pentecostal Church – SPC Wesson, MS Est. 1935' }],
  },
  twitter: {
    card: 'summary_large_image', title: 'Springhill Pentecostal Church',
    description: 'A Spirit-filled community in Wesson, MS. Everyone is welcome.', images: ['/og-springhill.png'],
  },
};

const schema = {
  '@context': 'https://schema.org', '@type': 'Church',
  name: 'Springhill Pentecostal Church',
  url: 'https://www.spcwesson.com',
  logo: 'https://www.spcwesson.com/og-springhill.png',
  image: 'https://www.spcwesson.com/og-springhill.png',
  description: 'A Spirit-filled Apostolic Pentecostal church in Wesson, MS. Join us for worship, Biblical teaching, and fellowship.',
  address: {
    '@type': 'PostalAddress', streetAddress: '1090 Springhill Road',
    addressLocality: 'Wesson', addressRegion: 'MS', postalCode: '39191', addressCountry: 'US',
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '10:00', closes: '12:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '18:00', closes: '20:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Wednesday', opens: '19:30', closes: '21:00' },
  ],
  sameAs: ['https://www.facebook.com/share/1GpFMM7VC2/', 'https://www.instagram.com/spcwesson', 'https://soundcloud.com/spcwesson'],
};

// Runs before first paint: marks the page as scripted and tracks whether it has been scrolled, so the header
// can float over the opening of a page and turn solid the moment the page moves (see app/spc-stage.css).
const headerScript = `(function(){try{var d=document.documentElement;d.classList.add('spc-js');var s=function(){d.classList.toggle('spc-page-scrolled',window.scrollY>25)};window.addEventListener('scroll',s,{passive:true});s();}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${display.variable} ${greatVibes.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: seasonScript }} /><script dangerouslySetInnerHTML={{ __html: headerScript }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></head>
      <body className="min-h-screen flex flex-col">
        <SpcMotion />
        <Nav />
        <main className="flex-1" id="main-content">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
