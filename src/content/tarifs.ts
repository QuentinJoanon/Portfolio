/*
  Contenu de la page Tarifs. Prix hors taxes, en euros.
  Les exemples sont des cas types pour donner des ordres de grandeur,
  pas des devis de clients réels.
*/

const NB = ' ';

export type LigneTarif = {
  offre: string;
  prix: string;
  /** Montant minimal en euros, pour les données structurées. */
  montant: number;
  unite?: 'mois' | 'jour';
  aPartir?: boolean;
  pour: string;
  inclus: string;
};

export const GRILLE: LigneTarif[] = [
  {
    offre: 'Audit de reprise',
    prix: `900${NB}€`,
    montant: 900,
    pour: 'Une app existante, un prototype fait main ou avec Lovable, Bolt ou Cursor, un projet bloqué.',
    inclus:
      'Lecture du code et de la base, liste des risques, plan de reprise en paliers chiffrés. Déduit du passage en production si vous continuez.',
  },
  {
    offre: 'Passage en production',
    prix: `3${NB}900${NB}€`,
    montant: 3900,
    aPartir: true,
    pour: 'Un prototype qui marche pour vous, à ouvrir à vos clients.',
    inclus:
      'Comptes et équipes, données cloisonnées par client, abonnements Stripe, sécurité, sauvegardes, suivi des erreurs, mise en ligne.',
  },
  {
    offre: 'SaaS de lancement',
    prix: `9${NB}900${NB}€`,
    montant: 9900,
    aPartir: true,
    pour: "Une idée et un métier, pas encore d'app.",
    inclus:
      'Maquettes de chaque écran validées avant le code, socle complet (connexion, équipes, paiement, emails), votre fonction métier clé, mise en ligne prête pour vos premiers clients.',
  },
  {
    offre: 'Garde de prod',
    prix: `390${NB}€`,
    montant: 390,
    unite: 'mois',
    aPartir: true,
    pour: 'Une app en ligne, qui doit le rester.',
    inclus: 'Surveillance des erreurs, mises à jour, correctifs de sécurité, petites évolutions chaque mois.',
  },
  {
    offre: 'Renfort produit',
    prix: `450${NB}€`,
    montant: 450,
    unite: 'jour',
    pour: 'Une équipe produit qui a besoin de quelqu’un de fiable.',
    inclus: 'Régie à la journée : bugs, incidents, stabilisation, fonctionnalités, recette avant mise en production.',
  },
];

export type Exemple = {
  titre: string;
  situation: string;
  travail: string[];
  prix: string;
  delai: string;
  offre: string;
};

export const EXEMPLES: Exemple[] = [
  {
    titre: 'Un prototype Lovable à ouvrir à vos clients',
    situation:
      'Vous avez construit votre outil avec Lovable. Il marche pour vous, mais pas pour plusieurs clients, et il ne sait pas encore encaisser.',
    travail: [
      'Audit du code et de la base de données',
      'Comptes, équipes et données cloisonnées par client',
      'Abonnements Stripe et factures',
      'Mise en ligne en test, puis en production',
    ],
    prix: `4${NB}800 à 7${NB}000${NB}€`,
    delai: '3 à 5 semaines',
    offre: 'Audit + passage en production',
  },
  {
    titre: 'Un outil interne pour sortir d’Excel',
    situation:
      'Une équipe de 10 à 30 personnes partage des fichiers Excel. Plusieurs versions circulent, et les calculs se font à la main.',
    travail: [
      'Maquettes des écrans, validées par vos équipes',
      'Saisie à plusieurs, avec des droits par rôle',
      'Calculs automatiques et tableaux de bord',
      'Exports PDF et CSV, reprise des données existantes',
    ],
    prix: `8${NB}000 à 14${NB}000${NB}€`,
    delai: '5 à 8 semaines',
    offre: 'Outil métier sur mesure',
  },
  {
    titre: 'Un SaaS B2B, première version',
    situation:
      'Vous connaissez votre métier et vos premiers clients. Il vous faut une première version solide, que vous pouvez vendre.',
    travail: [
      'Maquettes de chaque écran, validées avec vous',
      'Inscription, équipes et invitations',
      'Votre fonction métier clé, conçue avec vous',
      'Abonnements et essai gratuit',
    ],
    prix: `9${NB}900 à 18${NB}000${NB}€`,
    delai: '6 à 10 semaines',
    offre: 'SaaS de lancement',
  },
  {
    titre: 'Une app de terrain, utilisable sans réseau',
    situation:
      'Vos équipes saisissent sur le terrain, en cuisine ou sur chantier, là où le réseau ne passe pas toujours.',
    travail: [
      'App installable sur téléphone, sans store',
      'Saisie hors ligne, synchronisée au retour du réseau',
      'Espace responsable pour suivre et exporter',
      'Pensée pour une saisie en quelques secondes',
    ],
    prix: `12${NB}000 à 20${NB}000${NB}€`,
    delai: '8 à 12 semaines',
    offre: 'SaaS de lancement',
  },
];

