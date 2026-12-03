import Link from 'next/link';
import { LIENS } from '@/content/accueil';

/* Bandeau d'annonce, navigation et fonds décoratifs, partagés par toutes les pages. */

export const BadgeSupermalter = ({ hauteur = 14 }: { hauteur?: number }) => (
  // eslint-disable-next-line @next/next/no-img-element -- petit SVG décoratif, pas d'optimisation utile
  <img className="sm" src="/malt/supermalter.svg" alt="" width={Math.round((hauteur * 12) / 18)} height={hauteur} />
);

export const Fonds = ({ grain = true }: { grain?: boolean }) => (
  <>
    <span className="blob b1" aria-hidden="true" />
    <span className="blob b2" aria-hidden="true" />
    <span className="blob b3" aria-hidden="true" />
    {grain && <span className="grain" aria-hidden="true" />}
  </>
);

export const Annonce = () => (
  <div className="annonce" role="note">
    <div className="wrap">
      <span>
        <i className="pt" aria-hidden="true" />
        <b>Disponible</b> pour une nouvelle mission
      </span>
      <span className="masq">
        <BadgeSupermalter /> Supermalter · 5,0 sur 8 avis
      </span>
      <span className="masq">Réponse en 1&nbsp;h en moyenne</span>
      <Link href="/#contact">Parler de votre projet&nbsp;→</Link>
    </div>
  </div>
);

const LIENS_NAV = [
  { href: '/#projets', label: 'Projets' },
  { href: '/#offres', label: 'Offres' },
  { href: '/tarifs', label: 'Tarifs' },
  { href: '/#methode', label: 'Méthode' },
  { href: '/#avis', label: 'Avis' },
  { href: '/#faq', label: 'FAQ' },
];

export const Nav = () => (
  <nav className="nav" aria-label="Navigation principale">
    <div className="nav-in">
      <Link className="logo" href="/">
        <i>QJ</i>
        <span>Quentin Joanon</span>
      </Link>
      <ul>
        {LIENS_NAV.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
      <Link className="btn btn-soleil" href="/#contact">
        Me contacter
      </Link>
    </div>
  </nav>
);

export const Coche = ({ couleur = '#FFD166' }: { couleur?: string }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8.5l3 3 7-7" fill="none" stroke={couleur} strokeWidth="2" />
  </svg>
);

export const lienExterne = { target: '_blank', rel: 'noopener' } as const;

/** Délai d'apparition d'un élément animé (variable CSS --d). */
export const delai = (secondes: number) => ({ '--d': `${secondes}s` }) as React.CSSProperties;

export { LIENS };
