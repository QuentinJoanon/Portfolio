import Image from 'next/image';
import Link from 'next/link';
import { ETAPES, FAQ, LIENS, OFFRES, OFFRES_SUITE, PROJETS, type Offre, type Projet } from '@/content/accueil';
import { BadgeSupermalter, delai, lienExterne } from './Haut';

/* Sections de la page d'accueil, dans l'ordre d'affichage. */

export const Duel = () => (
  <section className="sec" aria-labelledby="t-duel">
    <div className="wrap">
      <div className="tete rv">
        <span className="pastille">Faisons le point</span>
        <h2 id="t-duel">
          Votre outil devrait vous faire gagner du temps. <span className="bleu-txt">Pas en perdre.</span>
        </h2>
      </div>
      <div className="duel">
        <div className="carte-avant rv">
          <h3>Aujourd'hui</h3>
          <ul>
            <li>Un prototype qui marche, mais pour une seule personne.</li>
            <li>Un fichier Excel qui circule par mail, en cinq versions.</li>
            <li>Des bugs en production, découverts par vos clients.</li>
            <li>Un développeur parti, un code que personne n'ose toucher.</li>
          </ul>
        </div>
        <div className="carte-apres rv" style={delai(0.12)}>
          <h3>Avec moi</h3>
          <ul>
            <li>Une app multi-utilisateurs, avec des données cloisonnées.</li>
            <li>Un outil où chacun saisit, et où les calculs se font seuls.</li>
            <li>Chaque palier testé avant la mise en production.</li>
            <li>Un code typé et testé, qu'un autre développeur peut reprendre.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const MOTS = ['MULTI-COMPTES', 'PAIEMENTS', 'SÉCURISÉ', 'SURVEILLÉ'];

export const BandeauMots = () => (
  <div className="mots" aria-hidden="true">
    <div className="mots-piste" id="mots" data-mots={MOTS.length}>
      {[...MOTS, ...MOTS, ...MOTS.slice(0, 2)].map((m, i) => (
        <span key={i}>{m}</span>
      ))}
    </div>
    <p className="mots-legende">Ce qui sépare un prototype d'un SaaS qu'on peut vendre.</p>
  </div>
);

/** Tirage stable à partir du slug : même rendu au serveur et au client, différent pour chaque projet. */
const tirage = (graine: string) => {
  let h = 2166136261;
  for (const c of graine) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (min: number, max: number) => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return Math.round(min + ((h >>> 0) / 4294967296) * (max - min));
  };
};

const ambiance = (p: Projet) => {
  const t = tirage(p.slug);
  // Le grand cercle part dans un coin tiré au sort, le petit dans le coin opposé : la capture ne les cache pas.
  const droite = t(0, 1) === 1;
  const bas = t(0, 1) === 1;
  const taille = t(42, 64);
  return {
    '--a': p.teinte[0],
    '--b': p.teinte[1],
    '--c': p.teinte[2],
    '--ax': `${droite ? t(55, 90) : t(10, 45)}%`,
    '--ay': `${bas ? t(60, 90) : t(10, 40)}%`,
    '--bx': `${droite ? t(10, 40) : t(60, 95)}%`,
    '--by': `${bas ? t(10, 40) : t(60, 95)}%`,
    '--rt': `${taille}%`,
    '--rx': `${droite ? 100 - taille + t(5, 25) : t(-25, -5)}%`,
    '--ry': `${bas ? t(45, 70) : t(-30, -8)}%`,
    '--st': `${t(9, 16)}%`,
    '--sx': `${droite ? t(8, 28) : t(65, 84)}%`,
    '--sy': `${bas ? t(8, 22) : t(70, 84)}%`,
  } as React.CSSProperties;
};

