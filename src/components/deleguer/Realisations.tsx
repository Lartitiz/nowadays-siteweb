import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type Page = { src: string; alt: string; taille: [number, number] };
type Realisation = {
  nom: string;
  qui: string;
  action: string;
  pages: Page[];
  /** Une adresse ouvre le site ; sans elle, on feuillette les pages ici. */
  vers?: string;
};

const carre = (src: string, alt: string): Page => ({ src, alt, taille: [400, 500] });
const planche = (src: string, alt: string): Page => ({ src, alt, taille: [596, 336] });

// Uniquement des réalisations déjà publiées sur la page « Faire ensemble ».
const REALISATIONS: Realisation[] = [
  {
    nom: "Un site",
    qui: "OmFlowHer, le site de Nora Raya",
    action: "Visiter le site",
    vers: "https://omflowher.com/",
    pages: [
      {
        src: "/da-2026/ensemble/OmFlowHer.jpg",
        alt: "L’accueil du site OmFlowHer",
        taille: [1567, 780],
      },
    ],
  },
  {
    nom: "Un carrousel",
    qui: "La Voix Naissante, le compte de Cindy",
    action: "Faire défiler le carrousel",
    pages: [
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
    ],
  },
  {
    nom: "Une newsletter",
    qui: "Retrouver ta boussole, la lettre de Nora Raya",
    action: "Voir la page d’inscription",
    vers: "https://omflowher.com/lettres/",
    pages: [
      {
        src: "/da-2026/ensemble/Boussole.jpg",
        alt: "La page de la lettre Retrouver ta boussole",
        taille: [1567, 780],
      },
    ],
  },
  {
    nom: "Un communiqué",
    qui: "ENSCO et Old Soul Finds, deux maquettes",
    action: "Lire les communiqués",
    pages: [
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
    ],
  },
  {
    nom: "Une charte",
    qui: "Lumilace, créateur de luminaires",
    action: "Feuilleter la charte",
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
  },
  {
    nom: "Une page d’accueil",
    qui: "Tana Kim, art et mode",
    action: "Visiter le site",
    vers: "https://tanakim.fr/",
    pages: [
      {
        src: "/da-2026/ensemble/Tana.jpg",
        alt: "L’accueil du site de Tana Kim",
        taille: [1660, 780],
      },
    ],
  },
];

function Apercu({ pages, ecran }: { pages: Page[]; ecran: boolean }) {
  return (
    <span className={ecran ? "apercu ecran" : "apercu pages"} aria-hidden="true">
      {pages.slice(0, 3).map(({ src, taille }) => (
        <img key={src} src={src} width={taille[0]} height={taille[1]} alt="" loading="lazy" />
      ))}
    </span>
  );
}

/** Des exemples à ouvrir : les sites dans un nouvel onglet, le reste sur place. */
export function Realisations() {
  const [ouverte, setOuverte] = useState<Realisation | null>(null);
  const [page, setPage] = useState(0);
  const dialogue = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (ouverte) dialogue.current?.showModal();
  }, [ouverte]);

  const total = ouverte?.pages.length ?? 1;
  const vue = ouverte?.pages[page];
  const tourner = (pas: number) => setPage((p) => (p + pas + total) % total);

  function surTouche(e: KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    tourner(e.key === "ArrowRight" ? 1 : -1);
  }

  return (
    <section className="wrap realisations" aria-labelledby="realisations">
      <div className="tete">
        <h2 id="realisations">
          Vous pouvez <em>tout ouvrir.</em>
        </h2>
        <p>
          Voici à quoi ça ressemble une fois fait. Ces exemples viennent de personnes que
          j’accompagne en binôme. Entrez dans les sites, tournez les pages.
        </p>
      </div>
      <ul>
        {REALISATIONS.map((r) => {
          const contenu = (
            <>
              <strong>{r.nom}</strong>
              <span className="qui">{r.qui}</span>
              <span className="action">
                {r.action}
                {r.vers && " ↗"}
              </span>
              <Apercu pages={r.pages} ecran={Boolean(r.vers)} />
            </>
          );
          return (
            <li key={r.nom}>
              {r.vers ? (
                <a href={r.vers} target="_blank" rel="noopener">
                  {contenu}
                </a>
              ) : (
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => {
                    setPage(0);
                    setOuverte(r);
                  }}
                >
                  {contenu}
                </button>
              )}
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogue}
        aria-labelledby="realisation-ouverte"
        onClose={() => setOuverte(null)}
        onKeyDown={surTouche}
        onClick={(e) => {
          // Seul un clic sur le voile a le dialogue lui-même pour cible.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {ouverte && vue && (
          <div className="vue">
            <div className="barre">
              <p id="realisation-ouverte">{ouverte.qui}</p>
              <button type="button" onClick={() => dialogue.current?.close()}>
                Fermer
              </button>
            </div>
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
                {page + 1} sur {total}
              </output>
              <button type="button" onClick={() => tourner(1)}>
                Suivante
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
