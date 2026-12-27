import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { MOIS, PLAN } from "@/components/accueil/plan";

type Page = { src: string; alt: string; taille: [number, number] };
/** Ce qui s'ouvre dans la fenêtre : des pages à tourner, ou un seul contenu. */
type Fenetre = { titre: string; pages: Page[] } | { titre: string; contenu: ReactNode };
type Exemple = {
  nom: string;
  qui: string;
  action: string;
  visuel: ReactNode;
} & (
  | { fenetre: Fenetre }
  | { site: string }
  | { etude: "/etudes/sea-shepherd" | "/etudes/emmaus-defi" }
  | { etude: "/etudes/atelier-des-lunettes" | "/etudes/clip-it" | "/etudes/ensad" }
  | { ancre: string }
);

const carre = (src: string, alt: string): Page => ({ src, alt, taille: [400, 500] });
const planche = (src: string, alt: string): Page => ({ src, alt, taille: [596, 336] });

const CARROUSEL: Page[] = [
  carre("/da-2026/ensemble/cyn1.png", "Je sais ce que ça fait de ne pas être crue."),
  carre(
    "/da-2026/ensemble/cyn6.png",
    "Des mamans à qui on répond que ça va passer, j’en croise beaucoup.",
  ),
  carre(
    "/da-2026/ensemble/cyn7.png",
    "Elles finissent par se taire, en se disant que ce sont elles qui exagèrent.",
  ),
  carre(
    "/da-2026/ensemble/cyn8.png",
    "Portrait de Cindy. C’est pour ça que je fais ce que je fais.",
  ),
  carre(
    "/da-2026/ensemble/cyn9.png",
    "J’accompagne les mamans après la naissance, chez elles, autour de Treillières.",
  ),
  carre("/da-2026/ensemble/cyn10.png", "Je viens, je m’assois, et j’écoute ce que tu vis."),
  carre(
    "/da-2026/ensemble/cyn11.png",
    "Si tu as l’impression de parler sans être entendue, tu peux m’écrire.",
  ),
];
const COMMUNIQUES: Page[] = [
  {
    src: "/da-2026/ensemble/cpens.png",
    alt: "Communiqué d’ENSCO pour le lancement d’un coussin de méditation",
    taille: [375, 531],
  },
  {
    src: "/da-2026/ensemble/cpcawa.png",
    alt: "Communiqué d’Old Soul Finds, l’upcycling version VHS",
    taille: [376, 532],
  },
];
const CHARTE: Fenetre = {
  titre: "La charte de Lumilace, créateur de luminaires",
  pages: [
    planche("/da-2026/ensemble/lum1.png", "Couverture de la charte de Lumilace"),
    planche("/da-2026/ensemble/lum9.png", "Les cinq couleurs de Lumilace"),
    planche(
      "/da-2026/ensemble/lum5.png",
      "La direction photo, avec les ombres et le geste à l’atelier",
    ),
    planche("/da-2026/ensemble/lum6.png", "Le logo sur fond clair et sur fond foncé"),
    planche("/da-2026/ensemble/lum10.png", "Les proportions entre les couleurs"),
  ],
};

function Photo({ src, taille }: { src: string; taille: [number, number] }) {
  return (
    <span className="visuel photo">
      <img src={src} width={taille[0]} height={taille[1]} alt="" loading="lazy" />
    </span>
  );
}

function Ecran({ src, taille }: { src: string; taille: [number, number] }) {
  return (
    <span className="visuel ecran">
      <img src={src} width={taille[0]} height={taille[1]} alt="" loading="lazy" />
    </span>
  );
}

function Pages({ pages }: { pages: Page[] }) {
  return (
    <span className="visuel pages">
      {pages.slice(0, 3).map(({ src, taille }) => (
        <img key={src} src={src} width={taille[0]} height={taille[1]} alt="" loading="lazy" />
      ))}
    </span>
  );
}

