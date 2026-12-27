import type { ReactNode } from "react";

/*
 * Les 28 projets de la galerie, dans l'ordre d'affichage.
 *
 * - `etude` : la page d'étude de cas ; sans elle, la vignette ouvre une fiche.
 * - `cadrage` : object-position (ou object-contain) quand le centre ne va pas.
 * - `fiche` : le texte de la fiche ; sans lui, elle montre la photo seule.
 * - `image` : un fichier de public/da-2026/accueil/, ou une zone découpée dans
 *   une planche qui réunit plusieurs projets (culture.webp, mode.webp).
 */
type Extrait = { planche: string; width: number; height: number; viewBox: string };

const culture = (viewBox: string): Extrait => ({
  planche: "culture.webp",
  width: 2016,
  height: 834,
  viewBox,
});
const mode = (viewBox: string): Extrait => ({
  planche: "mode.webp",
  width: 2048,
  height: 603,
  viewBox,
});

export type Projet = {
  nom: string;
  info: string;
  image: string | Extrait;
  cadrage?: string;
  entier?: boolean;
  fiche?: ReactNode;
  /** Fiche complète, avec un résultat : le carrousel propose alors de l'ouvrir. */
  recit?: boolean;
  etude?:
    | "/etudes/ensad"
    | "/etudes/l214"
    | "/etudes/sea-shepherd"
    | "/etudes/atelier-des-lunettes"
    | "/etudes/emmaus-defi"
    | "/etudes/okahina-wave"
    | "/etudes/clip-it";
};

function fiche(nom: string, info: string, texte: string) {
  return (
    <>
      <h3>{nom}</h3>
      <span>{info}</span>
      <p>{texte}</p>
    </>
  );
}

export const PROJETS: Projet[] = [
  {
    nom: "École des Arts Décoratifs",
    info: "Exposition",
    image: "zarts.jpeg",
    cadrage: "70% 50%",
    etude: "/etudes/ensad",
  },
  { nom: "Olympe4000", info: "DJ", image: culture("1183 179 347 466") },
  { nom: "Yes We Camp", info: "Lieux culturels et solidaires", image: culture("1566 179 346 466") },
  { nom: "Sophie Brillouet", info: "Sculpture de coquillages", image: "zsophie.jpeg" },
  {
    nom: "Péline",
    info: "Coach sportive · Academy",
    image: "zpeline.jpeg",
    recit: true,
    fiche: (
      <>
        <div>
          <span>Péline · Academy</span>
          <h3>Comment reconnaître la coach qui comprend ce que je vis&nbsp;?</h3>
          <p>
            Avec Péline, on a repris son positionnement, son offre et ses contenus pour expliquer
            comment elle accompagne les femmes concernées par le syndrome des ovaires polykystiques.
          </p>
        </div>
        <div className="outcome">
          <em>Dès le 2e mois,</em> ses nouvelles clientes avaient couvert le coût de
          l’accompagnement.
        </div>
      </>
    ),
  },
  {
    nom: "L214",
    info: "Défense des animaux",
    image: "zl214.jpeg",
    cadrage: "62% center",
    etude: "/etudes/l214",
  },
  { nom: "Atelier Tiket", info: "Mode durable", image: "ztiket.jpeg" },
  {
    nom: "Sea Shepherd × Racines de Demain",
    info: "Campagne de dons",
    image: "zsea.jpeg",
    etude: "/etudes/sea-shepherd",
  },
  {
    nom: "Napperon",
    info: "Lingerie upcyclée",
    image: "znap.jpeg",
    fiche: fiche(
      "Napperon",
      "Lingerie upcyclée",
      "On a posé les fondations de la marque, du positionnement à la stratégie de communication.",
    ),
  },
  {
    nom: "L’Atelier des Lunettes",
    info: "Optique",
    image: "zlunettes.jpeg",
    etude: "/etudes/atelier-des-lunettes",
  },
  {
    nom: "La Prochaine Aire",
    info: "Tiers-lieu culturel",
    image: "zaire.jpeg",
    fiche: fiche(
      "La Prochaine Aire",
      "Tiers-lieu culturel",
      "J’ai cofondé ce lieu de rencontres dans l’Yonne, au bord du canal.",
    ),
  },
  {
    nom: "Emmaüs Défi",
    info: "Insertion professionnelle",
    image: "zemmaus.jpeg",
    etude: "/etudes/emmaus-defi",
  },
  { nom: "Okahina Wave", info: "Surf", image: "zwave.jpeg", etude: "/etudes/okahina-wave" },
  { nom: "Inti Personal Shopper", info: "Conseil en style", image: "inti-personal-shopper.jpeg" },
  { nom: "Amey", info: "Enceintes acoustiques", image: culture("39 179 347 466") },
  { nom: "We Slow", info: "Tourisme durable", image: "zweslow.jpeg", entier: true },
  { nom: "File ton cuir", info: "Sculpture sur cuir", image: mode("1639 41 368 446") },
  { nom: "Hopla Studio", info: "Design culinaire", image: "zhopla.jpeg", entier: true },
  {
    nom: "L’école des femmes de Massoba",
    info: "Accompagnement sur mesure",
    image: "ecole-massoba.jpeg",
    cadrage: "45% center",
  },
  { nom: "Comme un ruban d’étoile", info: "Bijoux en fil d’argent", image: "zetoile.jpeg" },
  // Photo d'illustration : Kiko Camaclang, Unsplash,
  // https://unsplash.com/photos/q58p3oxqY0Q
  {
    nom: "La Slow Fashionitude",
    info: "Mode responsable",
    image: "slow-fashionitude.jpg",
    cadrage: "55% center",
  },
  { nom: "Study & Co", info: "Accueil des étudiant·es", image: "zstudy.jpeg" },
  { nom: "Clip It", info: "Jeu de construction", image: "zclip.jpeg", etude: "/etudes/clip-it" },
  { nom: "Mazeh Paris", info: "Mode upcyclée", image: "zmazeh.jpeg", cadrage: "12% center" },
  {
    nom: "Decathlon × Quechua",
    info: "Économie circulaire",
    image: "zdecathlon.jpeg",
    fiche: fiche(
      "Decathlon × Quechua",
      "Économie circulaire",
      "Comment expliquer qu’on peut aussi louer, faire réparer ou acheter d’occasion ? On a construit une campagne autour de ces usages.",
    ),
  },
  { nom: "Maison Mourcel", info: "Mode upcyclée", image: mode("25 41 369 446") },
  {
    nom: "Collectif P2Z",
    info: "Festivals pluridisciplinaires",
    image: culture("422 179 346 465"),
  },
  {
    nom: "Boom Boom Dance",
    info: "Danse avec bébé",
    image: "zdance.jpeg",
    cadrage: "57% center",
    fiche: fiche(
      "Boom Boom Dance",
      "Danse avec bébé",
      "On a travaillé la manière de raconter les cours de danse avec bébé après la naissance, jusque dans les contenus publiés.",
    ),
  },
];
