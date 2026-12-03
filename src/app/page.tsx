import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import ExpertiseSection from '@/components/ExpertiseSection';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.quentinjoanon.dev/' },
  title: 'Quentin JOANON : Développeur Fullstack, applications métiers & SaaS',
  description:
    'Développeur fullstack freelance React, Next.js, TypeScript, Supabase. Je conçois des applications métiers et SaaS en production, de zéro ou en reprise d\'un projet existant. Lyon, Mâcon, télétravail.',
  openGraph: {
    title: 'Quentin JOANON : Développeur Fullstack, applications métiers & SaaS',
    description: 'Développeur fullstack freelance. Applications métiers et SaaS en production, de zéro ou en reprise. React, Next.js, TypeScript, Supabase.',
    url: 'https://www.quentinjoanon.dev/',
    siteName: 'Portfolio Quentin Joanon',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: 'https://www.quentinjoanon.dev/quentin_joanon.webp',
        width: 1200,
        height: 630,
        alt: 'Quentin Joanon - Développeur Fullstack'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quentin JOANON : Développeur Fullstack, applications métiers & SaaS',
    description: 'Développeur fullstack freelance. Applications métiers et SaaS. React, Next.js, TypeScript, Supabase.',
    images: ['https://www.quentinjoanon.dev/quentin_joanon.webp']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  }
};

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 md:max-w-5xl">
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
