/** « La voix off » (/la-voix-off) : l'e-mail de bienvenue, relu par ma vraie voix. */
export type Scene = {
  /** La phrase polie de l'e-mail. */
  polie: string;
  /** Ce que je pense vraiment, et que l'on entend. */
  pensee: string;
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
    pensee: "Je le dis à chaque nouvelle inscription, mais je le pense à chaque fois.",
    debut: 0,
    voix: 4.07,
    fin: 8.54,
    mots: [4.16, 4.29, 4.43, 4.76, 4.85, 5.17, 5.63, 6.27, 6.6, 6.77, 7.17, 7.45, 7.56, 7.96],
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
    pensee: "« Une agence », c’est surtout moi, à Joigny, dans l’Yonne.",
    debut: 8.54,
    voix: 13.74,
    fin: 18.33,
    mots: [13.83, 13.94, 14.26, 14.67, 14.84, 15.19, 15.65, 16.23, 16.36, 17.04, 17.62],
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
      "Alors que j’ai été virée de plein d’écoles, et que j’ai même réussi à être virée avant le bac.",
    debut: 18.33,
    voix: 23.44,
    fin: 28.11,
    mots: [
      23.53, 23.82, 23.98, 24.19, 24.35, 24.66, 24.79, 25.03, 25.59, 25.71, 25.87, 26.29, 26.55,
      26.84, 26.92, 27.15, 27.39, 27.64, 27.76,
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
      "Ambiance toxique, pratiques agressives. Bref, j’ai arrêté, et c’est là que j’ai compris que je voulais faire de la com’ autrement.",
    debut: 28.11,
    voix: 31.31,
    fin: 40.67,
    mots: [
      31.4, 32.04, 32.47, 33.04, 33.92, 34.28, 34.61, 35.09, 35.27, 36.43, 36.57, 36.76, 37.0,
      37.58, 37.77, 38.03, 38.73, 39.15, 39.3, 39.49, 39.77,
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
    pensee: "Il y aura aussi, de temps en temps, un coup de gueule. Joyeux, promis.",
    debut: 40.67,
    voix: 45.07,
    fin: 49.49,
    mots: [
      45.16, 45.29, 45.39, 45.62, 45.97, 46.16, 46.44, 46.64, 47.1, 47.24, 47.47, 47.97, 48.47,
      48.84,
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
    debut: 49.49,
    voix: 52.98,
    fin: 57.77,
    mots: [
      53.07, 53.17, 53.32, 53.61, 53.91, 54.13, 54.44, 54.72, 54.79, 54.93, 55.22, 55.33, 55.57,
      55.75, 55.87, 56.27, 56.4, 56.51, 56.73, 56.92, 57.08, 57.26,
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
