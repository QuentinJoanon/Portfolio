/*
  Contenu de la page d'accueil. Les chiffres et citations sont vérifiés :
  avis Malt recopiés tels quels, aucun chiffre déduit d'un écart de dates.
*/

const NB = ' ';

export const LIENS = {
  malt: 'https://www.malt.fr/profile/quentinjoanon',
  linkedin: 'https://www.linkedin.com/in/quentin-joanon/',
  github: 'https://github.com/QuentinJoanon',
  email: 'contact@quentinjoanon.dev',
  mailto: 'mailto:contact@quentinjoanon.dev?subject=Projet%20%3A%20',
} as const;

export const CLIENTS = [
  { nom: 'Welya', url: 'https://welya.io/' },
  { nom: 'La Mise en Place', url: 'https://www.lamisenplace.app/' },
  { nom: 'Le Cèdre', url: 'https://www.lecedre.fr/' },
  { nom: 'MecateamCluster', url: 'https://www.mecateamcluster.org/' },
];

export type Projet = {
  slug: string;
  nom: string;
  url: string;
  domaine: string;
  /** Deux couleurs du fond décoratif de la carte (dessiné en CSS, sans photo tierce). */
  /** Couleurs du fond de la carte, tirées de la capture : lueur 1, lueur 2, fond. */
  teinte: [string, string, string];
  capture: { src: string; alt: string; width: number; height: number };
  tags: [string, string];
  accroche: string;
  points: string[];
  resultat: { valeur: string; texte: string };
  stack: string;
};

export const PROJETS: Projet[] = [
  {
    slug: 'la-mise-en-place',
    nom: 'La Mise en Place',
    url: 'https://www.lamisenplace.app/',
    domaine: 'lamisenplace.app',
    teinte: ['#E0A845', '#4A63B8', '#111A30'],
    capture: { src: '/lamisenplace.webp', alt: "Page d'accueil de La Mise en Place", width: 1200, height: 800 },
    tags: ['Mission livrée', 'Reprise de prototype'],
    accroche: "Le prototype d'un chef, devenu un SaaS pour toute sa brigade.",
    points: [
      "Audit, maquettes de toute l'app, puis paliers.",
      'Brigade et établissements, données cloisonnées.',
      'Mercuriale remplie depuis une photo du bon de livraison.',
      'Mise en place partagée, même sans réseau.',
    ],
    resultat: { valeur: '4 × 5/5', texte: 'missions notées sur Malt par le chef, palier après palier' },
    stack: 'Next.js · TypeScript · Supabase · Stripe · PWA',
  },
  {
    slug: 'welya',
    nom: 'Welya',
    url: 'https://welya.io/',
    domaine: 'welya.io',
    teinte: ['#2F6BF0', '#7FD0F2', '#14245E'],
    capture: { src: '/welya.webp', alt: "Page d'accueil de Welya", width: 1200, height: 800 },
    tags: ['Mission en cours', 'Renfort produit'],
    accroche: `En direct, un bug coûte la soirée du client. Mon travail${NB}: que le live tienne.`,
    points: [
      `Fiabiliser le direct${NB}: image, son, connexions moyennes.`,
      'Pages de live plus rapides, moins de rendus inutiles.',
      "Tests front sur un code qui n'en avait presque pas.",
      'Recette en test avant chaque mise en production.',
    ],
    resultat: { valeur: '5/5', texte: `«${NB}Professionnel et force de propositions${NB}», Marvin, CEO de Welya` },
    stack: 'React · TypeScript · LiveKit · Vite · Vitest',
  },
  {
    slug: 'objectively',
    nom: 'Objectively',
    url: 'https://objectively.fr/',
    domaine: 'objectively.fr',
    teinte: ['#2CC4C6', '#E94E57', '#0B3540'],
    capture: { src: '/objectively.webp', alt: "Page d'accueil d'Objectively", width: 1899, height: 905 },
    tags: ['Mon produit', 'SaaS B2B'],
    accroche: 'Décider à plusieurs, sans fichier Excel qui circule par mail.',
    points: [
      'Grilles de critères pondérées, contrôlées à chaque niveau.',
      "Comité d'évaluateurs, ou auto-évaluation des candidats.",
      'Évaluateurs externes sans compte, via un lien sécurisé.',
      'Espaces multi-clients isolés, abonnements Stripe.',
    ],
    resultat: {
      valeur: 'Le Cèdre',
      texte: `centrale d'achats de 12${NB}000 organisations, l'utilise pour ses évaluations fournisseurs`,
    },
    stack: 'Next.js · TypeScript · Supabase · Stripe',
  },
  {
    slug: 'mecateamcluster',
    nom: 'MecateamCluster',
    url: 'https://www.mecateamcluster.org/',
    domaine: 'mecateamcluster.org',
    teinte: ['#5B4FE0', '#E86A92', '#15164A'],
    capture: { src: '/mecateamcluster.webp', alt: "Page d'accueil de MecateamCluster", width: 1144, height: 894 },
    tags: ['Client depuis 2023', 'WordPress headless'],
    accroche: "Un site plus rapide, sans changer les habitudes de ceux qui l'écrivent.",
    points: [
      'WordPress reste le back-office, Next.js affiche le site.',
      "Page d'accueil modifiable sans code.",
      'Une panne du CMS ne fait plus tomber le site.',
    ],
    resultat: {
      valeur: `4${NB}s`,
      texte: `pour qu'une modification faite dans WordPress apparaisse sur le site, contre jusqu'à 1${NB}h avant`,
    },
    stack: 'Next.js · WordPress headless · GraphQL · Sass',
  },
  {
    slug: 'kronozen',
    nom: 'KronoZen',
    url: 'https://kronozen.fr',
    domaine: 'kronozen.fr',
    teinte: ['#1FA672', '#E8C95A', '#0A2C22'],
    capture: { src: '/kronozen.webp', alt: "Page d'accueil de KronoZen", width: 1900, height: 908 },
    tags: ['Mon produit', 'PWA hors ligne'],
    accroche: "Les heures de l'équipe saisies en 30 secondes, même sans réseau.",
    points: [
      'Né des besoins de mon père, menuisier.',
      "Le responsable gère l'équipe, le salarié saisit ses heures.",
      'Hors ligne, synchronisé au retour du réseau.',
      'Installable sur iPhone et Android, sans store.',
    ],
    resultat: { valeur: `30${NB}s`, texte: 'pour saisir sa journée, depuis le chantier' },
    stack: 'Next.js · Supabase · PWA · IndexedDB',
  },
];

