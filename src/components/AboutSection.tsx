import React from 'react';

const AboutSection = () => {
  return (
    <section id="about">
      <div className="my-12 pb-12 md:pb-24 md:pt-16">
        <h1 className="text-center text-4xl font-bold">
          Qui suis-je ?
          <hr className="mx-auto my-4 h-1 w-6 rounded-sm border-0 bg-neutral-300 dark:bg-neutral-600" />
        </h1>

        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed">
          <p>
            Je ne suis pas né codeur, je le suis devenu. Avant, j'ai passé 7 ans dans l'agencement et le BTP :
            dessinateur-concepteur, puis chargé d'affaires. Des plans, un atelier, des chantiers, des clients.
          </p>

          <p>
            En 2023, je me suis reconverti dans le développement web, jusqu'au titre de Concepteur développeur
            d'applications. Depuis, je construis des applications utilisées tous les jours : mes propres SaaS,
            et des missions pour des startups et des PME, dans la restauration, l'événementiel en ligne,
            les achats, le ferroviaire ou le bâtiment.
          </p>

          <p>
            Je suis freelance, basé en Saône-et-Loire, entre Lyon et Mâcon. Je travaille à distance
            et je me déplace quand le projet le demande.
          </p>

          <p className="rounded-lg bg-neutral-100 p-6 dark:bg-neutral-800">
            Le terrain m'a appris une chose : un outil que personne n'arrive à utiliser est un outil inutile.
            Le code doit servir le métier, pas l'inverse.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
