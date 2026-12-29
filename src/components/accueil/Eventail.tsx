import { useEffect, useRef, type CSSProperties } from "react";
import { ScriptOnce } from "@tanstack/react-router";

type Carte =
  | { genre: "photo"; nom: string; image: string }
  | { genre: "chiffre"; chiffre: string; texte: string; envie: string }
  | { genre: "presse" };

const CARTES: Carte[] = [
  { genre: "photo", nom: "Emmaüs Défi", image: "emmaus-defi" },
  {
    genre: "chiffre",
    chiffre: "+10\u00a0000",
    texte: "signatures pour L214 et 500\u00a0000 vues",
    envie: "de s’engager.",
  },
  { genre: "photo", nom: "L214", image: "l214" },
  { genre: "presse" },
  { genre: "photo", nom: "Napperon", image: "napperon" },
  { genre: "chiffre", chiffre: "+150", texte: "projets accompagnés", envie: "tout court." },
  { genre: "photo", nom: "Okahina Wave", image: "okahina-wave" },
];

const MEDIAS: { nom: string; href?: string }[] = [
  {
    nom: "L’ADN",
    href: "https://www.ladn.eu/adn-business/experts-metiers/marketing/marketing-strategique/future-of-influence/comment-reussir-programme-dambassadeurs-marque/",
  },
  {
    nom: "Le Bonbon",
    href: "https://www.lebonbon.fr/paris/loisirs/marche-ecolo-nowadays-market-jardin-21/",
  },
  // Adresse de l'article à retrouver : le nom reste du texte en attendant.
  { nom: "Maddyness" },
  {
    nom: "e-marketing.fr",
    href: "https://www.e-marketing.fr/Thematique/academie-1078/webreportage-10162/Laetitia-Mattioli-Fondatrice-nowadays-Agency-330712.htm",
  },
];

// Les cartes en éventail du haut de l'accueil : projets, chiffres et presse.
// Sur téléphone et tablette, l'éventail devient une rangée qu'on fait glisser,
// centrée au départ sur la carte presse. Le petit script la centre avant le premier
// affichage ; l'effet s'en charge quand on arrive depuis une autre page du site.
const CENTRER =
  'var r=document.querySelector(".eventail");if(r)r.scrollLeft=(r.scrollWidth-r.clientWidth)/2';

export function Eventail() {
  const rangee = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const r = rangee.current;
    if (r) r.scrollLeft = (r.scrollWidth - r.clientWidth) / 2;
  }, []);

  return (
    <>
      <ul
        ref={rangee}
        className="eventail"
        tabIndex={0}
        aria-label="Quelques projets, leurs résultats et la presse"
      >
        {CARTES.map((c, i) => (
          <li
            key={i}
            className={`carte-${c.genre}`}
            style={{ "--d": i - 3, "--s": i % 2 ? 1 : -1 } as CSSProperties}
          >
            {c.genre === "photo" && (
              <>
                <img
                  src={`/da-2026/accueil/cartes/${c.image}.webp`}
                  width={580}
                  height={725}
                  alt=""
                  draggable={false}
                  // Les deux cartes des bords sont hors de l'écran sur téléphone.
                  loading={Math.abs(i - 3) > 1 ? "lazy" : undefined}
                />
                <span className="nom">{c.nom}</span>
              </>
            )}
            {c.genre === "chiffre" && (
              <>
                <p className="chiffre">{c.chiffre}</p>
                <p className="detail">{c.texte}</p>
                <p className="envie">
                  Donner envie <em>{c.envie}</em>
                </p>
              </>
            )}
            {c.genre === "presse" && (
              <>
                <p className="titre-presse">
                  La presse <em>en parle.</em>
                </p>
                <p className="medias">
                  {MEDIAS.map(({ nom, href }) =>
                    href ? (
                      <a key={nom} href={href} aria-label={`Lire l’article de ${nom}`}>
                        {nom}
                      </a>
                    ) : (
                      <span key={nom}>{nom}</span>
                    ),
                  )}
                </p>
              </>
            )}
          </li>
        ))}
      </ul>
      <ScriptOnce>{CENTRER}</ScriptOnce>
    </>
  );
}