export type Offre = {
  icone: 'loupe' | 'paliers' | 'fusee' | 'bouclier' | 'equipe';
  pastille: string;
  titre: string;
  pour: string;
  prix: string;
  prixDetail: string;
  /** Affiche « À partir de » au-dessus du prix. */
  aPartir?: boolean;
  points: string[];
  cta: string;
  vedette?: boolean;
};

/* Forfaits : le gain de vitesse apporté par l'IA reste dans un prix fixe annoncé avant de commencer. */
export const OFFRES: Offre[] = [
  {
    icone: 'loupe',
    pastille: 'Pour commencer',
    titre: 'Audit de reprise',
    pour: 'Un prototype fait main ou avec Lovable, Bolt ou Cursor, une app héritée, un projet bloqué.',
    prix: `900${NB}€`,
    prixDetail: 'HT, forfait de 2 jours',
    points: [
      'Lecture du code et de la base de données',
      `Risques${NB}: sécurité, données, performance`,
      'Plan de reprise en paliers, avec leur prix',
      'Déduit du passage en production si vous continuez',
    ],
    cta: 'Demander un audit',
  },
  {
    icone: 'paliers',
    pastille: "⚡ Après l'audit",
    titre: 'Passage en production',
    pour: 'Votre prototype marche pour vous. Il doit maintenant marcher pour vos clients.',
    prix: `3${NB}900${NB}€`,
    prixDetail: "HT, prix fixe annoncé après l'audit",
    aPartir: true,
    points: [
      'Comptes, équipes, données cloisonnées par client',
      'Abonnements et paiements avec Stripe',
      'Sécurité, sauvegardes, suivi des erreurs',
      'Mise en ligne en test, puis en production',
    ],
    cta: 'Passer en production',
    vedette: true,
  },
  {
    icone: 'fusee',
    pastille: 'Pour partir de zéro',
    titre: 'SaaS de lancement',
    pour: "Une idée, un métier, pas encore d'app. On lance une première version solide.",
    prix: `9${NB}900${NB}€`,
    prixDetail: 'HT, périmètre et délai fixés avant',
    aPartir: true,
    points: [
      'Maquettes de chaque écran, validées avant le code',
      `Un socle prêt${NB}: connexion, équipes, paiement, emails`,
      'Votre fonction métier clé, conçue avec vous',
      'En ligne, prête pour vos premiers clients',
    ],
    cta: 'Lancer mon SaaS',
  },
];

