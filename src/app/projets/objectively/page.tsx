import React from 'react';
import type { Metadata } from 'next';
import { metaPage } from '@/lib/metadonnees';
import ProjectDetail, { DetailList, DetailSection } from '@/components/ProjectDetail';

export const metadata: Metadata = metaPage({
  titre: 'Objectively - SaaS d\'évaluation multi-critères | Quentin Joanon',
  description:
    'SaaS B2B qui remplace Excel pour les évaluations collaboratives pondérées : fournisseurs, candidats, projets. Utilisé par Le Cèdre. Next.js, Supabase, Stripe.',
  chemin: '/projets/objectively',
});

export default function ObjectivelyPage() {
  return (
    <ProjectDetail
      slug="objectively"
      name="Objectively"
      subtitle="SaaS B2B d'évaluation multi-critères"
      badge="Mon produit"
      image="/objectively.webp"
      website="https://objectively.fr/"
      stack={['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL (RLS)', 'Supabase Realtime', 'Stripe', 'Tailwind CSS', 'Vercel']}
    >
      <DetailSection title="Le problème">
        <p>
          Choisir un fournisseur, un candidat ou un projet à plusieurs, c&apos;est souvent un fichier Excel
          qui circule par mail, des versions qui se contredisent, et une décision qui repose sur le ressenti.
        </p>
        <p>
          Objectively remplace ce fichier : vous définissez des critères, vous les pondérez, chaque évaluateur
          note, et le score final se calcule tout seul.
        </p>
        <p>
          Il est utilisé par Le Cèdre, centrale d&apos;achats de 12 000 organisations, pour ses évaluations
          fournisseurs.
        </p>
      </DetailSection>

      <DetailSection title="Ce que j'ai construit">
        <DetailList
          items={[
            'Grilles de critères hiérarchiques, avec une pondération contrôlée à chaque niveau',
            'Deux modes : auto-évaluation par chaque option, ou comité de plusieurs évaluateurs pondérés',
            'Évaluateurs externes sans compte, via un lien sécurisé',
            'Espaces de travail multi-clients, données isolées par Row Level Security, invitations par email',
            'Abonnements Stripe avec webhooks, du plan Pro jusqu\'à l\'offre Business sur devis',
            'Exports PDF et CSV, bibliothèque de critères réutilisables, thèmes par espace',
            'En cours : un module d\'enchères inversées en temps réel pour les acheteurs',
          ]}
        />
      </DetailSection>
    </ProjectDetail>
  );
}
