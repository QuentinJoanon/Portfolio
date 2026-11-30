import React from 'react';

type Testimonial = {
  quote: string;
  author: string;
  context: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      'Confier un projet de développement à Quentin, c\'est l\'assurance de faire appel à un professionnel confirmé et attentif. À tous les niveaux : gestion du projet, compréhension de la demande, flexibilité liée aux demandes clients, efficacité, réactivité, sans oublier bien sûr et avant tout son talent de développeur. Je ne peux que recommander Quentin :)',
    author: 'Didier Carlet',
    context: 'Directeur artistique, Didier Carlet Studio',
  },
  {
    quote: 'Super travail. Merci Quentin. Réactif, sérieux et à l\'écoute.',
    author: 'Atelier Tocze Tocze',
    context: 'Recommandation Malt',
  },
  {
    quote:
      'Il est toujours très difficile de se plonger dans le code d\'une autre personne. Quentin m\'a permis de revoir mon code, de trouver des bugs et d\'élargir ma vision.',
    author: 'Stéphane S.',
    context: 'Nuward, avis Malt 5/5',
  },
  {
    quote:
      'Quentin a fait preuve d\'un grand professionnalisme, se montrant très attentif aux demandes et requêtes du client. Il s\'est pleinement impliqué dans le développement et l\'élaboration du site internet, démontrant des qualités à la hauteur du projet : rigueur, ponctualité, créativité et sens des propositions. Son engagement et son intégrité font de Quentin une valeur sûre.',
    author: 'Didier D.',
    context: 'Didier Carlet Studio, avis Malt 5/5',
  },
  {
    quote:
      'Quentin a réalisé pour nous une mission de développement d\'une macro Google Sheet grâce à Google Apps Script. En plus d\'être efficace, Quentin est très agréable.',
    author: 'Erwan E.',
    context: 'Alobees, avis Malt 5/5',
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials">
      <div className="my-12 pb-12 md:pb-24 md:pt-16">
        <h1 className="text-center text-4xl font-bold">
          Ils m&apos;ont fait confiance
          <hr className="mx-auto my-4 h-1 w-6 rounded-sm border-0 bg-neutral-300 dark:bg-neutral-600" />
        </h1>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.author + t.context}
              className="flex flex-col justify-between rounded-lg bg-neutral-100 p-6 dark:bg-neutral-800"
            >
              <blockquote className="text-lg leading-relaxed">« {t.quote} »</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold">{t.author}</span>
                <span className="text-neutral-600 dark:text-neutral-400"> · {t.context}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-center">
          <a
            href="https://www.malt.fr/profile/quentinjoanon"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-purple-500 transition-colors hover:text-purple-600"
          >
            Voir les avis sur Malt →
          </a>
        </p>
      </div>
    </section>
  );
};

export default TestimonialsSection;
