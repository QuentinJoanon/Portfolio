import Image from 'next/image';
import { CLIENTS } from '@/content/accueil';
import { Annonce, BadgeSupermalter, Coche, Fonds, Nav, delai as d, lienExterne } from './Haut';

const Hero = () => (
  <>
    <Annonce />
    <header className="sombre hero" id="top">
      <Fonds />
      <div className="wrap">
        <Nav />

        <div className="hero-grid">
          <div>
            <span className="pastille verre entre" style={d(0.05)}>
              <span style={{ color: '#FFD166', letterSpacing: 2 }}>★★★★★</span> 5,0 sur Malt · 8 avis ·{' '}
              <BadgeSupermalter hauteur={15} /> Supermalter
            </span>
            <h1 className="entre" style={d(0.15)}>
              Du prototype au SaaS qui tient{' '}
              <span className="rot" aria-hidden="true">
                <span className="grad-txt on">en production.</span>
                <span className="grad-txt">ses promesses.</span>
                <span className="grad-txt">dans la durée.</span>
              </span>
              <span className="sr">en production.</span>
            </h1>
            <p className="lead entre" style={d(0.28)}>
              <b>Développeur freelance Next.js, product engineer SaaS.</b> Je conçois avec l'IA, et je réponds de ce
              qui part en production. Je reprends votre prototype ou je lance votre SaaS, au forfait. Et je renforce
              les équipes produit à la journée.
            </p>
            <div className="ctas entre" style={d(0.4)}>
              <a className="btn btn-soleil" href="#contact">
                Parler de votre projet <span className="fl" aria-hidden="true">→</span>
              </a>
              <a className="btn btn-verre" href="#offres">
                Voir les offres et les prix
              </a>
            </div>
            <div className="puces entre" style={d(0.52)}>
              {['Forfaits à prix fixe', 'Prototype repris, pas jeté', "Renfort d'équipe"].map((p) => (
                <span key={p} className="pastille verre">
                  <Coche />
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="scene entre" style={d(0.2)}>
            <div className="socle" />
            <Image
              className="portrait"
              src="/quentin_joanon.webp"
              alt="Portrait de Quentin Joanon"
              width={937}
              height={995}
              priority
              sizes="(max-width: 960px) 360px, 440px"
            />
            <div className="flot f1" data-prof="18">
              <span className="ok" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 16 16">
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" />
                </svg>
              </span>
              <span>
                5 projets en production<small>SaaS, apps métiers et sites</small>
              </span>
            </div>
            <div className="flot f2" data-prof="28">
              <span className="etoiles">★★★★★</span>
              <span className="gros">5,0</span>
              <small>8 avis clients sur Malt</small>
              <span className="tag-sm">
                <BadgeSupermalter /> Supermalter
              </span>
            </div>
            <div className="flot f3" data-prof="22">
              <span>
                <span className="gros" style={{ fontSize: 26 }}>
                  1&nbsp;h
                </span>
                <small>
                  pour vous répondre,
                  <br />
                  en moyenne sur Malt
                </small>
              </span>
            </div>
            <svg className="eclair" data-prof="36" viewBox="0 0 64 80" aria-hidden="true">
              <defs>
                <linearGradient id="ge" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#FFD166" />
                  <stop offset="1" stopColor="#FF8A5B" />
                </linearGradient>
              </defs>
              <path
                d="M38 2L6 46h22l-6 32 36-48H34z"
                fill="url(#ge)"
                stroke="#fff"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="clients entre" style={d(0.65)} aria-label="Ils me font confiance">
          <span>Ils me font confiance&nbsp;:</span>
          {CLIENTS.map((c) => (
            <a key={c.nom} className="nom" href={c.url} {...lienExterne}>
              {c.nom}
            </a>
          ))}
        </div>
      </div>
    </header>
  </>
);

export default Hero;
