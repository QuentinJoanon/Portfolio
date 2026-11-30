import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BsArrowLeft, BsArrowUpRightSquare } from 'react-icons/bs';

type ProjectDetailProps = {
  name: string;
  subtitle: string;
  image: string;
  website: string;
  websiteLabel?: string;
  badge?: string;
  period?: string;
  stack: string[];
  children: React.ReactNode;
};

export const DetailSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-12 space-y-6 text-lg leading-relaxed">
    <h2 className="text-2xl font-bold">{title}</h2>
    {children}
  </section>
);

export const DetailList = ({ items }: { items: string[] }) => (
  <ul className="space-y-3 text-lg">
    {items.map((item) => (
      <li key={item}>• {item}</li>
    ))}
  </ul>
);

const ProjectDetail = ({
  name,
  subtitle,
  image,
  website,
  websiteLabel = 'Voir le site',
  badge,
  period,
  stack,
  children,
}: ProjectDetailProps) => {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-12 pt-32 sm:px-6 md:max-w-4xl">
      <Link
        href="/#projects"
        className="mb-8 inline-flex items-center gap-2 text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
      >
        <BsArrowLeft size={20} />
        Retour
      </Link>

      <article>
        <header className="mb-12">
          {badge && (
            <span className="mb-4 inline-block rounded-full bg-neutral-200 px-3 py-1 text-sm dark:bg-neutral-700">
              {badge}
            </span>
          )}
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">{name}</h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400">{subtitle}</p>
          {period && <p className="mt-2 text-sm text-neutral-500">{period}</p>}
          <div className="mt-6">
            <Link
              href={website}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-6 py-3 font-semibold text-white transition-all hover:opacity-80 dark:bg-white dark:text-neutral-900"
            >
              {websiteLabel}
              <BsArrowUpRightSquare size={18} />
            </Link>
          </div>
        </header>

        <div className="mb-12 overflow-hidden rounded-xl shadow-xl">
          <Image src={image} alt={name} width={1200} height={800} className="w-full" />
        </div>

        {children}

        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-bold">Stack</h2>
          <div className="flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-neutral-200 px-3 py-1 text-sm dark:bg-neutral-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <footer className="flex flex-col gap-4 border-t border-neutral-200 pt-8 dark:border-neutral-700 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={website}
            target="_blank"
            className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-neutral-600 dark:hover:text-neutral-300"
          >
            {websiteLabel}
            <BsArrowUpRightSquare size={18} />
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            <BsArrowLeft size={18} />
            Retour aux projets
          </Link>
        </footer>
      </article>
    </main>
  );
};

export default ProjectDetail;
