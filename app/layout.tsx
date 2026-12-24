import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import { person, siteUrl } from '@/data/portfolio';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

const title = `${person.name}, ${person.title}`;
const description =
  'Solution architect at Bristlecone. Led the migration of Experian’s fraud detection platform to AWS, and built SEPA Instant payment processing for European banks.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { type: 'website', url: '/', title, description, siteName: person.name },
  twitter: { card: 'summary_large_image', title, description },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  jobTitle: person.title,
  worksFor: { '@type': 'Organization', name: 'Bristlecone' },
  url: siteUrl,
  sameAs: [person.linkedin, person.github],
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
};

const themeScript = `(function(){var t;try{t=localStorage.getItem('portfolio-theme')}catch(e){}document.documentElement.classList.add(t==='light'?'light':'dark')})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <style>{'.needs-js { display: none !important }'}</style>
        </noscript>
      </head>
      <body className="font-sans">
        {children}
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
      </body>
    </html>
  );
}
