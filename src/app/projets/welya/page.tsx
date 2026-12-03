import React from 'react';
import type { Metadata } from 'next';
import { metaPage } from '@/lib/metadonnees';
import ProjectDetail, { DetailList, DetailSection } from '@/components/ProjectDetail';

export const metadata: Metadata = metaPage({
  titre: 'Welya - Fiabiliser un SaaS de webinaires en direct | Quentin Joanon',
  description:
    'Mission front sur un SaaS de webinaires en direct : stabilisation du live, performance des pages, tests. React, TypeScript, LiveKit.',
  chemin: '/projets/welya',
});

export default function WelyaPage() {
  return (
    <ProjectDetail
      slug="welya"
      name="Welya"
      subtitle="SaaS de webinaires en direct"
      badge="Mission en cours"
      period="Depuis juin 2026"
      image="/welya.webp"
      website="https://welya.io/"
      stack={['React', 'TypeScript', 'Vite', 'LiveKit', 'HLS', 'Tailwind CSS', 'Stripe', 'Vitest', 'Testing Library']}
    >
      <DetailSection title="Le contexte">
        <p>
          Welya permet de vendre pendant un webinaire : paiement, prise de rendez-vous et formulaires
          directement dans le live. Ses clients investissent parfois des budgets publicitaires importants
          pour une seule soirée.
        </p>
        <p>
          Un bug pendant le direct, c&apos;est ce budget perdu. La règle est donc simple : zéro bug en production.
        </p>
      </DetailSection>

      <DetailSection title="Mon rôle">
        <p>
          Je travaille côté front dans une petite équipe technique, et je touche au back quand c&apos;est utile.
          J&apos;ai d&apos;abord stabilisé l&apos;outil, puis je suis passé aux fonctionnalités.
        </p>
        <DetailList
          items={[
            'Diagnostic des gels d\'image et de son pendant les lives, mesures à l\'appui, jusqu\'à la cause racine',
            'Réglages de publication vidéo pour garder un live fluide sur une connexion moyenne',
            'Performance des pages de live : chargement à la demande, moins de rendus inutiles',
            'Mise en place des tests front (Vitest, Testing Library) sur un code qui n\'en avait presque pas',
            'Recette sur staging avant chaque mise en production',
          ]}
        />
      </DetailSection>

      <DetailSection title="Ce que ça montre">
        <p>
          Reprendre un code écrit par d&apos;autres, en production, avec des clients payants, sans rien casser.
          Comprendre d&apos;abord, mesurer ensuite, corriger enfin.
        </p>
      </DetailSection>
    </ProjectDetail>
  );
}
