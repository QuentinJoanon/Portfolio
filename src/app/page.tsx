import type { Metadata } from 'next';
import Avis from '@/components/site/Avis';
import Contact from '@/components/site/Contact';
import Hero from '@/components/site/Hero';
import { FAQ } from '@/content/accueil';
import { metaPage } from '@/lib/metadonnees';
import { BandeauMots, Duel, Faq, Methode, Offres, Parcours, Projets } from '@/components/site/Sections';

const TITRE = 'Quentin Joanon · Développeur freelance Next.js et SaaS';
const DESCRIPTION =
  'Du prototype au SaaS qui tient en production. Audit, passage en production et SaaS de lancement au forfait, renfort à 450 € par jour. Lyon, Mâcon, remote.';

export const metadata: Metadata = metaPage({ titre: TITRE, description: DESCRIPTION, chemin: '/' });

/* La FAQ de l'accueil, lisible par les moteurs et les assistants. */
const DONNEES_FAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.r } })),
};

export default function Accueil() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DONNEES_FAQ) }} />
      <Hero />
      <main className="feuille">
        <Duel />
        <BandeauMots />
        <Projets />
        <Offres />
        <Methode />
        <Avis />
        <Parcours />
        <Faq />
      </main>
      <Contact />
    </>
  );
}
