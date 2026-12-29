/**
 * Les questions qui rangent les articles, sur /blog et en haut de chaque article.
 * Un nouvel article s'ajoute ici ; oublié, il s'affiche quand même, sous « Les autres articles ».
 */
export type Question = { id: string; titre: string; accent: string; articles: string[] };

export const QUESTIONS: Question[] = [
  {
    id: "se-faire-connaitre",
    titre: "Comment se faire connaître ?",
    accent: "connaître ?",
    articles: [
      "prospection-ethique",
      "brand-content",
      "creatrice-ethique-communication",
      "visibilite-presse-partenariat",
    ],
  },
  {
    id: "avec-qui-travailler",
    titre: "Avec qui travailler ?",
    accent: "travailler ?",
    articles: [
      "agence-communication-engagee",
      "choisir-agence-communication-association",
      "prix-campagne-communication-association",
      "alternative-formation-instagram",
    ],
  },
  {
    id: "influencer-sans-manipuler",
    titre: "Peut-on influencer sans manipuler ?",
    accent: "manipuler ?",
    articles: [
      "vocabulaire-marketing-responsable",
      "influence-ethique",
      "communication-ethique",
      "communication-influence",
      "influence-recit-ecologie",
      "influenceur-virtuel",
    ],
  },
  {
    id: "comment-font-les-autres",
    titre: "Comment font les autres ?",
    accent: "les autres ?",
    articles: [
      "exemples-communication-mode",
      "packagings-eco-responsable-mode",
      "communication-durable",
    ],
  },
];

export const questionDe = (slug: string) => QUESTIONS.find((q) => q.articles.includes(slug));

/** Les articles sous leur question, dans l'ordre écrit plus haut. */
export function parQuestion<T extends { slug: string }>(
  articles: T[],
): Array<Question & { liste: T[] }> {
  const groupes = QUESTIONS.map((q) => ({
    ...q,
    liste: q.articles.flatMap((slug) => articles.filter((a) => a.slug === slug)),
  }));
  const reste = articles.filter((a) => !questionDe(a.slug));
  return [
    ...groupes,
    {
      id: "autres-articles",
      titre: "Les autres articles",
      accent: "articles",
      articles: [],
      liste: reste,
    },
  ].filter((g) => g.liste.length > 0);
}
