// Les dix cartes de /piocher, une par lettre de « Débloquez! ». Le lien d'une carte
// est /piocher#<slug> : ne pas changer un slug, il a pu être envoyé.

export const MOT = [..."Débloquez!"];

export type Carte = {
  slug: string;
  /** Sur quoi on bloque : le grand titre de la carte. */
  blocage: string;
  nom: string;
  idee: string;
  essai: string;
  apres: string;
};

export const CARTES: Carte[] = [
  {
    slug: "la-dictee",
    blocage: "Vous ne savez pas quoi poster",
    nom: "La Dictée",
    idee: "On trouve ses histoires quand quelqu'un nous pose une question.",
    essai:
      "Répondez à voix haute à la dernière question qu'on vous a posée sur votre travail, avec la dictée du téléphone.",
    apres: "Votre réponse, c'est le texte du post. La question devient la première phrase.",
  },
  {
    slug: "l-avis",
    blocage: "Vos posts ressemblent à ceux des autres",
    nom: "L'Avis",
    idee: "Des astuces, on en trouve partout. Ce que vous pensez de votre métier, il n'y a que vous qui pouvez le dire.",
    essai: "Finissez la phrase « Dans mon métier, je ne ferai jamais… »",
    apres: "C'est le début de votre post. Racontez ensuite pourquoi, avec un exemple vécu.",
  },
  {
    slug: "la-scene",
    blocage: "Vous n'arrivez pas à raconter une histoire",
    nom: "La Scène",
    idee: "Un moment précis touche plus qu'une grande idée, et on comprend ce que vous faites sans que vous l'expliquiez.",
    essai:
      "Notez un moment de votre semaine : où vous étiez, ce qui s'est passé, ce qui s'est dit.",
    apres:
      "Ouvrez votre post ou votre e-mail avec cette scène, puis dites ce qu'elle vous a appris sur votre métier.",
  },
  {
    slug: "le-rate",
    blocage: "Vous n'osez pas vous montrer",
    nom: "Le Raté",
    idee: "Un raté raconté avec humour, ça vous ressemble, et personne ne peut le copier.",
    essai: "Retrouvez une photo de vous au travail que vous alliez supprimer.",
    apres:
      "Envoyez-la d'abord à un·e proche, avec une phrase sur ce qui s'est passé juste avant. Si ça fait sourire, mettez-la en story avec la même phrase.",
  },
  {
    slug: "les-presentations",
    blocage: "Vous ne savez pas comment vous présenter",
    nom: "Les Présentations",
    idee: "Des gens vous découvrent tout le temps. On peut redire qui on est tous les quatre ou cinq mois.",
    essai: "Dites à voix haute ce que vous faites, pour qui et pourquoi, comme à un dîner.",
    apres: "Gardez une phrase pour votre bio, et le reste pour un post de présentation.",
  },
  {
    slug: "le-brouillon",
    blocage: "Vous n'arrivez pas à publier",
    nom: "Le Brouillon",
    idee: "Mieux vaut fait que parfait.",
    essai:
      "Reprenez un brouillon qui attend et corrigez seulement ce qui empêche de le comprendre.",
    apres: "Relisez-le une fois à voix haute, puis publiez-le comme il est.",
  },
  {
    slug: "le-regard-exterieur",
    blocage: "Vous ne savez plus si votre site est clair",
    nom: "Le Regard extérieur",
    idee: "À force de relire sa page, on ne voit plus ce qui manque.",
    essai:
      "Montrez votre page d'accueil à quelqu'un qui ne connaît pas votre travail et demandez-lui ce que vous vendez.",
    apres:
      "Si la réponse est floue, expliquez-lui de vive voix ce que vous faites. La phrase qu'elle comprend devient le titre du haut.",
  },
  {
    slug: "leurs-mots",
    blocage: "Vous ne trouvez pas les mots pour votre offre",
    nom: "Leurs mots",
    idee: "Vos client·es disent souvent mieux que vous ce que vous leur apportez.",
    essai: "Recopiez trois phrases reçues par message ou par e-mail.",
    apres:
      "Reprenez leurs mots dans la description de votre offre. Pour citer une phrase entière, demandez d'abord l'accord.",
  },
  {
    slug: "le-cafe",
    blocage: "Vous parlez dans le vide",
    nom: "Le Café",
    idee: "C'est en vrai que la confiance se crée le plus.",
    essai:
      "Envoyez un message à une personne dont vous aimez le travail, pour lui proposer un café.",
    apres:
      "Demandez-lui à qui elle parlerait de vous, et avec quels mots. Vous saurez à qui adresser votre prochain post, et comment lui parler.",
  },
  {
    slug: "la-pause",
    blocage: "Vous n'avez pas le temps",
    nom: "La Pause",
    idee: "La communication prend du temps, et ne pas aller vite n'est pas un échec.",
    essai: "Notez trois choses déjà faites ce mois-ci pour votre communication, même petites.",
    apres:
      "Choisissez celle qui vous a pris le moins de temps, refaites-la la semaine prochaine, et fermez l'ordinateur.",
  },
];