const CasProjet = ({ projet: p, index }: { projet: Projet; index: number }) => {
  const sombre = index % 2 === 0;
  return (
    <article className={`cas ${sombre ? 'sombre' : 'inv'} rv`} style={{ '--i': index } as React.CSSProperties}>
      <div className="cas-media">
        <div
          className="ambiance"
          data-px=""
          aria-hidden="true"
          style={ambiance(p)}
        >
          <i />
        </div>
        <div className="navig">
          <div className="navig-barre">
            <i />
            <i />
            <i />
            <span>{p.domaine}</span>
          </div>
          <Image
            src={p.capture.src}
            alt={p.capture.alt}
            width={p.capture.width}
            height={p.capture.height}
            sizes="(max-width: 900px) 90vw, 520px"
          />
        </div>
      </div>
      <div className="cas-txt">
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t} className="pastille">
              {t}
            </span>
          ))}
        </div>
        <h3>{p.nom}</h3>
        <p className="accroche">{p.accroche}</p>
        <ul>
          {p.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <div className="resultat">
          <b className={sombre ? 'grad-txt' : 'bleu-txt'}>{p.resultat.valeur}</b>
          <span>{p.resultat.texte}</span>
        </div>
        <p className="stack">{p.stack}</p>
        <div className="liens">
          <Link className={`btn ${sombre ? 'btn-soleil' : 'btn-bleu'}`} href={`/projets/${p.slug}`}>
            Lire l'étude de cas <span className="fl" aria-hidden="true">→</span>
          </Link>
          <a className={`btn ${sombre ? 'btn-verre' : 'btn-contour'}`} href={p.url} {...lienExterne}>
            Voir le site
          </a>
        </div>
      </div>
    </article>
  );
};

export const Projets = () => (
  <section id="projets" className="sec" style={{ paddingTop: 56 }}>
    <div className="wrap">
      <div className="tete rv">
        <span className="pastille">Projets</span>
        <h2>
          Des outils <span className="bleu-txt">utilisés tous les jours.</span>
        </h2>
        <p>Des missions clients et mes propres produits. Tous en ligne.</p>
      </div>
      {/* La pile délimite l'empilement : la dernière carte se décolle avant la carte compacte. */}
      <div className="pile">
        {PROJETS.map((p, i) => (
          <CasProjet key={p.slug} projet={p} index={i} />
        ))}
      </div>
      <article className="mini-cas rv">
        <div className="mini-capture" aria-hidden="true">
          <div className="navig-barre">
            <i />
            <i />
            <i />
            <span>travium.fr</span>
          </div>
          <Image src="/travium.webp" alt="" width={1200} height={800} sizes="(max-width: 700px) 100vw, 320px" />
        </div>
        <div className="mini-texte">
          <div className="pastilles">
            <span className="pastille">Site vitrine</span>
            <span className="pastille">Lancé en novembre 2026</span>
          </div>
          <h3>TRAVIUM</h3>
          <p>
            Une plateforme où chacun peut recommander un projet de travaux. Site statique rapide, formulaires et emails
            automatiques, photos de chantier prises directement dans la page.
          </p>
          <div className="mini-liens">
            <Link href="/projets/travium">
              Lire l&apos;étude de cas <span aria-hidden="true">→</span>
            </Link>
            <a href="https://travium.fr/" {...lienExterne}>
              Voir le site <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
);

const ICONES: Record<Offre['icone'], { variante: string; trace: React.ReactNode }> = {
  loupe: {
    variante: '',
    trace: (
      <>
        <circle cx="10.5" cy="10.5" r="6" />
        <path d="M15 15l5 5" />
      </>
    ),
  },
  paliers: { variante: ' soleil', trace: <path d="M4 19h5v-5h5V9h5V4" /> },
  fusee: {
    variante: '',
    trace: (
      <>
        <path d="M14 4c3.5 0 6 2.5 6 6-1.5 3-4.5 6-8 8l-6-6c2-3.5 5-6.5 8-8z" />
        <circle cx="14.5" cy="9.5" r="1.6" />
        <path d="M7 14l-3 1 1.5-4M10 17l-1 3 4-1.5" />
      </>
    ),
  },
  bouclier: {
    variante: ' lagon',
    trace: (
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
        <path d="M8.8 12l2.3 2.3 4.2-4.6" />
      </>
    ),
  },
  equipe: {
    variante: ' lagon',
    trace: (
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
        <circle cx="17" cy="9" r="2.6" />
        <path d="M16 14.2c2.4.1 4 1.7 4.5 4.8" />
      </>
    ),
  },
};

