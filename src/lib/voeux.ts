// Les six cartes de vœux 2027 : l'e-mail de janvier renvoie vers /voeux/<slug>.
// Images dans public/da-2026/voeux/ : <slug>.webp (la page), <slug>-petite.webp
// (le choix), <slug>-mail.jpg (l'e-mail MailerLite), <slug>-partage.jpg (l'aperçu
// d'un lien partagé). Les deux dernières portent le titre : les refaire s'il change.

export type Carte = {
  slug: string;
  numero: string;
  titre: string;
  /** Couleur du dos de la carte. */
  fond: "prune" | "lilas" | "beurre" | "rose";
  voeu: string;
};

export const CARTES: Carte[] = [
  {
    slug: "emerveillement",
    numero: "I",
    titre: "L'Émerveillement",
    fond: "prune",
    voeu: "quelque chose de si beau que vous oublierez de le prendre en photo.",
  },
  {
    slug: "plan-b",
    numero: "II",
    titre: "Le Plan B",
    fond: "lilas",
    voeu: "un plan qui tombe à l'eau, et c'est tant mieux.",
  },
  {
    slug: "cooperation",
    numero: "III",
    titre: "La Coopération",
    fond: "beurre",
    voeu: "un projet à plusieurs, où quelqu'un adore faire ce que vous détestez.",
  },
  {
    slug: "non",
    numero: "IV",
    titre: "Le Non",
    fond: "prune",
    voeu: "un « non » qui vous évite six mois de galère.",
  },
  {
    slug: "rencontre",
    numero: "V",
    titre: "La Rencontre",
    fond: "rose",
    voeu: "quelqu'un qui vous dit : « c'est exactement ce que je cherchais ».",
  },
  {
    slug: "sieste",
    numero: "VI",
    titre: "La Sieste",
    fond: "prune",
    voeu: "une sieste assez longue pour finir un mail. La vôtre, ou celle du bébé.",
  },
];

export const trouverCarte = (slug: string) => CARTES.find((c) => c.slug === slug);
