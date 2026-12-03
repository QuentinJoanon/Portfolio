import type { Metadata } from 'next';
import Link from 'next/link';
import Contact from '@/components/site/Contact';
import { Annonce, Coche, Fonds, Nav, delai as d } from '@/components/site/Haut';
import { EXEMPLES, FAQ_TARIFS, GRILLE, NIVEAUX_GARDE, VARIABLES } from '@/content/tarifs';
import { SITE, metaPage } from '@/lib/metadonnees';

const TITRE = 'Tarifs : combien coûte un SaaS sur mesure ? | Quentin Joanon';
const DESCRIPTION =
  'Prix affichés HT : audit 900 €, passage en production dès 3 900 €, SaaS de lancement dès 9 900 €, garde de prod dès 390 €/mois, renfort 450 €/jour.';

export const metadata: Metadata = metaPage({ titre: TITRE, description: DESCRIPTION, chemin: '/tarifs' });

/* Données structurées : les offres avec leur prix, et la FAQ, lisibles par les moteurs et les assistants. */
const DONNEES = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Conception et reprise de SaaS et d’applications métiers',
    serviceType: 'Développement d’applications web sur mesure',
    areaServed: 'FR',
    url: `${SITE}/tarifs`,
    provider: { '@type': 'Person', name: 'Quentin Joanon', url: `${SITE}/` },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Offres et tarifs',
      itemListElement: GRILLE.map((l) => ({
        '@type': 'Offer',
        name: l.offre,
        description: l.inclus,
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'EUR',
          valueAddedTaxIncluded: false,
          ...(l.aPartir ? { minPrice: l.montant } : { price: l.montant }),
          ...(l.unite ? { unitText: l.unite === 'mois' ? 'MONTH' : 'DAY' } : {}),
        },
      })),
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_TARIFS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.r },
    })),
  },
];

export default function Tarifs() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DONNEES) }} />
      <Annonce />
      <header className="sombre hero projet-hero tarifs-hero">
        <Fonds />
        <div className="wrap">
          <Nav />
          <div className="tarifs-tete">
            <span className="pastille verre entre" style={d(0.05)}>
              Tarifs · prix hors taxes
            </span>
            <h1 className="entre" style={d(0.12)}>
              Combien coûte <span className="grad-txt">votre app&nbsp;?</span>
            </h1>
            <p className="lead entre" style={d(0.22)}>
              Un audit de reprise coûte 900&nbsp;€. Un passage en production démarre à 3&nbsp;900&nbsp;€, un SaaS de
              lancement à 9&nbsp;900&nbsp;€, la garde de prod à 390&nbsp;€ par mois. Pour renforcer une équipe&nbsp;:
              450&nbsp;€ par jour. Tout est au forfait, avec un prix fixe annoncé avant de commencer.
            </p>
            <div className="ctas entre" style={d(0.32)}>
              <Link className="btn btn-soleil" href="/#contact">
                Chiffrer mon projet <span className="fl" aria-hidden="true">→</span>
              </Link>
              <a className="btn btn-verre" href="#exemples">
                Voir des exemples
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="feuille">
        <article className="wrap article large">
          <section className="bloc rv" aria-labelledby="t-grille">
            <h2 id="t-grille">La grille</h2>
            <div className="grille" role="table" aria-label="Offres et prix">
              <div className="grille-ligne grille-entete" role="row">
                <span role="columnheader">Offre</span>
                <span role="columnheader">Prix HT</span>
                <span role="columnheader">Pour qui</span>
                <span role="columnheader">Ce qui est compris</span>
              </div>
              {GRILLE.map((l) => (
                <div key={l.offre} className="grille-ligne" role="row">
                  <b role="cell">{l.offre}</b>
                  <span role="cell" className="grille-prix">
                    {l.aPartir && <small>à partir de </small>}
                    {l.prix}
                    {l.unite && <small> / {l.unite}</small>}
                  </span>
                  <span role="cell">{l.pour}</span>
                  <span role="cell">{l.inclus}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bloc" id="exemples" aria-labelledby="t-exemples">
            <h2 id="t-exemples" className="rv">
              Exemples de prix
            </h2>
            <p className="rv">
              Des cas types, pour vous donner un ordre de grandeur. Le prix exact est fixé après notre échange, ou
              après l&apos;audit pour une app qui existe déjà.
            </p>
            <div className="exemples">
              {EXEMPLES.map((e, i) => (
                <div key={e.titre} className="exemple rv" style={d(i * 0.08)}>
                  <span className="pastille">{e.offre}</span>
                  <h3>{e.titre}</h3>
                  <p>{e.situation}</p>
                  <ul className="liste-courte">
                    {e.travail.map((t) => (
                      <li key={t}>
                        <Coche couleur="#2442C8" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="exemple-bas">
                    <span className="exemple-prix">{e.prix}</span>
                    <span>HT · {e.delai}, à titre indicatif</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bloc rv" aria-labelledby="t-garde">
            <h2 id="t-garde">Garde de prod&nbsp;: deux niveaux</h2>
            <div className="niveaux">
              {NIVEAUX_GARDE.map((n) => (
                <div key={n.nom} className="niveau">
                  <h3>{n.nom}</h3>
                  <span className="exemple-prix">
                    {n.prix}
                    <small> HT / mois</small>
                  </span>
                  <ul className="liste-courte">
                    {n.points.map((p) => (
                      <li key={p}>
                        <Coche couleur="#2442C8" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="bloc rv" aria-labelledby="t-varie">
            <h2 id="t-varie">Ce qui fait varier le prix</h2>
            <ul className="liste">
              {VARIABLES.map((v) => (
                <li key={v}>
                  <Coche couleur="#2442C8" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bloc rv" aria-labelledby="t-fixe">
            <h2 id="t-fixe">Pourquoi un prix fixe</h2>
            <p>
              Je conçois avec l&apos;IA. Elle me fait gagner beaucoup de temps sur l&apos;écriture du code, et je garde
              le mien pour ce qui compte&nbsp;: comprendre votre métier, relire, tester, et répondre de ce qui part en
              production.
            </p>
            <p>
              Au forfait, vous connaissez le prix avant de commencer, et un dépassement est à ma charge, pas à la
              vôtre. Les gros projets sont découpés en paliers&nbsp;: chacun a son prix, validé avant de démarrer.
              Mêmes tarifs en direct ou via Malt.
            </p>
          </section>

          <section className="bloc rv" aria-labelledby="t-faq">
            <h2 id="t-faq">Questions sur les prix</h2>
            <div className="faq">
              {FAQ_TARIFS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.r}</p>
                </details>
              ))}
            </div>
          </section>
        </article>
      </main>
      <Contact />
    </>
  );
}