const CarteOffre = ({ offre: o, rang }: { offre: Offre; rang: number }) => {
  const ico = ICONES[o.icone];
  return (
    <div className={`offre${o.vedette ? ' vedette' : ''} rv`} style={delai(rang * 0.1)}>
      <span className={`ico3d${ico.variante}`} aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          width="30"
          height="30"
          fill="none"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {ico.trace}
        </svg>
      </span>
      <span className={`pastille${o.vedette ? ' verre' : ''}`}>{o.pastille}</span>
      <h3>{o.titre}</h3>
      <p className="pour">{o.pour}</p>
      {o.aPartir && <div className="prix-a">À partir de</div>}
      <div className={`prix${o.aPartir ? ' apres-a' : ''}`}>{o.prix}</div>
      <div className="prix-s">{o.prixDetail}</div>
      <ul>
        {o.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
      <a className={`btn ${o.vedette ? 'btn-soleil' : 'btn-contour'}`} href="#contact">
        {o.cta}
        {o.vedette && (
          <>
            {' '}
            <span className="fl" aria-hidden="true">
              →
            </span>
          </>
        )}
      </a>
    </div>
  );
};

export const Offres = () => (
  <section id="offres" className="sec lavande">
    <div className="wrap">
      <div className="tete rv">
        <span className="pastille">Offres</span>
        <h2>
          Des forfaits pour les projets. <span className="bleu-txt">Du renfort pour les équipes.</span>
        </h2>
        <p>Un prix fixe, annoncé avant de commencer. Hors taxes, même tarif en direct ou via Malt.</p>
      </div>
      <div className="offres">
        {OFFRES.map((o, i) => (
          <CarteOffre key={o.titre} offre={o} rang={i} />
        ))}
      </div>
      <div className="offres deux">
        {OFFRES_SUITE.map((o, i) => (
          <CarteOffre key={o.titre} offre={o} rang={i} />
        ))}
      </div>
      <p className="note-offres rv">
        <Link href="/tarifs">Tarifs détaillés et exemples de prix&nbsp;→</Link>
        <br />
        Un projet sort de ces cadres&nbsp;? Écrivez-moi, on en parle.
      </p>
    </div>
  </section>
);

export const Methode = () => (
  <section id="methode" className="sec">
    <div className="wrap">
      <div className="tete rv">
        <span className="pastille">Méthode</span>
        <h2>
          Comment se passe <span className="bleu-txt">une mission.</span>
        </h2>
        <p>Je conçois avec l'IA. Elle produit vite, je relis, je teste, et je réponds de ce qui part en production.</p>
      </div>
      <ol className="etapes">
        {ETAPES.map((e, i) => (
          <li key={e.titre} className="rv" style={delai(i * 0.08)}>
            <span className="num">{i + 1}</span>
            <div>
              <h3>{e.titre}</h3>
              <p>{e.texte}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const BlocMalt = () => (
  <div className="malt sombre rv">
    <span className="blob b2" aria-hidden="true" style={{ width: 380, height: 380 }} />
    <div>
      <span className="pastille verre">Via Malt</span>
      <h2>
        Vous préférez un cadre&nbsp;? <span className="grad-txt">Passons par Malt.</span>
      </h2>
      <ul>
        <li>Devis et contrat dans la plateforme</li>
        <li>Paiement sur compte séquestre, versé après validation</li>
        <li>Factures émises par Malt, mission assurée</li>
        <li>Même tarif qu'en direct</li>
      </ul>
      <div className="ctas">
        <a className="btn btn-soleil" href={LIENS.malt} {...lienExterne}>
          Me contacter via Malt <span className="fl" aria-hidden="true">→</span>
        </a>
      </div>
    </div>
    <div className="stats">
      <div className="stat">
        <b>5,0</b>
        <span>sur 8 évaluations</span>
      </div>
      <div className="stat">
        <b>1&nbsp;h</b>
        <span>délai de réponse moyen</span>
      </div>
      <div className="stat">
        <b>10</b>
        <span>projets réalisés sur Malt</span>
      </div>
      <div className="stat">
        <b style={{ fontSize: 30, lineHeight: '44px' }}>
          <BadgeSupermalter hauteur={28} /> Supermalter
        </b>
        <span>badge Malt</span>
      </div>
    </div>
  </div>
);

export const Parcours = () => (
  <section id="parcours" className="sec">
    <div className="wrap parcours">
      <div className="parcours-media rv">
        <div className="ph ph-parcours" aria-hidden="true">
          <div className="ph-fond" data-px="" />
          <div className="ph-etape">
            <span className="ico3d soleil">
              <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 20V4h4v12h12v4z" />
                <path d="M8 8h2M8 12h2M12 16v-2M16 16v-2" />
              </svg>
            </span>
            <b>Atelier et chantiers</b>
            <small>2014 · plans, fabrication, pose</small>
          </div>
          <span className="ph-fleche" />
          <div className="ph-etape">
            <span className="ico3d">
              <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />
              </svg>
            </span>
            <b>Applications en production</b>
            <small>2026 · SaaS et outils métiers</small>
          </div>
        </div>
        <div className="flot fb" data-prof="20">
          <span className="gros">7 ans</span>
          <small>atelier, plans et clients</small>
        </div>
        <div className="flot fa" data-prof="30">
          <span className="gros">3 ans</span>
          <small>de code en production</small>
        </div>
      </div>
      <div className="parcours-txt rv" style={delai(0.1)}>
        <span className="pastille">Parcours</span>
        <h2>
          Je ne suis pas né développeur. <span className="bleu-txt">Je suis devenu concepteur d'applications.</span>
        </h2>
        <p>
          Pendant 7 ans, j'ai été dessinateur-concepteur en agencement et menuiserie, puis chargé d'affaires. J'ai
          coordonné l'atelier, la pose et les clients.
        </p>
        <p>
          En 2023, je me suis reconverti dans le développement. En 2025, j'ai obtenu le titre de Concepteur développeur
          d'applications. Aujourd'hui, je conçois des SaaS et des outils métiers, pour mes produits et pour des clients.
        </p>
        <p>
          <b>Ce que j'en garde&nbsp;:</b> comprendre le métier du client avant de dessiner l'outil.
        </p>
        <p>
          <b>Ma façon de travailler aujourd'hui&nbsp;:</b> je conçois avec l'IA, et je reste responsable de ce qui part
          en production&nbsp;: architecture, sécurité, tests.
        </p>
        <div className="frise">
          {[
            ['2014', 'Agencement'],
            ['2019', "Chargé d'affaires"],
            ['2023', 'Reconversion'],
            ['2025', 'Titre pro bac+3/4'],
            ['2026', 'SaaS en prod'],
          ].map(([annee, etape]) => (
            <span key={annee}>
              <b>{annee}</b>
              {etape}
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const Faq = () => (
  <section id="faq" className="sec lavande" style={{ paddingBottom: 160 }}>
    <div className="wrap">
      <div className="tete rv">
        <span className="pastille">FAQ</span>
        <h2>
          Vos questions, <span className="bleu-txt">mes réponses.</span>
        </h2>
      </div>
      <div className="faq rv">
        {FAQ.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.r}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