/* Après la mise en ligne, ou pour les équipes qui ont déjà un produit. */
export const OFFRES_SUITE: Offre[] = [
  {
    icone: 'bouclier',
    pastille: 'Après la mise en ligne',
    titre: 'Garde de prod',
    pour: "Votre app tourne. Quelqu'un veille dessus, chaque mois.",
    prix: `390${NB}€`,
    prixDetail: 'HT par mois',
    aPartir: true,
    points: [
      'Surveillance des erreurs et des performances',
      'Mises à jour et correctifs de sécurité',
      'Petites évolutions chaque mois',
      'Un interlocuteur qui connaît votre app',
    ],
    cta: 'Faire veiller mon app',
  },
  {
    icone: 'equipe',
    pastille: 'Pour les équipes',
    titre: 'Renfort produit',
    pour: "Votre équipe a besoin de quelqu'un qui livre vite sans casser la production.",
    prix: `450${NB}€`,
    prixDetail: 'HT par jour, en régie',
    points: [
      'Intégration à vos outils et vos rituels',
      'Bugs, incidents, stabilisation, fonctionnalités',
      'Relecture et recette avant chaque mise en production',
      'À distance, ou 2 j/semaine sur site, axe Paris–Lyon',
    ],
    cta: 'Me proposer une mission',
  },
];

export const ETAPES = [
  { titre: 'On échange', texte: 'Votre besoin, votre métier, vos contraintes. Rien à préparer.' },
  {
    titre: 'On cadre',
    texte: 'Un audit pour une app existante. Pour un nouveau projet, les maquettes de chaque écran, validées avant le code.',
  },
  { titre: 'Je chiffre', texte: 'Un prix fixe par palier, validé avant de commencer.' },
  { titre: 'Je livre', texte: "L'IA produit, je relis et je teste. En test, puis en production." },
  { titre: 'On continue', texte: 'Le palier suivant, ou je veille sur votre app chaque mois.' },
];

export type Avis = { etoiles: string; texte: string; nom: string; role: string };

const g = (t: string) => `«${NB}${t}${NB}»`;

export const AVIS_UNE = {
  texte:
    "Quentin s'est rapidement imprégner du projet et a sur répondre à nos problématiques rapidement. Professionnel et force de propositions sur ce qu'il voit à améliorer au passage.",
  nom: 'Marvin',
  role: 'CEO, Welya',
};

