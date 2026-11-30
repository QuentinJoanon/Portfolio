import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BsArrowUpRightSquare } from 'react-icons/bs';
import SlideUp from './SideUp';

type Project = {
  name: string;
  description: string;
  image: string;
  slug: string;
  website: string;
  technos: string[];
  highlight?: string;
};


const technoLinks: { [key: string]: string } = {
  'Next.js': 'https://nextjs.org/',
  'TypeScript': 'https://www.typescriptlang.org/',
  'WordPress Headless': 'https://wordpress.org/',
  'Sass': 'https://sass-lang.com/',
  'React': 'https://react.dev/',
  'TailwindCSS': 'https://tailwindcss.com/',
  'GraphQL': 'https://graphql.org/',
  'Supabase': 'https://supabase.com/',
  'Stripe': 'https://stripe.com/',
  'PWA': 'https://web.dev/progressive-web-apps/',
  'IndexedDB': 'https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API',
  'Service Workers': 'https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API',
  'LiveKit': 'https://livekit.io/',
  'Vite': 'https://vite.dev/',
  'Vitest': 'https://vitest.dev/',
  'Netlify': 'https://www.netlify.com/',
  'Resend': 'https://resend.com/',
};

const projects: Project[] = [
  {
    name: 'La Mise en Place',
    description:
      'Un chef de cuisine avait construit seul un prototype utilisé en service. J\'en ai fait un SaaS multi-utilisateurs : brigade, mode hors ligne, abonnements, scan des bons de livraison.',
    image: '/lamisenplace.webp',
    slug: 'la-mise-en-place',
    website: 'https://www.lamisenplace.app/',
    technos: ['Next.js', 'TypeScript', 'Supabase', 'Stripe', 'PWA'],
    highlight: 'Mission en cours',
  },
  {
    name: 'Objectively',
    description:
      'Un SaaS B2B qui remplace Excel pour les évaluations à plusieurs : fournisseurs, candidats, projets. Utilisé par Le Cèdre, centrale d\'achats de 12 000 organisations.',
    image: '/objectively.webp',
    slug: 'objectively',
    website: 'https://objectively.fr/',
    technos: ['Next.js', 'TypeScript', 'Supabase', 'Stripe', 'TailwindCSS'],
    highlight: 'Mon produit',
  },
  {
    name: 'Welya',
    description:
      'Un SaaS de webinaires en direct, où un bug pendant le live coûte cher au client. Je stabilise le live, la performance des pages et les tests côté front.',
    image: '/welya.webp',
    slug: 'welya',
    website: 'https://welya.io/',
    technos: ['React', 'TypeScript', 'LiveKit', 'Vite', 'Vitest'],
    highlight: 'Mission en cours',
  },
  {
    name: 'KronoZen',
    description:
      'Feuilles d\'heures et planning pour les artisans du bâtiment, née des besoins de mon père, menuisier. Saisie en 30 secondes, même sans réseau sur le chantier.',
    image: '/kronozen.webp',
    slug: 'kronozen',
    website: 'https://kronozen.fr',
    technos: ['Next.js', 'TypeScript', 'Supabase', 'PWA', 'IndexedDB'],
    highlight: 'Mon produit',
  },
  {
    name: 'MecateamCluster',
    description:
      'Le site du pôle national de la maintenance ferroviaire. WordPress pour les éditeurs, Next.js pour la vitesse. Je le fais évoluer depuis 2023.',
    image: '/mecateamcluster.webp',
    slug: 'mecateamcluster',
    website: 'https://www.mecateamcluster.org/',
    technos: ['Next.js', 'TypeScript', 'WordPress Headless', 'Sass', 'GraphQL'],
  },
  {
    name: 'TRAVIUM',
    description:
      'Une plateforme de recommandation rémunérée de projets de travaux, lancée en novembre 2026. Trois parcours simples, photos prises depuis la page, sans compte à créer.',
    image: '/travium.webp',
    slug: 'travium',
    website: 'https://travium.fr/',
    technos: ['Next.js', 'TypeScript', 'TailwindCSS', 'Netlify', 'Resend'],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects">
      <h1 className="text-center text-4xl font-bold">
        Projets
        <hr className="mx-auto my-4 h-1 w-6 rounded-sm border-0 bg-neutral-300 dark:bg-neutral-600" />
      </h1>

      <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-neutral-600 dark:text-neutral-400">
        Mes produits et mes missions récentes. Tous sont en ligne et utilisés.
      </p>

      <div className="flex flex-col space-y-28">
        {projects.map((project, index) => {
          return (
            <div key={index}>
              <SlideUp offset="-300px 0px -300px 0px">
                <div className="animation-delay-2 flex animate-slideUpCubicBezier flex-col md:flex-row md:space-x-12">
                  <div className="object-contain md:w-1/2">
                    <Link href={`/projets/${project.slug}`}>
                      <Image
                        src={project.image}
                        alt={project.name}
                        width={1000}
                        height={800}
                        className="rounded-xl shadow-xl transition-opacity hover:opacity-70"
                      />
                    </Link>
                  </div>
                  <div className="mt-6 md:mt-0 md:w-1/2">
                    {project.highlight && (
                      <span className="mb-2 inline-block rounded-full bg-neutral-200 dark:bg-neutral-700 px-3 py-1 text-sm">
                        {project.highlight}
                      </span>
                    )}
                    <h2 className="mb-4 text-3xl font-bold md:text-4xl">{project.name}</h2>
                    <p className="mb-4 text-lg leading-7 text-neutral-600 dark:text-neutral-400">
                      {project.description}
                    </p>
                    <div className="mb-4 flex flex-row items-center space-x-4">
                      <Link
                        href={`/projets/${project.slug}`}
                        className="font-semibold text-purple-500 transition-colors hover:text-purple-600"
                      >
                        Voir le détail →
                      </Link>
                      <Link href={project.website} target="_blank">
                        <BsArrowUpRightSquare
                          size={24}
                          className="cursor-pointer transition-transform hover:-translate-y-1"
                        />
                      </Link>
                    </div>
                    <div>
                      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
                        Technologies
                      </h3>
                      <div className="flex flex-wrap">
                        {project.technos.map((techno, idx) => {
                          const technoLink = technoLinks[techno];
                          return technoLink ? (
                            <Link
                              key={idx}
                              href={technoLink}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <span className="mb-2 mr-2 inline-block cursor-pointer rounded-full bg-neutral-200 dark:bg-neutral-700 px-3 py-1 text-sm transition-colors hover:bg-neutral-300 dark:hover:bg-neutral-600">
                                {techno}
                              </span>
                            </Link>
                          ) : (
                            <span
                              className="mb-2 mr-2 inline-block rounded-full bg-neutral-200 dark:bg-neutral-700 px-3 py-1 text-sm"
                              key={idx}
                            >
                              {techno}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </SlideUp>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
