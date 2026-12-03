import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import Effets from '@/components/site/Effets';
import '../styles/site.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });

const SITE = 'https://www.quentinjoanon.dev';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  authors: [{ name: 'Quentin Joanon', url: SITE }],
  keywords: [
    'développeur freelance Next.js',
    'product engineer SaaS',
    'applications métiers',
    'SaaS',
    'React',
    'Next.js',
    'TypeScript',
    'Supabase',
    'PostgreSQL',
    'Stripe',
    'PWA hors ligne',
    'reprise de prototype',
    'Lyon',
    'Mâcon',
  ],
  verification: { google: 'LlSauuJ7yTB1YQ0IcznVnNVey6wFMMgz1eGTSxEa1W8' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export const viewport: Viewport = { themeColor: '#0A1238' };

const PERSONNE = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Quentin Joanon',
  url: `${SITE}/`,
  image: `${SITE}/quentin_joanon.webp`,
  jobTitle: 'Développeur freelance Next.js, product engineer SaaS',
  description:
    'Concepteur d’applications métiers et de SaaS en React, Next.js et Supabase, de zéro ou en reprise d’une app existante.',
  address: { '@type': 'PostalAddress', addressRegion: 'Saône-et-Loire', addressCountry: 'FR' },
  sameAs: [
    'https://github.com/QuentinJoanon',
    'https://www.linkedin.com/in/quentin-joanon/',
    'https://www.malt.fr/profile/quentinjoanon',
  ],
  knowsAbout: [
    'React',
    'Next.js',
    'TypeScript',
    'Supabase',
    'PostgreSQL',
    'Stripe',
    'Progressive Web Apps',
    'SaaS',
    'LiveKit',
    'WordPress headless',
  ],
};

const GTM = 'GTM-WD9P6KZV';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // La classe « anim » est ajoutée avant l'affichage si l'utilisateur accepte le mouvement.
    <html lang="fr" className={jakarta.variable} suppressHydrationWarning>
      <body>
        <Script id="anim" strategy="beforeInteractive">
          {`if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('anim')`}
        </Script>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');`}
        </Script>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSONNE) }} />
        <Effets />
        {children}
      </body>
    </html>
  );
}
