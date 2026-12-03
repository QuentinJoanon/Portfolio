import type { Metadata } from 'next';

export const SITE = 'https://www.quentinjoanon.dev';

/**
 * Métadonnées communes d'une page : titre, description, URL canonique et carte de partage.
 * L'image de partage vient du fichier opengraph-image.jpg placé dans le dossier de la route.
 */
export const metaPage = ({ titre, description, chemin }: { titre: string; description: string; chemin: string }): Metadata => ({
  title: titre,
  description,
  alternates: { canonical: chemin },
  openGraph: {
    title: titre,
    description,
    url: chemin,
    siteName: 'Quentin Joanon',
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: titre, description },
});