export const AVIS: [Avis[], Avis[]] = [
  [
    {
      etoiles: '★★★★★',
      texte: g(
        "Il est toujours très difficile de se plonger dans le code d'une autre personne. Quentin m'a permis de revoir mon code, de trouver des bugs et d'élargir ma vision. Merci beaucoup et à une prochaine fois.",
      ),
      nom: 'Stéphane',
      role: 'Nuward',
    },
    {
      etoiles: '★★★★★',
      texte: g(
        "C'était la première fois que je sollicitais Quentin pour développer un site internet dans le cadre d'un projet audacieux, complexe et exigeant. Quentin a fait preuve d'un grand professionnalisme, se montrant très attentif aux demandes et requêtes du client. (…) En faisant appel à lui, vous ne serez absolument pas déçu, bien au contraire...",
      ),
      nom: 'Didier',
      role: 'Didier Carlet Studio',
    },
    {
      etoiles: '★★★★★',
      texte: g(
        "Quentin a réalisé pour nous une mission de développement d'une macro Google Sheet grâce à Google Apps Script. En plus d'être efficace, Quentin est très agréable.",
      ),
      nom: 'Erwan',
      role: 'Alobees',
    },
  ],
  [
    {
      etoiles: '★★★★★ ×4',
      texte: 'Quatre missions notées 5/5 sur Malt en 2026, palier après palier.',
      nom: 'Thomas',
      role: 'BRG Food, La Mise en Place',
    },
    {
      etoiles: 'Recommandation',
      texte: g(
        `Confier un projet de développement à Quentin, c'est l'assurance de faire appel à un professionnel confirmé et attentif. (…) Je ne peux que recommander Quentin${NB}:)`,
      ),
      nom: 'Didier Carlet',
      role: 'Directeur artistique',
    },
    {
      etoiles: 'Recommandation',
      texte: g("Super travail. Merci Quentin. Réactif, sérieux et à l'écoute."),
      nom: 'Atelier Tocze Tocze',
      role: 'Atelier TOCZe',
    },
  ],
];

export const FAQ = [
  {
    q: `Combien coûte une application${NB}?`,
    r: `Ça dépend du périmètre. Je travaille au forfait${NB}: après un échange, et un audit si l'app existe déjà, je vous annonce un prix fixe par palier, validé avant de commencer. Repères${NB}: audit de reprise 900${NB}€, passage en production à partir de 3${NB}900${NB}€, SaaS de lancement à partir de 9${NB}900${NB}€, garde de prod à partir de 390${NB}€ par mois, renfort d'équipe 450${NB}€ par jour. Tout est hors taxes, et la page Tarifs donne des exemples chiffrés.`,
  },
  {
    q: `Mon app a été faite avec Lovable, Bolt, Cursor ou un outil no-code, et elle casse en production. Pouvez-vous la reprendre${NB}?`,
    r: `Oui, c'est une partie de mon travail. Ces outils vont vite pour un prototype, mais laissent souvent des failles de sécurité, des données mal cloisonnées et un code difficile à faire évoluer. Je commence par un audit${NB}: je lis le code, je liste les risques, je propose un plan de reprise par paliers. C'est ce que j'ai fait pour La Mise en Place.`,
  },
  {
    q: `Utilisez-vous l'IA pour développer${NB}?`,
    r: `Oui, tous les jours. C'est ce qui me permet de travailler au forfait. L'IA écrit vite${NB}; moi je cadre, je relis, je teste, et je réponds de chaque modification qui part en production. Vous payez un résultat livré, pas des heures de frappe.`,
  },
  {
    q: `Que se passe-t-il une fois l'app en ligne${NB}?`,
    r: `Vous pouvez reprendre la main, la confier à un autre développeur, ou me la confier en garde de prod${NB}: je surveille les erreurs, je fais les mises à jour et les petites évolutions, chaque mois.`,
  },
  {
    q: `Je ne suis pas technique. Vais-je comprendre ce que vous faites${NB}?`,
    r: "Oui. Avant le code, vous validez les maquettes de chaque écran. Ensuite, je vous montre l'application en ligne à chaque palier, pas du code. Les documents sont écrits pour être lus sans être développeur.",
  },
  {
    q: `Connaissez-vous mon secteur${NB}?`,
    r: "Peut-être pas. J'ai déjà travaillé pour la restauration, les webinaires, les achats, le ferroviaire et le bâtiment. Je commence toujours par comprendre comment vous travaillez.",
  },
  {
    q: `Travaillez-vous à distance${NB}?`,
    r: "Oui, principalement. Je suis basé entre Lyon et Mâcon et je peux venir jusqu'à 2 jours par semaine sur site, sur l'axe Paris–Lyon.",
  },
  {
    q: `Pourquoi passer par Malt, et est-ce plus cher${NB}?`,
    r: `Vous n'êtes pas obligé. Malt apporte un cadre${NB}: contrat, paiement sur compte séquestre, factures, assurance. Mon tarif est le même en direct ou via Malt.`,
  },
];
