import Image from 'next/image';
import Link from 'next/link';
import Contact from './site/Contact';
import { SITE } from '@/lib/metadonnees';
import { Annonce, Coche, Fonds, Nav, delai as d, lienExterne } from './site/Haut';

/* Gabarit des études de cas (/projets/...), au style de la page d'accueil. */

type ProjectDetailProps = {
  /** Segment d'URL de la page, pour le fil d'Ariane des données structurées. */
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  website: string;
  websiteLabel?: string;
  badge?: string;
  period?: string;
  stack: string[];
  children: React.ReactNode;
};

/** Dimensions réelles des captures, pour réserver la bonne place avant chargement. */
const DIMENSIONS: Record<string, [number, number]> = {
  '/lamisenplace.webp': [1200, 800],
  '/welya.webp': [1200, 800],
  '/objectively.webp': [1899, 905],
  '/mecateamcluster.webp': [1144, 894],
  '/kronozen.webp': [1900, 908],
  '/travium.webp': [1200, 800],
};

export const DetailSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="bloc rv">
    <h2>{title}</h2>
    {children}
  </section>
);

export const DetailList = ({ items }: { items: string[] }) => (
  <ul className="liste">
    {items.map((item) => (
      <li key={item}>
        <Coche couleur="#2442C8" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const ProjectDetail = ({
  slug,
  name,
  subtitle,
  image,
  website,
  websiteLabel = 'Voir le site',
  badge,
  period,
  stack,
  children,
}: ProjectDetailProps) => {
  const [largeur, hauteur] = DIMENSIONS[image] ?? [1200, 800];
  // Le titre se règle sur son mot le plus long, pour ne jamais passer sous la capture.
  const motLePlusLong = Math.max(...name.split(/\s+/).map((m) => m.length));
  const domaine = new URL(website).hostname.replace(/^www\./, '');
  const filAriane = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name, item: `${SITE}/projets/${slug}` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(filAriane) }} />
      <Annonce />
      <header className="sombre hero projet-hero">
        <Fonds />
        <div className="wrap">
          <Nav />
          <div className="projet-grid">
            <div className="projet-texte">
              <Link className="retour entre" href="/#projets" style={d(0.02)}>
                <span aria-hidden="true">←</span> Tous les projets
              </Link>
              {(badge || period) && (
                <div className="pastilles entre" style={d(0.08)}>
                  {badge && <span className="pastille verre">{badge}</span>}
                  {period && <span className="pastille verre">{period}</span>}
                </div>
              )}
              <h1 className="entre" style={{ ...d(0.15), '--mot': motLePlusLong } as React.CSSProperties}>
                {name}
              </h1>
              <p className="lead entre" style={d(0.25)}>
                {subtitle}
              </p>
              <div className="ctas entre" style={d(0.35)}>
                <a className="btn btn-soleil" href={website} {...lienExterne}>
                  {websiteLabel} <span className="fl" aria-hidden="true">↗</span>
                </a>
                <Link className="btn btn-verre" href="/#contact">
                  Parler de votre projet
                </Link>
              </div>
            </div>
            <div className="projet-capture entre" style={d(0.3)}>
              <div className="navig-barre" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{domaine}</span>
              </div>
              <Image
                src={image}
                alt={`Capture d'écran de ${name}`}
                width={largeur}
                height={hauteur}
                priority
                sizes="(max-width: 960px) 100vw, 620px"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="feuille">
        <article className="wrap article">
          {children}

          <section className="bloc rv">
            <h2>Stack</h2>
            <ul className="stack-pastilles">
              {stack.map((tech) => (
                <li key={tech} className="pastille">
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <footer className="projet-fin rv">
            <a className="btn btn-bleu" href={website} {...lienExterne}>
              {websiteLabel} <span className="fl" aria-hidden="true">↗</span>
            </a>
            <Link className="retour-bas" href="/#projets">
              <span aria-hidden="true">←</span> Retour aux projets
            </Link>
          </footer>
        </article>
      </main>
      <Contact />
    </>
  );
};

export default ProjectDetail;
