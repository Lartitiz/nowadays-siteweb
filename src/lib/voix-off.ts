/** « La voix off » (/la-voix-off) : l'e-mail de bienvenue, relu par ma vraie voix. */
export type Scene = {
  /** La phrase polie de l'e-mail. */
  polie: string;
  /** Ce que je pense vraiment, mot pour mot ce que l'on entend. */
  pensee: string;
  /** Une photo de moi, et sa description. */
  photo: string;
  alt: string;
  /** Repères dans l'audio, en secondes : début de la scène, début et fin de la voix. */
  debut: number;
  voix: number;
  fin: number;
  /** Le moment où chaque mot est dit. */
  mots: number[];
  /** Le volume de la voix, pour dessiner l'onde. */
  volumes: number[];
};

export const AUDIO = "/media/voix-off/voix-off.mp3";

export const SCENES: Scene[] = [
  {
    polie:
      "Coucou, et bienvenue dans La Voix Off ! C’est un immense plaisir de vous accueillir ici.",
    pensee:
      "Bon, ça, j’avoue, je le dis à chaque nouvelle inscription, mais je le pense à chaque fois.",
    photo: "/media/voix-off/photo-1.webp",
    alt: "Laetitia, le menton posé sur la main",
    debut: 0,
    voix: 4.07,
    fin: 8.54,
    mots: [
      4.13, 4.26, 4.39, 4.71, 4.84, 4.96, 5.16, 5.22, 5.54, 5.99, 6.69, 7.2, 7.26, 7.39, 7.71, 7.77,
      8.09,
    ],
    volumes: [
      0.01, 0.12, 0.61, 0.38, 0.19, 0.1, 0.06, 0.08, 0.06, 0.25, 0.25, 0.23, 0.21, 0.27, 0.27, 0.28,
      0.31, 0.19, 0.13, 0.11, 0.08, 0.6, 0.6, 0.11, 0.29, 0.45, 0.3, 0.2, 0.49, 0.18, 0.36, 0.35,
      0.55, 0.32, 0.29, 0.15, 0.04, 0.43, 0.08, 0.12, 0.32, 0.22, 0.13, 0.02, 0.01, 0.0, 0.01, 0.18,
      0.32, 0.31, 0.25, 0.19, 0.14, 0.1, 0.1, 0.31, 0.18, 0.32, 0.2, 0.1, 0.32, 0.16, 0.26, 0.09,
      0.09, 0.18, 0.15, 0.02, 0.01, 0.01,
    ],
  },
  {
    polie:
      "Moi, c’est Laetitia. J’ai fondé Nowadays Agency, une agence de communication indépendante et engagée, spécialisée dans l’art de vivre et la culture.",
    pensee: "J’avoue, quand je dis « une agence », c’est surtout moi, à Joigny, dans l’Yonne.",
    photo: "/media/voix-off/photo-2.webp",
    alt: "Laetitia au milieu d’un pré, son ordinateur sur les genoux",
    debut: 8.54,
    voix: 13.74,
    fin: 18.33,
    mots: [
      13.81, 14.2, 14.53, 14.66, 14.85, 14.86, 15.05, 15.44, 15.45, 15.84, 16.3, 16.49, 16.56,
      17.15, 17.67,
    ],
    volumes: [
      0.01, 0.19, 0.35, 0.3, 0.22, 0.2, 0.05, 0.24, 0.25, 0.2, 0.16, 0.18, 0.17, 0.34, 0.34, 0.18,
      0.62, 0.62, 0.48, 0.28, 0.36, 0.34, 0.29, 0.21, 0.25, 0.19, 0.13, 0.1, 0.07, 0.08, 0.02, 0.0,
      0.07, 0.05, 0.17, 0.19, 0.16, 0.07, 0.24, 0.24, 0.24, 0.19, 0.12, 0.05, 0.0, 0.0, 0.04, 0.26,
      0.24, 0.14, 0.26, 0.24, 0.15, 0.12, 0.08, 0.01, 0.0, 0.0, 0.0, 0.07, 0.5, 0.41, 0.25, 0.3,
      0.28, 0.11, 0.08, 0.03, 0.0, 0.0,
    ],
  },
  {
    polie:
      "J’ai accompagné plus de 150 projets. Je donne aussi des cours, et des conférences à l’École des arts décoratifs de Paris.",
    pensee:
      "Pour tout vous dire, j’ai été virée de plein d’écoles, et j’ai même réussi à être virée avant le bac.",
    photo: "/media/voix-off/photo-3.webp",
    alt: "Laetitia, en gros plan, devant un mur d’affiches colorées",
    debut: 18.33,
    voix: 23.44,
    fin: 28.11,
    mots: [
      23.51, 23.71, 23.91, 24.17, 24.37, 24.57, 24.77, 25.04, 25.17, 25.44, 25.84, 26.11, 26.24,
      26.51, 26.84, 26.91, 27.11, 27.44, 27.71, 27.84,
    ],
    volumes: [
      0.0, 0.11, 0.08, 0.16, 0.25, 0.22, 0.29, 0.29, 0.24, 0.45, 0.48, 0.39, 0.31, 0.27, 0.3, 0.39,
      0.16, 0.15, 0.4, 0.27, 0.32, 0.33, 0.39, 0.3, 0.3, 0.05, 0.32, 0.32, 0.27, 0.3, 0.15, 0.11,
      0.47, 0.39, 0.31, 0.21, 0.16, 0.05, 0.0, 0.0, 0.3, 0.42, 0.41, 0.17, 0.17, 0.11, 0.12, 0.52,
      0.44, 0.35, 0.33, 0.23, 0.37, 0.26, 0.13, 0.41, 0.36, 0.1, 0.28, 0.39, 0.29, 0.24, 0.25, 0.29,
      0.24, 0.51, 0.26, 0.09, 0.08, 0.02,
    ],
  },
  {
    polie: "J’ai aussi travaillé dans une des plus grosses agences de Paris.",
    pensee:
      "On était plutôt sur de l’ambiance toxique et des pratiques agressives. Bref, j’ai arrêté, et c’est là que j’ai compris que je voulais faire de la com’ autrement.",
    photo: "/media/voix-off/photo-4.webp",
    alt: "Laetitia de dos, en visio devant une grande fenêtre",
    debut: 28.11,
    voix: 31.31,
    fin: 40.67,
    mots: [
      31.31, 31.32, 31.71, 32.11, 32.25, 32.38, 33.05, 33.45, 33.58, 33.98, 34.52, 35.19, 36.26,
      36.39, 36.79, 36.93, 37.19, 37.33, 37.59, 37.73, 38.26, 38.53, 38.66, 39.07, 39.47, 39.6,
      39.73, 39.87,
    ],
    volumes: [
      0.27, 0.44, 0.46, 0.08, 0.25, 0.34, 0.33, 0.28, 0.42, 0.37, 0.39, 0.41, 0.24, 0.51, 0.17,
      0.35, 0.29, 0.22, 0.0, 0.32, 0.32, 0.34, 0.31, 0.32, 0.3, 0.13, 0.52, 0.52, 0.45, 0.31, 0.27,
      0.03, 0.03, 0.03, 0.02, 0.01, 0.01, 0.22, 0.23, 0.22, 0.13, 0.36, 0.34, 0.15, 0.37, 0.4, 0.45,
      0.45, 0.35, 0.37, 0.31, 0.04, 0.08, 0.27, 0.22, 0.27, 0.21, 0.22, 0.31, 0.35, 0.3, 0.31, 0.29,
      0.35, 0.22, 0.29, 0.24, 0.29, 0.19, 0.02,
    ],
  },
  {
    polie:
      "Vous recevrez un e-mail par semaine, avec des conseils pour faire grandir votre compte Instagram.",
    pensee:
      "Il y aura aussi, de temps en temps, un coup de gueule, mais toujours dans la joie, promis.",
    photo: "/media/voix-off/photo-5.webp",
    alt: "Laetitia derrière son ordinateur, qui sourit",
    debut: 40.67,
    voix: 45.07,
    fin: 49.49,
    mots: [
      45.13, 45.2, 45.26, 45.45, 45.76, 45.83, 46.14, 46.27, 46.52, 46.65, 46.84, 46.96, 47.28,
      47.47, 48.35, 48.54, 48.67, 48.86,
    ],
    volumes: [
      0.0, 0.19, 0.22, 0.2, 0.21, 0.24, 0.33, 0.28, 0.24, 0.19, 0.12, 0.24, 0.23, 0.22, 0.27, 0.3,
      0.02, 0.3, 0.29, 0.23, 0.33, 0.3, 0.06, 0.36, 0.32, 0.25, 0.26, 0.13, 0.26, 0.22, 0.17, 0.09,
      0.2, 0.13, 0.59, 0.7, 0.31, 0.2, 0.06, 0.02, 0.01, 0.0, 0.0, 0.0, 0.11, 0.2, 0.22, 0.03, 0.0,
      0.15, 0.26, 0.26, 0.32, 0.45, 0.32, 0.57, 0.54, 0.56, 0.52, 0.19, 0.46, 0.39, 0.06, 0.04,
      0.34, 0.18, 0.18, 0.02, 0.0, 0.0,
    ],
  },
  {
    polie: "Et vous, qu’est-ce qui vous a donné envie de vous inscrire aujourd’hui ?",
    pensee:
      "Je lis tout. Et votre réponse évite à mes e-mails de finir dans « Promotions », je ne vais pas vous mentir.",
    photo: "/media/voix-off/photo-6.webp",
    alt: "Laetitia concentrée sur son ordinateur",
    debut: 49.49,
    voix: 52.98,
    fin: 57.77,
    mots: [
      53.05, 53.12, 53.32, 53.53, 53.6, 53.94, 54.35, 54.62, 54.69, 54.83, 55.17, 55.31, 55.58,
      55.79, 55.8, 56.33, 56.34, 56.4, 56.61, 56.81, 57.02, 57.22,
    ],
    volumes: [
      0.01, 0.17, 0.53, 0.51, 0.21, 0.11, 0.07, 0.12, 0.33, 0.06, 0.01, 0.08, 0.28, 0.42, 0.66,
      0.56, 0.12, 0.43, 0.13, 0.29, 0.27, 0.13, 0.26, 0.21, 0.21, 0.48, 0.38, 0.31, 0.13, 0.27,
      0.35, 0.33, 0.27, 0.25, 0.18, 0.07, 0.36, 0.33, 0.2, 0.36, 0.32, 0.08, 0.08, 0.71, 0.54, 0.43,
      0.39, 0.16, 0.1, 0.28, 0.14, 0.05, 0.01, 0.07, 0.4, 0.38, 0.16, 0.47, 0.51, 0.44, 0.21, 0.3,
      0.24, 0.21, 0.08, 0.19, 0.23, 0.03, 0.01, 0.0,
    ],
  },
];