export const NIVEAUX_GARDE = [
  {
    nom: 'Essentiel',
    prix: `390${NB}€`,
    points: [
      'Surveillance des erreurs et des performances',
      'Mises à jour et correctifs de sécurité',
      'Une demi-journée d’évolutions par mois',
    ],
  },
  {
    nom: 'Croissance',
    prix: `890${NB}€`,
    points: [
      'Tout l’Essentiel',
      'Une journée et demie d’évolutions par mois',
      'Un point mensuel sur la santé de l’app',
    ],
  },
];

export const VARIABLES = [
  'Le nombre de rôles et d’écrans',
  'Les paiements : abonnement simple, plusieurs offres, facturation à l’usage',
  'Les liaisons avec d’autres outils : API, ERP, comptabilité',
  'Le mode hors ligne et la synchronisation',
  'L’état du code existant, pour une reprise',
  'L’échéance : un délai serré se découpe en paliers plus courts',
];

export const FAQ_TARIFS = [
  {
    q: `Combien coûte un MVP SaaS avec un développeur freelance${NB}?`,
    r: `Avec moi, un SaaS de lancement démarre à 9${NB}900${NB}€ HT. Pour une première version avec une fonction métier clé, des équipes et des abonnements, comptez en général entre 9${NB}900 et 18${NB}000${NB}€ HT. Le prix exact est fixé avant de commencer.`,
  },
  {
    q: `Combien coûte la reprise d'une app faite avec Lovable, Bolt ou Cursor${NB}?`,
    r: `On commence par un audit de reprise à 900${NB}€ HT. Il est déduit de la suite si vous continuez. Le passage en production démarre ensuite à 3${NB}900${NB}€ HT, selon l'état du code et ce qu'il faut ajouter${NB}: comptes, cloisonnement des données, paiements.`,
  },
  {
    q: `Pourquoi l'audit est-il payant${NB}?`,
    r: `Parce que c'est un vrai travail${NB}: lire le code et la base, mesurer les risques, écrire un plan de reprise chiffré que vous pouvez garder, même si vous ne continuez pas avec moi. Le premier échange, lui, est gratuit.`,
  },
  {
    q: `Combien coûte la maintenance d'une application web${NB}?`,
    r: `La garde de prod démarre à 390${NB}€ HT par mois${NB}: surveillance des erreurs, mises à jour, correctifs de sécurité et une demi-journée d'évolutions. Pour une app qui évolue souvent, le niveau Croissance est à 890${NB}€ HT par mois.`,
  },
  {
    q: `Quel est votre tarif journalier${NB}?`,
    r: `450${NB}€ HT par jour, pour renforcer une équipe produit en régie. Pour un projet, je préfère le forfait${NB}: vous connaissez le prix avant de commencer.`,
  },
  {
    q: `Les prix sont-ils les mêmes en passant par Malt${NB}?`,
    r: `Oui. Malt apporte un cadre${NB}: contrat, paiement sur compte séquestre, factures. Mon tarif est le même en direct ou via Malt.`,
  },
];
