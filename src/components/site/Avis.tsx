import { AVIS, AVIS_UNE } from '@/content/accueil';
import { BlocMalt } from './Sections';
import MurAvis from './MurAvis';

const Avis = () => (
    <section id="avis" className="sec lavande">
      <div className="wrap">
        <div className="tete rv">
          <span className="pastille">Avis clients</span>
          <h2>
            5,0 sur Malt, <span className="bleu-txt">sur 8 avis.</span>
          </h2>
          <p>Citations exactes, telles que laissées sur Malt.</p>
        </div>

        <figure className="avis-une sombre rv">
          <span className="blob b1" aria-hidden="true" style={{ width: 360, height: 360, top: -120, right: -80 }} />
          <blockquote>
            <span className="guill grad-txt" aria-hidden="true">
              “
            </span>
            {AVIS_UNE.texte}
          </blockquote>
          <figcaption>
            <span style={{ color: '#FFD166', letterSpacing: 2 }}>★★★★★</span>
            <b>{AVIS_UNE.nom}</b>
            {AVIS_UNE.role}
          </figcaption>
        </figure>

        <MurAvis avis={AVIS} />

        <BlocMalt />
      </div>
    </section>
);

export default Avis;
