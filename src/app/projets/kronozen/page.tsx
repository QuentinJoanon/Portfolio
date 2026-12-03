import React from 'react';
import type { Metadata } from 'next';
import { metaPage } from '@/lib/metadonnees';
import ProjectDetail, { DetailList, DetailSection } from '@/components/ProjectDetail';

export const metadata: Metadata = metaPage({
  titre: 'KronoZen - Heures et planning pour artisans du BTP | Quentin Joanon',
  description:
    'PWA de feuilles d\'heures et de planning pour artisans et PME du bâtiment. Saisie en 30 secondes, fonctionne sans réseau. Next.js, Supabase, IndexedDB.',
  chemin: '/projets/kronozen',
});

export default function KronozenPage() {
  return (
    <ProjectDetail
      slug="kronozen"
      name="KronoZen"
      subtitle="Feuilles d'heures et planning pour les artisans du bâtiment"
      badge="Mon produit"
      image="/kronozen.webp"
      website="https://kronozen.fr"
      stack={['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL (RLS)', 'PWA', 'IndexedDB (Dexie)', 'TanStack Query', 'Tailwind CSS', 'shadcn/ui', 'PostHog']}
    >
      <DetailSection title="Pourquoi ce projet">
        <p>
          Mon père est menuisier. Chaque semaine, il passait des heures sur Excel et des bouts de papier
          pour noter les heures de l&apos;équipe : combien sur tel chantier, quel jour, combien facturer ce mois-ci.
        </p>
        <p>
          Les outils existants étaient trop compliqués (faits pour de grosses entreprises), trop chers,
          ou inutilisables sur un chantier. J&apos;ai construit l&apos;outil dont il avait besoin, puis je l&apos;ai
          ouvert aux autres artisans.
        </p>
      </DetailSection>

      <DetailSection title="Ce que fait l'app">
        <DetailList
          items={[
            'Saisie des heures en 30 secondes : chantier, heures, type (travail, congé, maladie)',
            'Fonctionne sans réseau sur le chantier, synchronisation automatique au retour du réseau',
            'Installable sur iPhone et Android, sans passer par un store',
            'Deux espaces : le patron gère l\'équipe et les chantiers, le salarié saisit ses heures',
            'Planning des chantiers par glisser-déposer, consultable par les salariés',
            'Exports PDF pour le comptable, banque d\'heures supplémentaires, suivi par chantier',
          ]}
        />
      </DetailSection>

      <DetailSection title="Ce que ça m'a appris">
        <p>
          Un SaaS complet de A à Z, de l&apos;authentification à la facturation. Et surtout : une interface
          pensée pour des gens qui rentrent du chantier et ne veulent pas configurer 15 paramètres.
          Chaque retour terrain de mon père et des premiers clients a changé quelque chose dans l&apos;app.
        </p>
      </DetailSection>
    </ProjectDetail>
  );
}
