import React from 'react';
import type { Metadata } from 'next';
import { metaPage } from '@/lib/metadonnees';
import ProjectDetail, { DetailList, DetailSection } from '@/components/ProjectDetail';

export const metadata: Metadata = metaPage({
  titre: 'MecateamCluster - Site Next.js et WordPress headless | Quentin Joanon',
  description:
    'Site du pôle national de la maintenance ferroviaire. WordPress headless pour les éditeurs, Next.js pour la performance. Mission suivie depuis 2023.',
  chemin: '/projets/mecateamcluster',
});

export default function MecateamClusterPage() {
  return (
    <ProjectDetail
      slug="mecateamcluster"
      name="MecateamCluster"
      subtitle="Site du pôle national de la maintenance ferroviaire"
      period="Depuis 2023, avec Didier Carlet Studio"
      image="/mecateamcluster.webp"
      website="https://www.mecateamcluster.org/"
      stack={['Next.js', 'TypeScript', 'WordPress headless', 'ACF', 'GraphQL', 'Sass', 'Vercel']}
    >
      <DetailSection title="Le projet">
        <p>
          MecateamCluster réunit les entreprises de la maintenance ferroviaire. Le site devait devenir
          beaucoup plus rapide, sans changer les habitudes des équipes qui publient le contenu dans WordPress.
        </p>
      </DetailSection>

      <DetailSection title="La solution">
        <p>
          WordPress reste en back-office, pour que les éditeurs gardent leur interface. Next.js sert le site,
          pour la vitesse et le référencement. Les deux communiquent en GraphQL.
        </p>
        <p>
          Des champs ACF permettent de modifier toute la page d&apos;accueil sans toucher au code : textes,
          images, ordre des sections.
        </p>
      </DetailSection>

      <DetailSection title="Depuis la mise en ligne">
        <p>Je continue de faire évoluer le site. Parmi les derniers chantiers :</p>
        <DetailList
          items={[
            'Les corrections d\'articles apparaissent tout de suite : WordPress prévient le site à chaque enregistrement',
            'Une panne du CMS ne fait plus tomber le site : il continue d\'afficher ce qu\'il peut',
            'Annuaire des adhérents, offres de formation et actualités gérés depuis WordPress',
          ]}
        />
      </DetailSection>
    </ProjectDetail>
  );
}
