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
        sens: "Ce sont les personnes à qui vous voulez parler, et à qui vous aimeriez vendre.",
        blague:
          "En vrai, une cible, c’est ce sur quoi on tire. Drôle d’idée pour parler de ses clientes.",
      },
      {
        id: "campagne",
        mot: "Campagne",
        sens: "C’est quand vous parlez du même sujet plusieurs fois, sur une période donnée\u00a0: par exemple, trois semaines pour annoncer un nouveau produit.",
        blague: "Chez moi, dans l’Yonne, la campagne, c’est surtout des champs.",
      },
      {
        id: "force-de-vente",
        mot: "Force de vente",
        sens: "C’est l’équipe chargée de vendre, dans une entreprise.",
        blague: "Quand on travaille seule, l’équipe, c’est vous. Que la force soit avec vous.",
      },
      {
        id: "part-de-marche",
        mot: "Part de marché",
        sens: "Si votre secteur vend 100 bougies et que 5 viennent de chez vous, votre part de marché est de 5\u00a0%.",
        blague: "On dirait surtout une part de tarte.",
      },
      {
        id: "prospect",
        mot: "Prospect",
        sens: "C’est une personne qui pourrait acheter chez vous, mais qui ne l’a pas encore fait.",
        blague: "Elle a bien le droit d’hésiter.",
      },
      {
        id: "relance",
        mot: "Relance",
        sens: "C’est le message que vous renvoyez à quelqu’un qui ne vous a pas répondu.",
        blague: "En général, il commence par «\u00a0je me permets de revenir vers vous\u00a0».",
      },
      {
        id: "concurrence",
        mot: "Concurrence",
        sens: "Ce sont les personnes qui vendent la même chose que vous, aux mêmes gens.",
        blague: "On peut aussi aller boire un café avec elles.",
      },
    ],
  },
  {
    titre: "Les mots pour vendre",
    mots: [
      {
        id: "tunnel-de-vente",
        mot: "Tunnel de vente",
        sens: "Ce sont les étapes entre le moment où quelqu’un vous découvre et celui où il achète\u00a0: il voit un post, il visite votre site, il commande.",
        blague: "Un tunnel, c’est sombre, et on a hâte d’en sortir.",
      },
      {
        id: "lead-magnet",
        mot: "Lead magnet",
        sens: "C’est un cadeau que vous offrez en échange d’une adresse e-mail\u00a0: un guide gratuit, par exemple.",
        blague:
          "En anglais, «\u00a0magnet\u00a0» veut dire aimant. Il irait très bien sur un frigo.",
      },
      {
        id: "lead",
        mot: "Lead",
        sens: "C’est une personne qui vous a laissé ses coordonnées parce que votre offre l’intéresse.",
        blague: "Elle a aussi un prénom.",
      },
      {
        id: "cta",
        mot: "CTA",
        sens: "C’est le bouton ou la phrase qui dit quoi faire ensuite\u00a0: «\u00a0Réserver\u00a0», «\u00a0S’inscrire\u00a0».",
        blague:
          "CTA, pour «\u00a0call to action\u00a0». On dirait un film avec des explosions, et c’est un bouton.",
      },
      {
        id: "taux-de-conversion",
        mot: "Taux de conversion",
        sens: "C’est le nombre de personnes qui achètent, sur cent qui visitent votre site. Si 2 achètent, il est de 2\u00a0%.",
        blague: "Personne n’a changé de religion.",
      },
      {
        id: "roi",
        mot: "ROI",
        sens: "C’est ce qu’une dépense vous rapporte. Vous payez 100\u00a0€ de publicité, vous vendez pour 300\u00a0€\u00a0: ça valait le coup.",
        blague: "C’est le seul roi qu’on vous demande de calculer.",
      },
      {
        id: "fomo",
        mot: "FOMO",
        sens: "C’est la peur de rater quelque chose, que certaines marques utilisent pour vous faire acheter vite.",
        blague: "«\u00a0Plus que deux places\u00a0!\u00a0» Les deux mêmes que le mois dernier.",
      },
      {
        id: "scalable",
        mot: "Scalable",
        sens: "Ça se dit d’une offre qu’on peut vendre à beaucoup plus de monde sans travailler beaucoup plus\u00a0: un livre numérique, par exemple.",
        blague: "On peut doubler une pâte à crêpes. Vos journées, non.",
      },
    ],
  },
  {
    titre: "Les mots d’Instagram et du web",
    mots: [
      {
        id: "algorithme",
        mot: "Algorithme",
        sens: "C’est le programme qui choisit les posts qu’Instagram montre à chaque personne.",
        blague: "C’est aussi lui qu’on accuse quand un post ne marche pas.",
      },
      {
        id: "trafic",
        mot: "Trafic",
        sens: "C’est le nombre de visites sur votre site.",
        blague: "Pour une fois, on est contente quand il y a des bouchons.",
      },
      {
        id: "portee",
        mot: "Portée",
        sens: "C’est le nombre de personnes qui ont vu votre post.",
        blague: "Même celles qui sont passées dessus en cherchant une recette de gratin.",
      },
      {
        id: "taux-d-engagement",
        mot: "Taux d’engagement",
        sens: "C’est la part des gens qui réagissent à votre post\u00a0: un j’aime, un commentaire, un partage.",
        blague: "Personne ne vous a demandée en mariage.",
      },
      {
        id: "viral",
        mot: "Viral",
        sens: "Ça se dit d’un post que les gens partagent tellement qu’il est vu par des milliers d’inconnus.",
        blague: "C’est le seul virus qu’on espère attraper.",
      },
      {
        id: "hashtag",
        mot: "Hashtag",
        sens: "C’est un mot précédé d’un #, qui indique le sujet d’un post\u00a0: #céramique, par exemple.",
        blague: "Avant, on appelait ça un dièse, et il vivait au téléphone.",
      },
      {
        id: "seo",
        mot: "SEO",
        sens: "C’est tout ce que vous faites pour que votre site apparaisse sur Google quand on cherche ce que vous vendez.",
        blague: "La page 2 de Google est un endroit très calme.",
      },
      {
        id: "newsletter",
        mot: "Newsletter",
        sens: "C’est un e-mail que vous envoyez régulièrement aux personnes qui se sont inscrites pour le recevoir.",
        blague:
          "En français, on pourrait dire «\u00a0des nouvelles\u00a0». Comme celles qu’on donne à sa grand-mère.",
      },
      {
        id: "community-manager",
        mot: "Community manager",
        sens: "C’est la personne qui publie sur les réseaux d’une marque et qui répond aux messages.",
        blague: "Vous travaillez seule\u00a0? Félicitations, c’est vous.",
      },
    ],
  },
  {
    titre: "Les mots pour parler de vous",
    mots: [
      {
        id: "persona",
        mot: "Persona",
        sens: "C’est le portrait d’une cliente imaginaire, qui vous aide à savoir à qui vous parlez.",
        blague: "Elle s’appelle Sophie, elle a 42 ans, elle aime le yoga et elle n’existe pas.",
      },
      {
        id: "personal-branding",
        mot: "Personal branding",
        sens: "C’est l’image que vous donnez de vous quand vous parlez de votre travail.",
        blague:
          "En anglais, «\u00a0branding\u00a0» désignait le marquage des vaches au fer rouge. Ici, ça fait moins mal.",
      },
      {
        id: "positionnement",
        mot: "Positionnement",
        sens: "C’est ce qui fait qu’on vient chez vous plutôt que chez quelqu’un d’autre.",
        blague: "Et on peut le trouver assise.",
      },
      {
        id: "niche",
        mot: "Niche",
        sens: "C’est un public très précis\u00a0: par exemple, les couples qui se marient à la montagne.",
        blague: "Le chien n’est pas fourni.",
      },
      {
        id: "storytelling",
        mot: "Storytelling",
        sens: "C’est raconter une histoire pour parler de votre travail, au lieu de faire une liste d’arguments.",
        blague: "Votre grand-père le faisait très bien, sans savoir que ça s’appelait comme ça.",
      },
      {
        id: "moodboard",
        mot: "Moodboard",
        sens: "C’est une planche d’images qui montre l’ambiance que vous voulez donner à votre marque.",
        blague: "Du découpage et du collage, comme en maternelle. Sauf que c’est mon métier.",
      },
      {
        id: "ligne-editoriale",
        mot: "Ligne éditoriale",
        sens: "Ce sont les sujets dont vous parlez, et la façon dont vous en parlez.",
        blague: "Elle évite de se demander «\u00a0je poste quoi\u00a0?\u00a0» tous les matins.",
      },
    ],
  },
  {
    titre: "Les mots de réunion",
    mots: [
      {
        id: "disruptif",
        mot: "Disruptif",
        sens: "Ça se dit d’une idée qui change vraiment les habitudes de tout un secteur.",
        blague: "En réunion, ça se dit aussi d’un bouton qu’on a changé de couleur.",
      },
      {
        id: "growth-hacking",
        mot: "Growth hacking",
        sens: "Ce sont des astuces pour gagner beaucoup de clients, vite et sans dépenser beaucoup.",
        blague: "Jack et le haricot magique, version start-up.",
      },
      {
        id: "benchmark",
        mot: "Benchmark",
        sens: "C’est regarder ce que font les autres dans votre secteur, et le comparer.",
        blague: "En gros, espionner ses voisins, avec un tableau Excel.",
      },
      {
        id: "audit",
        mot: "Audit",
        sens: "C’est l’état des lieux de votre communication\u00a0: ce qui marche, ce qui ne marche pas.",
        blague: "Comme un contrôle technique, sans le garage.",
      },
      {
        id: "greenwashing",
        mot: "Greenwashing",
        sens: "C’est quand une entreprise se dit plus écologique qu’elle ne l’est vraiment.",
        blague: "Par exemple, dessiner une feuille verte sur une bouteille en plastique.",
      },
    ],
  },
];

export const MOTS: Mot[] = FAMILLES.flatMap((famille) => famille.mots);
export const PREMIER_MOT: Mot = MOTS.find((m) => m.id === "tunnel-de-vente") ?? MOTS[0];
