import React from 'react';
import type { Metadata } from 'next';
import { metaPage } from '@/lib/metadonnees';
import ProjectDetail, { DetailList, DetailSection } from '@/components/ProjectDetail';

export const metadata: Metadata = metaPage({
  titre: 'La Mise en Place - Reprise d\'un prototype en SaaS | Quentin Joanon',
  description:
    "Reprise du prototype d'un chef de cuisine en SaaS multi-utilisateurs : brigade, hors ligne, Stripe, scan des bons de livraison. Next.js, Supabase.",
  chemin: '/projets/la-mise-en-place',
});

export default function LaMiseEnPlacePage() {
  return (
    <ProjectDetail
      slug="la-mise-en-place"
      name="La Mise en Place"
      subtitle="Application de gestion pour chefs de cuisine et leurs brigades"
      badge="Mission livrée"
      period="2026"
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
          À partir du cahier des charges, j&apos;ai ensuite maquetté l&apos;application complète&nbsp;: chaque
          parcours, écran par écran, la vitrine et le design system. Le chef a validé les maquettes avant que le
          développement commence. Elles sont restées la référence commune pendant tout le projet.
        </p>
        <p>
          Une vitrine a d&apos;abord été mise en ligne. L&apos;application a ensuite été construite et livrée
          palier par palier, chacun validé avec le chef avant de passer au suivant.
        </p>
      </DetailSection>

      <DetailSection title="Ce que j'ai construit">
        <DetailList
          items={[
            "Maquettes de l'application complète et design system, validés avant le développement",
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
