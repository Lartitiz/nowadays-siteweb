/** Les trois bandes du cadavre exquis (/cadavre-exquis) : on en lit une ligne de chaque. */
export const BANDES = [
  {
    nom: "Le sujet",
    choix: [
      "Mon plus gros raté",
      "Mon prix, ligne par ligne",
      "Un outil que j’ai arrêté d’utiliser",
      "La question qu’on me pose à chaque fois",
      "Un compromis que je refuse",
      "Une journée de travail ordinaire",
      "Le message d’une cliente",
      "Une création qui a failli ne pas exister",
    ],
  },
  {
    nom: "L’angle",
    choix: [
      "version honnête",
      "raconté minute par minute",
      "avec les vrais chiffres",
      "comme je le dirais à une amie",
      "en commençant par la fin",
      "en trois photos ratées",
      "et ce que j’en ai compris",
      "avec ce que je ferais autrement",
    ],
  },
  {
    nom: "La première phrase",
    choix: [
      "« Bon, j’avoue. »",
      "« Je n’avais encore jamais raconté ça. »",
      "« Je vous préviens, ce n’est pas glamour. »",
      "« Au début, j’ai cru que c’était grave. »",
      "« Personne ne le voit, et pourtant. »",
      "« J’ai mis des années à oser le dire. »",
      "« Ça m’a pris beaucoup plus de temps que prévu. »",
      "« Si vous débutez, lisez ça. »",
    ],
  },
] as const;

/** L'idée complète, telle qu'on la garde et qu'on la copie. */
export const phrase = ([s, a, p]: number[]) =>
  `${BANDES[0].choix[s]}, ${BANDES[1].choix[a]}. ${BANDES[2].choix[p]}`;
