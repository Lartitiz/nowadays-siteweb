/*
 * Le petit carnet de com' : invitation à un atelier ou à un événement.
 * Textes, suggestions et mise en forme du brouillon. Tout est calculé dans le
 * navigateur : aucun appel réseau, aucun service d'IA.
 */

export const ETAPES = [
  "exemple",
  "mail",
  "titre",
  "apres",
  "pourquoi",
  "surplace",
  "invitation",
  "suite",
  "confidentialite",
] as const;
export type Etape = (typeof ETAPES)[number];

export type Champ = "titre" | "apres" | "pourquoi" | "surplace";
export type Reponses = Record<Champ, string>;

export const REPONSES_VIDES: Reponses = { titre: "", apres: "", pourquoi: "", surplace: "" };

export const OBJET_MAIL = "Votre petit carnet de com’";
export const TEXTE_MAIL =
  "Voici votre carnet pour écrire l’invitation à votre atelier ou à votre événement. Quatre questions, et votre brouillon est prêt.";
export const BOUTON_MAIL = "Ouvrir mon carnet";

export type Sujet = "cuisine" | "vernissage" | "couture" | "ceramique" | "autre";

const MOTS: Array<[Exclude<Sujet, "autre">, RegExp]> = [
  ["ceramique", /\b(ceram|poterie|potier|argile|modelage|porcelaine|gres\b)/],
  ["couture", /\b(coutur|coudre|broder|tricot|crochet|tissu|vetement|upcycl)/],
  ["vernissage", /\b(verniss|exposition|expos?\b|galerie)/],
  [
    "cuisine",
    /\b(cuisin|recette|lasagne|patiss|pain\b|gateau|repas\b|degust|ferment|confiture|vegetarien|vegetal)/,
  ],
];

export function detecterSujet(titre: string): Sujet {
  const texte = titre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  return MOTS.find(([, motif]) => motif.test(texte))?.[0] ?? "autre";
}

const IDEES_TITRE = [
  "Un atelier de cuisine végétale",
  "Le vernissage de mon exposition",
  "Un atelier couture pour transformer ses vêtements",
  "Une initiation à la céramique",
];

const IDEES: Record<Sujet, Record<Exclude<Champ, "titre">, string[]>> = {
  cuisine: {
    apres: [
      "Dimanche, vous posez le plat sur la table. Qui aura la dernière part ?",
      "Un soir de semaine, vous ouvrez le frigo et vous savez quoi en faire.",
    ],
    pourquoi: [
      "C’est votre recette, celle qu’on vous demandera d’apporter la prochaine fois.",
      "Vous avez cuisiné un plat qui vous ressemble, et tout le monde en reprend.",
    ],
    surplace: [
      "Apportez une recette que vous aimez. On la cuisine ensemble.",
      "On cuisine à plusieurs, on goûte, et vous repartez avec votre plat.",
    ],
  },
  vernissage: {
    apres: [
      "Quelques jours après, une image vous revient pendant que vous faites la vaisselle.",
      "Vous parlez encore d’une œuvre à la personne qui vous accompagnait.",
    ],
    pourquoi: [
      "On a rarement le temps de rester dix minutes devant une seule œuvre.",
      "Vous avez rencontré la personne qui a fait l’œuvre, pas seulement lu son nom sur un mur.",
    ],
    surplace: [
      "Venez voir les œuvres de près. On vous raconte comment elles sont nées.",
      "Choisissez une œuvre et posez toutes vos questions. L’artiste est là pour répondre.",
    ],
  },
  couture: {
    apres: [
      "Lundi, on vous demande d’où vient votre veste. Vous répondez : « C’est moi qui l’ai faite. »",
      "Le pantalon qui dormait dans le placard est de nouveau sur vous.",
    ],
    pourquoi: [
      "Vous n’avez rien acheté, et vous avez envie de le porter tous les jours.",
      "Vous regardez vos vêtements autrement : ça se répare, ça se transforme.",
    ],
    surplace: [
      "Apportez un vêtement que vous ne portez plus. On le transforme ensemble.",
      "Choisissez votre tissu. On coud ensemble, une étape à la fois.",
    ],
  },
  ceramique: {
    apres: [
      "Un matin, vous buvez votre café dans une tasse un peu de travers. C’est la vôtre.",
      "Il reste un peu d’argile sous vos ongles, et l’envie d’y retourner.",
    ],
    pourquoi: [
      "Le temps d’un atelier, vos mains étaient occupées et votre téléphone rangé.",
      "Vous gardez cette forme qui penche, parce que c’est vous qui l’avez faite.",
    ],
    surplace: [
      "Une tasse, un bol, une assiette : choisissez votre forme. On la façonne ensemble.",
      "Vous façonnez votre pièce à la main. Je vous montre chaque geste.",
    ],
  },
  autre: {
    apres: [
      "Quelques jours après, vous en parlez encore à quelqu’un.",
      "Vous retrouvez vos notes sur la table, et l’envie de vous y remettre.",
    ],
    pourquoi: [
      "Ça faisait longtemps que vous vouliez prendre ce temps-là.",
      "Vous êtes reparti·e avec une idée que vous n’aviez pas en arrivant.",
    ],
    surplace: [
      "Venez avec votre question ou votre projet. On avance dessus ensemble.",
      "On essaie, on discute, et chacun·e repart avec son idée.",
    ],
  },
};

export function ideesPour(champ: Champ, titre: string): string[] {
  return champ === "titre" ? IDEES_TITRE : IDEES[detecterSujet(titre)][champ];
}

/** Majuscule au début, ponctuation à la fin, rien d'autre : ce sont les mots de la personne. */
function phrase(texte: string): string {
  const net = texte.trim();
  if (!net) return "";
  const debut = net.charAt(0).toLocaleUpperCase("fr") + net.slice(1);
  return /[.!?…»]$/.test(debut) ? debut : `${debut}.`;
}

function assembler(morceaux: string[]): string {
  return morceaux.filter(Boolean).join("\n\n");
}

export function composerInvitation(r: Reponses): string {
  return assembler([
    phrase(r.apres),
    phrase(r.pourquoi),
    phrase(r.surplace),
    [phrase(r.titre), "Écrivez-moi pour réserver."].filter(Boolean).join("\n"),
  ]);
}

/** Deux autres façons de monter la même invitation, avec les mêmes réponses. */
export function ideesInvitation(r: Reponses): string[] {
  const idees = IDEES[detecterSujet(r.titre)];
  const apres = phrase(r.apres || (idees.apres[0] ?? ""));
  const pourquoi = phrase(r.pourquoi || (idees.pourquoi[0] ?? ""));
  const surplace = phrase(r.surplace || (idees.surplace[0] ?? ""));
  return [
    [apres, surplace, "Écrivez-moi pour réserver."].join("\n"),
    assembler([
      phrase(r.titre),
      surplace,
      apres,
      pourquoi,
      "Vous venez ? Répondez-moi et je vous réserve une place.",
    ]),
  ];
}
