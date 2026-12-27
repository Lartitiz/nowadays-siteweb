import { useEffect, useRef, type CSSProperties } from "react";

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

const MEDIAS = ["L’ADN", "Le Bonbon", "Maddyness", "e-marketing.fr"];

// Les cartes en éventail du haut de l'accueil : projets, chiffres et presse.
// Sur téléphone et tablette, l'éventail devient une rangée qu'on fait glisser,
// centrée au départ sur la carte presse.
export function Eventail() {
  const rangee = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const r = rangee.current;
    if (r) r.scrollLeft = (r.scrollWidth - r.clientWidth) / 2;
  }, []);

  return (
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
                {MEDIAS.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </p>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
