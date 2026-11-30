'use client';
import Navbar from '@/components/Navbar';
import '../styles/globals.css';
import { ThemeProvider } from 'next-themes';
import Footer from '@/components/Footer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WD9P6KZV');`
        }} />
        {/* End Google Tag Manager */}

        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="google-site-verification" content="LlSauuJ7yTB1YQ0IcznVnNVey6wFMMgz1eGTSxEa1W8" />
        <meta name="author" content="Quentin Joanon" />
        <meta name="keywords" content="développeur fullstack, freelance, applications métiers, SaaS, React, Next.js, TypeScript, Supabase, PostgreSQL, Stripe, PWA, hors ligne, reprise de projet, Lyon, Mâcon" />
        <link rel="canonical" href="https://www.quentinjoanon.dev/" />

        {/* Schema.org JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Quentin Joanon',
              url: 'https://www.quentinjoanon.dev/',
              jobTitle: 'Développeur Fullstack, applications métiers et SaaS',
              description: 'Développeur fullstack freelance : applications métiers et SaaS en production avec React, Next.js, TypeScript et Supabase',
              address: {
                '@type': 'PostalAddress',
                addressRegion: 'Saône-et-Loire',
                addressCountry: 'FR'
              },
              sameAs: [
                'https://github.com/quentinjoanon',
                'https://www.linkedin.com/in/quentin-joanon',
                'https://www.malt.fr/profile/quentinjoanon'
              ],
              knowsAbout: ['React', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Stripe', 'Progressive Web Apps', 'SaaS', 'LiveKit', 'WordPress headless']
            })
          }}
        />
      </head>
      <body className="bg-white dark:bg-stone-900">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WD9P6KZV"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        <ThemeProvider enableSystem={true} attribute="class">
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
