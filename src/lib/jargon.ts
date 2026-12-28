// Le traducteur de jargon marketing (/traducteur-jargon) : 36 mots, cinq familles.
// `id` sert d'adresse à chaque mot (/traducteur-jargon#cible) : ne pas le changer.

export interface Mot {
  id: string;
  mot: string;
  /** Ce que le mot veut dire, en une phrase. */
  sens: string;
  blague: string;
}

export interface Famille {
  titre: string;
  mots: Mot[];
}

export const FAMILLES: Famille[] = [
  {
    titre: "Le vocabulaire guerrier, on n’en peut plus",
    mots: [
      {
        id: "cible",
        mot: "Cible",
        sens: "Les personnes à qui vous parlez.",
        blague: "«\u00a0Cibler les mamans\u00a0»\u00a0? Des poussettes dans un stand de tir.",
      },
      {
        id: "campagne",
        mot: "Campagne",
        sens: "Un même sujet, raconté plusieurs fois.",
        blague: "La mienne a surtout des champs.",
      },
      {
        id: "force-de-vente",
        mot: "Force de vente",
        sens: "Les gens qui vendent.",
        blague: "En solo, c’est vous. Que la force soit avec vous.",
      },
      {
        id: "part-de-marche",
        mot: "Part de marché",
        sens: "Votre portion des ventes d’un secteur.",
        blague: "On dirait une histoire de tarte.",
      },
      {
        id: "prospect",
        mot: "Prospect",
        sens: "Quelqu’un qui achètera peut-être.",
        blague: "Et qui a bien le droit d’hésiter.",
      },
      {
        id: "relance",
        mot: "Relance",
        sens: "Réécrire à quelqu’un qui n’a pas répondu.",
        blague: "Toc toc, c’est encore moi.",
      },
      {
        id: "concurrence",
        mot: "Concurrence",
        sens: "Les gens qui font le même métier que vous.",
        blague: "De futurs rendez-vous café.",
      },
    ],
  },
  {
    titre: "Les mots pour vendre",
    mots: [
      {
        id: "tunnel-de-vente",
        mot: "Tunnel de vente",
        sens: "Le chemin jusqu’à l’achat.",
        blague: "Un tunnel, c’est sombre, et on a hâte d’en sortir.",
      },
      {
        id: "lead-magnet",
        mot: "Lead magnet",
        sens: "Un cadeau contre une adresse e-mail.",
        blague: "Mot à mot, un aimant. Il irait très bien sur un frigo.",
      },
      {
        id: "lead",
        mot: "Lead",
        sens: "Une personne intéressée.",
        blague: "Elle a un prénom, même rangée dans un tableau.",
      },
      {
        id: "cta",
        mot: "CTA",
        sens: "Un bouton.",
        blague: "«\u00a0Call to action\u00a0»\u00a0: on dirait un film avec des explosions.",
      },
      {
        id: "taux-de-conversion",
        mot: "Taux de conversion",
        sens: "Sur cent visites, combien d’achats.",
        blague: "Rien de religieux.",
      },
      {
        id: "roi",
        mot: "ROI",
        sens: "Ce que ça rapporte pour ce que ça coûte.",
        blague: "Le seul roi qu’on vous demande de calculer.",
      },
      {
        id: "fomo",
        mot: "FOMO",
        sens: "La peur de rater quelque chose.",
        blague: "«\u00a0Plus que deux places\u00a0!\u00a0» Elles sont là depuis mars.",
      },
      {
        id: "scalable",
        mot: "Scalable",
        sens: "Qui se vend plus sans travailler plus.",
        blague: "Une pâte à crêpes, ça se double. Votre agenda, moins.",
      },
    ],
  },
  {
    titre: "Les mots d’Instagram et du web",
    mots: [
      {
        id: "algorithme",
        mot: "Algorithme",
        sens: "Le programme qui choisit ce qu’on voit.",
        blague: "Le collègue qu’on accuse quand un post ne marche pas.",
      },
      {
        id: "trafic",
        mot: "Trafic",
        sens: "Les gens qui passent sur votre site.",
        blague: "Rien à voir avec les embouteillages.",
      },
      {
        id: "portee",
        mot: "Portée",
        sens: "Le nombre de gens qui ont vu un post.",
        blague: "Y compris ceux qui cherchaient la boulangerie.",
      },
      {
        id: "taux-d-engagement",
        mot: "Taux d’engagement",
        sens: "La part des gens qui réagissent.",
        blague: "Aucune bague à prévoir.",
      },
      {
        id: "viral",
        mot: "Viral",
        sens: "Se dit d’un post énormément partagé.",
        blague: "Dans la vie, on l’évite. Sur Instagram, on se le souhaite.",
      },
      {
        id: "hashtag",
        mot: "Hashtag",
        sens: "Un mot-clé pour ranger un post.",
        blague: "Un dièse qui a fait carrière.",
      },
      {
        id: "seo",
        mot: "SEO",
        sens: "Se faire trouver sur Google.",
        blague: "Sans même lui offrir de fleurs.",
      },
      {
        id: "newsletter",
        mot: "Newsletter",
        sens: "Une lettre par e-mail.",
        blague: "«\u00a0Recevez nos nouveautés.\u00a0» Ah.",
      },
      {
        id: "community-manager",
        mot: "Community manager",
        sens: "La personne qui tient les réseaux.",
        blague: "En solo\u00a0? Félicitations, c’est vous.",
      },
    ],
  },
  {
    titre: "Les mots pour parler de vous",
    mots: [
      {
        id: "persona",
        mot: "Persona",
        sens: "Le portrait de votre cliente type.",
        blague: "Sophie, 42 ans, aime le yoga et n’existe pas.",
      },
      {
        id: "personal-branding",
        mot: "Personal branding",
        sens: "L’image que les gens ont de vous.",
        blague: "«\u00a0Brand\u00a0», c’était la marque au fer sur le bétail. Ici, sans fer.",
      },
      {
        id: "positionnement",
        mot: "Positionnement",
        sens: "Ce qu’on retient de vous.",
        blague: "Aucun tapis de yoga requis.",
      },
      {
        id: "niche",
        mot: "Niche",
        sens: "Un public très précis.",
        blague: "Le chien n’est pas fourni.",
      },
      {
        id: "storytelling",
        mot: "Storytelling",
        sens: "Raconter une histoire vraie.",
        blague: "Le mot français existait déjà.",
      },
      {
        id: "moodboard",
        mot: "Moodboard",
        sens: "Des images réunies pour trouver une ambiance.",
        blague: "Comme en maternelle, sauf que c’est mon métier.",
      },
      {
        id: "ligne-editoriale",
        mot: "Ligne éditoriale",
        sens: "Ce dont vous parlez, et comment.",
        blague: "La réponse à «\u00a0je poste quoi aujourd’hui\u00a0?\u00a0»",
      },
    ],
  },
  {
    titre: "Les mots de réunion",
    mots: [
      {
        id: "disruptif",
        mot: "Disruptif",
        sens: "Qui bouscule les habitudes.",
        blague: "Ou qui a changé la couleur d’un bouton.",
      },
      {
        id: "growth-hacking",
        mot: "Growth hacking",
        sens: "Des astuces pour grandir vite.",
        blague: "Les haricots magiques, version start-up.",
      },
      {
        id: "benchmark",
        mot: "Benchmark",
        sens: "Regarder ce que font les autres.",
        blague: "Avec un tableau Excel, pour faire sérieux.",
      },
      {
        id: "audit",
        mot: "Audit",
        sens: "L’état des lieux de votre com’.",
        blague: "Un contrôle technique, sans lever la voiture.",
      },
      {
        id: "greenwashing",
        mot: "Greenwashing",
        sens: "Se dire plus écolo qu’on ne l’est.",
        blague: "Repeindre l’usine en vert.",
      },
    ],
  },
];

export const MOTS: Mot[] = FAMILLES.flatMap((famille) => famille.mots);
export const PREMIER_MOT: Mot = MOTS.find((m) => m.id === "tunnel-de-vente") ?? MOTS[0];
