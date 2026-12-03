import React from 'react';
import { Metadata } from 'next';
import ProjectDetail, { DetailList, DetailSection } from '@/components/ProjectDetail';

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.quentinjoanon.dev/projets/la-mise-en-place' },
  title: 'La Mise en Place - Reprise d\'un prototype en SaaS | Quentin Joanon',
  description:
    'Reprise du prototype d\'un chef de cuisine et passage à un SaaS multi-utilisateurs : brigade, mode hors ligne, Stripe, scan des bons de livraison. Next.js, Supabase.',
};

export default function LaMiseEnPlacePage() {
  return (
    <ProjectDetail
      name="La Mise en Place"
      subtitle="Application de gestion pour chefs de cuisine et leurs brigades"
      badge="Mission en cours"
      period="Depuis juillet 2026"
      image="/lamisenplace.webp"
      website="https://www.lamisenplace.app/"
      stack={['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL (RLS)', 'Stripe', 'PWA', 'Tailwind CSS', 'Vercel', 'Resend', 'Vitest']}
    >
      <DetailSection title="Le point de départ">
        <p>
          Un chef de cuisine, sans formation technique, avait construit lui-même un prototype React.
          Il s&apos;en servait déjà en service réel pour suivre ses arrivages, ses prix et ses recettes.
          Mais l&apos;outil ne fonctionnait que pour un seul utilisateur, sur un seul appareil.
        </p>
        <p>
          L&apos;objectif : en faire une vraie application, utilisable par toute une brigade, et la vendre
          à d&apos;autres chefs. Le principe ne change pas : le chef est debout en cuisine, il veut une
          réponse en moins de 30 secondes, pas un ERP.
        </p>
      </DetailSection>

      <DetailSection title="Comment je m'y suis pris">
        <p>
          J&apos;ai commencé par un audit du prototype, puis un chiffrage découpé en paliers, avec un devis
          par palier. Le client sait à chaque étape ce qu&apos;il paie et ce qu&apos;il obtient.
        </p>
        <p>
          La vitrine est passée en production début août 2026. L&apos;application complète a ouvert au public
          une semaine plus tard. Depuis, les paliers suivants s&apos;enchaînent.
        </p>
      </DetailSection>

      <DetailSection title="Ce que j'ai construit">
        <DetailList
          items={[
            'Comptes, établissements et brigade, avec des données cloisonnées par établissement (Row Level Security)',
            'Fiche technique et food cost calculés en direct, au prix du jour',
            'Mercuriale alimentée par une simple photo du bon de livraison (lecture automatique)',
            'Mise en place partagée par la brigade, utilisable sans réseau (PWA)',
            'Abonnements Stripe, environnements de staging et de production séparés',
          ]}
        />
      </DetailSection>
    </ProjectDetail>
  );
}