/** Le plan de com' de l'accueil, en petit dans la bande et en grand une fois ouvert. */
function Calendrier() {
  return (
    <span className="visuel calendrier">
      <span aria-hidden="true">
        <span />
        <span className="piste mois">
          {MOIS.map((mois) => (
            <i key={mois}>{mois}</i>
          ))}
        </span>
      </span>
      {PLAN.map(({ canal, messages }) => (
        <span key={canal}>
          <span>{canal}</span>
          <span className="piste">
            {messages.map(({ texte, de, a }) => (
              <i key={texte} style={{ gridColumn: `${de} / ${a}` }}>
                {texte}
              </i>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

// Uniquement des réalisations et des résultats déjà publiés ailleurs sur le site.
const MISSIONS: { nom: string; texte: string; exemples: Exemple[] }[] = [
  {
    nom: "La stratégie",
    texte:
      "Je pars de votre objectif, une salle à remplir ou des dons à réunir, et je remonte jusqu’au nombre de personnes à toucher sur chaque canal.",
    exemples: [
      {
        nom: "Un plan de com’",
        qui: "Six mois d’un coup d’œil, avec quoi dire, où et à quel moment. Celui-ci est un exemple.",
        action: "Voir le plan en grand",
        visuel: <Calendrier />,
        fenetre: { titre: "Un plan de com’ sur six mois (exemple)", contenu: <Calendrier /> },
      },
      {
        nom: "Une campagne de dons",
        qui: "Sea Shepherd, une campagne en quatre actes, menée avec Racines de Demain.",
        action: "Voir comment on s’y est pris",
        visuel: <Photo src="/da-2026/accueil/zsea.jpeg" taille={[1000, 667]} />,
        etude: "/etudes/sea-shepherd",
      },
    ],
  },
  {
    nom: "Les réseaux et l’influence",
    texte:
      "J’écris, je mets en page et je publie. Je cherche aussi les créateurs et créatrices qui ont une vraie raison de parler de vous.",
    exemples: [
      {
        nom: "Un carrousel",
        qui: "La Voix Naissante, le compte de Cindy.",
        action: "Faire défiler le carrousel",
        visuel: <Pages pages={CARROUSEL} />,
        fenetre: { titre: "Un carrousel pour La Voix Naissante", pages: CARROUSEL },
      },
      {
        nom: "Une campagne d’influence",
        qui: "Clip It, un jeu en plastique recyclé. 50 micro-influenceur·ses choisi·es.",
        action: "Lire l’étude de cas",
        visuel: <Photo src="/da-2026/accueil/zclip.jpeg" taille={[768, 409]} />,
        etude: "/etudes/clip-it",
      },
      {
        nom: "Un atelier avec l’équipe",
        qui: "Emmaüs Défi, une demi-journée pour apprendre à se raconter sur les réseaux.",
        action: "Lire l’étude de cas",
        visuel: <Photo src="/da-2026/accueil/zemmaus.jpeg" taille={[768, 512]} />,
        etude: "/etudes/emmaus-defi",
      },
    ],
  },
  {
    nom: "Le site et Google",
    texte:
      "Je réécris vos pages pour qu’on comprenne ce que vous faites, et pour qu’on vous trouve quand on cherche ce que vous proposez.",
    exemples: [
      {
        nom: "Un site",
        qui: "OmFlowHer, le site de Nora Raya.",
        action: "Visiter le site",
        visuel: <Ecran src="/da-2026/ensemble/OmFlowHer.jpg" taille={[1567, 780]} />,
        site: "https://omflowher.com/",
      },
      {
        nom: "Une page d’accueil",
        qui: "Tana Kim, art et mode.",
        action: "Visiter le site",
        visuel: <Ecran src="/da-2026/ensemble/Tana.jpg" taille={[1660, 780]} />,
        site: "https://tanakim.fr/",
      },
      {
        nom: "La première page de Google",
        qui: "L’Atelier des Lunettes, quand on cherchait «\u00a0lunette paris\u00a0».",
        action: "Lire l’étude de cas",
        visuel: <Photo src="/da-2026/accueil/zlunettes.jpeg" taille={[768, 512]} />,
        etude: "/etudes/atelier-des-lunettes",
      },
    ],
  },
  {
    nom: "Les newsletters",
    texte: "J’écris vos lettres, je prépare les emails de bienvenue et je programme les envois.",
    exemples: [
      {
        nom: "Une lettre et sa page d’inscription",
        qui: "Retrouver ta boussole, la lettre de Nora Raya.",
        action: "Voir la page",
        visuel: <Ecran src="/da-2026/ensemble/Boussole.jpg" taille={[1567, 780]} />,
        site: "https://omflowher.com/lettres/",
      },
      {
        nom: "Et la mienne",
        qui: "La Voix Off, déjà plus de 2\u00a0800 projets abonnés.",
        action: "En lire un extrait",
        visuel: (
          <span className="visuel mots">
            La
            <br />
            Voix Off
          </span>
        ),
        ancre: "voix-off",
      },
    ],
  },
  {
    nom: "La presse et les événements",
    texte:
      "Je trouve l’angle, j’écris aux journalistes et je prépare la communication de votre festival, de votre expo ou de votre lancement.",
    exemples: [
      {
        nom: "Des communiqués",
        qui: "ENSCO et Old Soul Finds, deux maquettes.",
        action: "Lire les communiqués",
        visuel: <Pages pages={COMMUNIQUES} />,
        fenetre: { titre: "Deux maquettes de communiqué", pages: COMMUNIQUES },
      },
      {
        nom: "Une expo dans la presse",
        qui: "L’École des Arts Décoratifs, pour une exposition de Gérard Baudoin.",
        action: "Lire l’étude de cas",
        visuel: (
          <span className="visuel mots petits">
            Le Parisien
            <br />
            Télérama
            <br />
            Connaissance des Arts
          </span>
        ),
        etude: "/etudes/ensad",
      },
    ],
  },
];

function Carte({ exemple, ouvrir }: { exemple: Exemple; ouvrir: (fenetre: Fenetre) => void }) {
  const { nom, qui, action, visuel } = exemple;
  const externe = "site" in exemple;
  const contenu = (
    <>
      <span aria-hidden="true">{visuel}</span>
      <strong>{nom}</strong>
      <span className="qui">{qui}</span>
      <span className="action">
        {action}
        {externe && " ↗"}
      </span>
    </>
  );
  if ("site" in exemple) {
    return (
      <a href={exemple.site} target="_blank" rel="noopener">
        {contenu}
      </a>
    );
  }
  if ("etude" in exemple) return <Link to={exemple.etude}>{contenu}</Link>;
  if ("ancre" in exemple) {
    return (
      <Link to="/" hash={exemple.ancre}>
        {contenu}
      </Link>
    );
  }
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => ouvrir(exemple.fenetre)}>
      {contenu}
    </button>
  );
}

/** Ce que je prends en charge : chaque bande s'ouvre sur des exemples. */
export function Missions() {
  const [ouverte, setOuverte] = useState<Fenetre | null>(null);
  const [page, setPage] = useState(0);
  const dialogue = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (ouverte) dialogue.current?.showModal();
  }, [ouverte]);

  const ouvrir = (fenetre: Fenetre) => {
    setPage(0);
    setOuverte(fenetre);
  };
  const pages = ouverte && "pages" in ouverte ? ouverte.pages : [];
  const vue = pages[page];
  const tourner = (pas: number) => setPage((p) => (p + pas + pages.length) % pages.length);

  function surTouche(e: KeyboardEvent) {
    if (!vue || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    e.preventDefault();
    tourner(e.key === "ArrowRight" ? 1 : -1);
  }

  return (
    <section className="missions" aria-labelledby="missions">
      <div className="wrap tete">
        <h2 id="missions">
          Vous me confiez tout, <em>ou juste un morceau.</em>
        </h2>
        <p>
          Ça peut être une campagne de quelques semaines ou la communication d’une année entière. On
          choisit le périmètre ensemble, puis je m’en occupe de A à Z. Ouvrez une ligne pour voir ce
          que ça donne.
        </p>
      </div>
      <ul>
        {MISSIONS.map(({ nom, texte, exemples }, i) => (
          <li key={nom}>
            {/* La première est ouverte : on comprend que les autres s'ouvrent aussi. */}
            <details className="fibre" open={i === 0}>
              <summary>
                <h3>{nom}</h3>
                <span>
                  {texte}
                  <span className="bascule">
                    <span className="ouvrir">Voir des exemples</span>
                    <span className="fermer">Refermer</span>
                  </span>
                </span>
              </summary>
              <ul className={exemples.length === 2 ? "exemples deux" : "exemples"}>
                {exemples.map((exemple) => (
                  <li key={exemple.nom}>
                    <Carte exemple={exemple} ouvrir={ouvrir} />
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ul>
      <p className="wrap apart">
        La création d’un site web et l’identité visuelle se font sur devis à part.{" "}
        <button type="button" aria-haspopup="dialog" onClick={() => ouvrir(CHARTE)}>
          Feuilleter une charte graphique
        </button>
      </p>

      <dialog
        ref={dialogue}
        aria-labelledby="exemple-ouvert"
        onClose={() => setOuverte(null)}
        onKeyDown={surTouche}
        onClick={(e) => {
          // Seul un clic sur le voile a le dialogue lui-même pour cible.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {ouverte && (
          <div className="vue">
            <div className="barre">
              <p id="exemple-ouvert">{ouverte.titre}</p>
              <button type="button" onClick={() => dialogue.current?.close()}>
                Fermer
              </button>
            </div>
            {"contenu" in ouverte && ouverte.contenu}
            {vue && (
              <>
                <img
                  src={vue.src}
                  width={vue.taille[0]}
                  height={vue.taille[1]}
                  alt={vue.alt}
                  className={vue.taille[0] > vue.taille[1] ? "large" : undefined}
                />
                <div className="barre">
                  <button type="button" onClick={() => tourner(-1)}>
                    Précédente
                  </button>
                  <output aria-live="polite">
                    {page + 1} sur {pages.length}
                  </output>
                  <button type="button" onClick={() => tourner(1)}>
                    Suivante
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
