/** Les trois phrases du détecteur de mensonges (/detecteur-de-mensonges). */
export type Phrase = {
  /** L'ancre du lien dans l'e-mail : /detecteur-de-mensonges#eminem teste cette phrase. */
  slug: string;
  texte: string;
  vrai: boolean;
  histoire: string;
};

export const PHRASES: Phrase[] = [
  {
    slug: "eminem",
    texte: "J'ai eu 14 au bac d'anglais grâce à Eminem.",
    vrai: true,
    histoire:
      "J'étais une catastrophe en anglais. Alors j'ai appris par cœur les paroles de Lose Yourself, pour enfin aligner des phrases qui avaient du sens, et je les ai réutilisées à l'examen. Est-ce que c'est un peu de l'escroquerie ?",
  },
  {
    slug: "instagram",
    texte: "Je publie un post tous les jours sur Instagram.",
    vrai: false,
    histoire:
      "J'ai essayé, et j'ai arrêté. Un post, ça peut prendre entre deux et quatre heures, même avec l'IA. Le conseil n'est pas faux : plus on poste, plus on est visible. Mais quand on est seul·e, c'est intenable. Dans La Voix Off, vous aurez un conseil Instagram par semaine, à essayer à votre rythme.",
  },
  {
    slug: "burrata",
    texte: "J'ai déjà mangé une burrata avec Eddy de Pretto.",
    vrai: true,
    histoire:
      "Je travaillais pour mon collectif de musique électronique, P2Z, qui jouait à Solidays, et Eddy de Pretto jouait au même festival. Après ça, je l'ai recroisé par hasard dans Paris. On a connecté justement parce qu'on y était tous les deux, et on s'est retrouvés à manger une burrata ensemble. Là, c'était un peu imprévisible.",
  },
];
