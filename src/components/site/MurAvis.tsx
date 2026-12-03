'use client';

import { useState } from 'react';
import type { Avis } from '@/content/accueil';

/*
  Mur d'avis : deux rangées qui défilent en sens inverse. Chaque rangée est
  répétée 4 fois (les copies sont masquées aux lecteurs d'écran) pour une boucle
  sans trou. Sans animation (mouvement réduit), le CSS affiche une grille simple.
  La classe `rv` reste sur un conteneur fixe : React ne doit pas effacer la
  classe `in` posée par les animations quand on met en pause.
*/

const Carte = ({ avis, copie }: { avis: Avis; copie?: boolean }) => (
  <figure className={copie ? 'copie' : undefined} aria-hidden={copie || undefined}>
    <span className="etoiles">{avis.etoiles}</span>
    <blockquote>{avis.texte}</blockquote>
    <figcaption className="qui">
      <span className="av">{avis.nom[0]}</span>
      <span>
        <b>{avis.nom}</b>
        {avis.role}
      </span>
    </figcaption>
  </figure>
);

const Rangee = ({ avis, classe }: { avis: Avis[]; classe: string }) => (
  <div className={`rangee ${classe}`}>
    {[0, 1, 2, 3].flatMap((k) => avis.map((a) => <Carte key={`${k}-${a.nom}`} avis={a} copie={k > 0} />))}
  </div>
);

const MurAvis = ({ avis }: { avis: [Avis[], Avis[]] }) => {
  const [pause, setPause] = useState(false);
  return (
    <div className="rv">
      <div className={pause ? 'mur pause' : 'mur'} id="mur">
        <Rangee avis={avis[0]} classe="r1" />
        <Rangee avis={avis[1]} classe="r2" />
      </div>
      <button
        type="button"
        className="pause-mur"
        aria-pressed={pause}
        aria-controls="mur"
        onClick={() => setPause((p) => !p)}
      >
        {pause ? '▶ Relancer le défilement' : '❚❚ Mettre en pause'}
      </button>
    </div>
  );
};

export default MurAvis;
