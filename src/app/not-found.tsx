import type { Metadata } from 'next';
import Link from 'next/link';
import { Annonce, Fonds, Nav, delai as d } from '@/components/site/Haut';

export const metadata: Metadata = {
  // Next ajoute déjà noindex sur la page 404.
  title: 'Page introuvable | Quentin Joanon',
};

/* Page 404, au style du site : on renvoie vers ce qui intéresse le visiteur. */
export default function PageIntrouvable() {
  return (
    <>
      <Annonce />
      <header className="sombre hero projet-hero introuvable">
        <Fonds />
        <div className="wrap">
          <Nav />
          <div className="tarifs-tete">
            <span className="pastille verre entre" style={d(0.05)}>
              Erreur 404
            </span>
            <h1 className="entre" style={d(0.12)}>
              Cette page <span className="grad-txt">n&apos;existe pas.</span>
            </h1>
            <p className="lead entre" style={d(0.22)}>
              Le lien est peut-être ancien, ou l&apos;adresse a été mal tapée. Voici par où reprendre.
            </p>
            <div className="ctas entre" style={d(0.32)}>
              <Link className="btn btn-soleil" href="/">
                Retour à l&apos;accueil <span className="fl" aria-hidden="true">→</span>
              </Link>
              <Link className="btn btn-verre" href="/#projets">
                Voir les projets
              </Link>
              <Link className="btn btn-verre" href="/tarifs">
                Voir les tarifs
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
