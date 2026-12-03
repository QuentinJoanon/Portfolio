import React from 'react';
import type { Metadata } from 'next';
import { metaPage } from '@/lib/metadonnees';
import ProjectDetail, { DetailList, DetailSection } from '@/components/ProjectDetail';

export const metadata: Metadata = metaPage({
  titre: 'TRAVIUM - Plateforme de recommandation de travaux | Quentin Joanon',
  description:
    'Plateforme de recommandation rémunérée de projets de travaux, lancée en novembre 2026. Next.js statique, Netlify, Resend.',
  chemin: '/projets/travium',
});

export default function TraviumPage() {
  return (
    <ProjectDetail
      slug="travium"
      name="TRAVIUM"
      subtitle="Recommandation rémunérée de projets de travaux"
      period="Lancé en novembre 2026"
      image="/travium.webp"
      website="https://travium.fr/"
      stack={['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Netlify', 'Netlify Forms', 'Resend']}
    >
      <DetailSection title="Le projet">
        <p>
          Hors des grandes villes, c&apos;est encore le bouche-à-oreille qui permet de trouver un bon artisan.
          TRAVIUM le rend simple et le récompense : n&apos;importe qui peut recommander un projet de travaux,
          TRAVIUM trouve l&apos;artisan, et l&apos;apporteur est récompensé si le chantier se fait.
        </p>
      </DetailSection>

      <DetailSection title="Ce que j'ai livré">
        <p>
          Le client avait une maquette générée par IA. Je m&apos;en suis servi comme inspiration pour les écrans
          et les parcours, pas comme un rendu à copier, pour éviter l&apos;effet « site générique ».
        </p>
        <DetailList
          items={[
            'Trois parcours : je recommande un projet, j\'ai des travaux, je suis artisan',
            'Photos du chantier prises directement depuis la page, sans perte sur Android',
            'Formulaires et envoi des photos sans base de données, mails de confirmation automatiques',
            'Site statique rapide, mise en ligne sur le domaine du client et référencement Google',
          ]}
        />
      </DetailSection>

      <DetailSection title="Pourquoi ce choix technique">
        <p>
          Un petit budget de lancement et une mise en relation encore faite à la main : pas besoin de comptes
          ni de base de données en V1. Un site statique coûte presque rien à héberger et laisse la porte
          ouverte à un back-office quand l&apos;activité le justifiera.
        </p>
      </DetailSection>
    </ProjectDetail>
  );
}
