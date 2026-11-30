import React from 'react';

const ExpertiseSection = () => {
  return (
    <section id="expertise">
      <div className="my-12 pb-12 md:pb-24">
        <h1 className="text-center text-4xl font-bold">
          Ce que je sais faire
          <hr className="mx-auto my-4 h-1 w-6 rounded-sm border-0 bg-neutral-300 dark:bg-neutral-600" />
        </h1>

        <div className="mx-auto mt-10 max-w-3xl space-y-6 text-lg leading-relaxed">
          <p>
            <strong>Créer un SaaS de A à Z :</strong> comptes et rôles, données cloisonnées par client
            (Supabase, PostgreSQL, RLS), abonnements Stripe, tableaux de bord, exports PDF.
          </p>

          <p>
            <strong>Reprendre une app existante :</strong> audit, chiffrage par paliers, correction des bugs,
            mise en place des tests. Un prototype qui tient en service devient une app multi-utilisateurs.
          </p>

          <p>
            <strong>Des apps qui tiennent sans réseau :</strong> PWA installable, mode hors ligne
            (IndexedDB, Dexie), synchronisation au retour du réseau. Pour le terrain, la cuisine, le chantier.
          </p>

          <p>
            <strong>Temps réel et vidéo :</strong> webinaires en direct (LiveKit, HLS), diagnostic
            des gels d'image et de la performance des pages.
          </p>

          <p>
            <strong>Sites rapides et faciles à éditer :</strong> Next.js avec WordPress headless,
            ou site statique, pour que vos équipes gèrent le contenu sans toucher au code.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {['React', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Stripe', 'TanStack Query', 'PWA / hors ligne', 'LiveKit', 'Vitest', 'Vercel'].map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-neutral-200 dark:bg-neutral-700 px-3 py-1 text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
