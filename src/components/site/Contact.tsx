import { LIENS } from '@/content/accueil';
import { delai, lienExterne } from './Haut';

/* Section contact et pied de page, en bas de toutes les pages. */

const Contact = () => (
  <section id="contact" className="sombre contact">
    <span className="blob b1" aria-hidden="true" />
    <span className="blob b2" aria-hidden="true" />
    <span className="grain" aria-hidden="true" />
    <div className="wrap">
      <span className="pastille verre rv">Contact</span>
      <h2 className="rv">
        Parlons de votre <span className="grad-txt">projet.</span>
      </h2>
      <p className="intro rv">
        Une app à créer, à reprendre, ou une équipe à renforcer&nbsp;? Décrivez votre besoin en quelques lignes, je
        réponds vite.
      </p>
      <div className="mail-carte rv">
        <a className="mail" href={LIENS.mailto}>
          {LIENS.email}
        </a>
        <div className="ctas">
          <a className="btn btn-soleil" href={LIENS.mailto}>
            Écrire un email <span className="fl" aria-hidden="true">→</span>
          </a>
          <a className="btn btn-verre" href={LIENS.malt} {...lienExterne}>
            Me contacter via Malt
          </a>
        </div>
      </div>
      <div className="contact-bas">
        <div className="rv">
          <span className="ico3d petit soleil" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
              <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
            </svg>
          </span>
          <b>Premier échange offert</b>
          On parle de votre besoin, sans engagement. Vous repartez avec un prix fixe, ou la proposition d&apos;un audit.
        </div>
        <div className="rv" style={delai(0.08)}>
          <span className="ico3d petit" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
          </span>
          <b>Entre Lyon et Mâcon</b>
          Télétravail, et jusqu&apos;à 2 jours par semaine sur site, axe Paris–Lyon.
        </div>
        <div className="rv" style={delai(0.16)}>
          <span className="ico3d petit lagon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
              <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
            </svg>
          </span>
          <b>Me retrouver</b>
          <div className="reseaux">
            <a href={LIENS.linkedin} {...lienExterne}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
              </svg>
              LinkedIn
            </a>
            <a href={LIENS.github} {...lienExterne}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2.04c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3z" />
              </svg>
              GitHub
            </a>
            <a href={LIENS.malt} {...lienExterne}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="7" width="18" height="13" rx="2.5" />
                <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18" />
              </svg>
              Malt
            </a>
          </div>
        </div>
      </div>
      <footer className="pied">
        <p>© 2026 Quentin Joanon · Développeur freelance Next.js · Product engineer SaaS · {LIENS.email}</p>
      </footer>
    </div>
  </section>
);

export default Contact;
