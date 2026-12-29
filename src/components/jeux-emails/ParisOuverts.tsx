import { useCallback, useEffect, useRef, useState } from "react";
import { typo } from "@/components/da-2026/Briques";

const POSTS = [
  {
    ancre: "annonce",
    nom: "L’annonce",
    texte: "La vidéo officielle, bien léchée.",
    miser: "Miser sur l’annonce",
    alt: "La vidéo d’annonce : un homme et un yéti devant une boîte à chaussures",
    lien: "https://www.instagram.com/p/DdtuzliMxl6/",
    jaime: 67000,
  },
  {
    ancre: "grand-pere",
    nom: "Le grand\u2011père",
    texte: "Les coulisses du shooting, où il pose pour la collection.",
    miser: "Miser sur le grand\u2011père",
    alt: "Les coulisses du shooting : le grand-père, assis sur un tabouret, pendant qu’on le prépare",
    lien: "https://www.instagram.com/p/Dd_9qBLFHX_/",
    jaime: 106500,
  },
];
const MAX = 106500;
const ecrire = (n: number) =>
  Math.round(n)
    .toLocaleString("fr-FR")
    .replace(/\u202f/g, "\u00a0");
const calme = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ParisOuverts() {
  const jeu = useRef<HTMLElement>(null);
  const verdict = useRef<HTMLDivElement>(null);
  const [mise, setMise] = useState<number | null>(null);
  const [compte, setCompte] = useState(0);
  const fini = compte >= MAX;

  const miser = useCallback((i: number) => {
    setCompte(0);
    setMise(i);
  }, []);

  // Les boutons de l'e-mail arrivent avec leur pari dans l'ancre (le suivi peut être collé derrière).
  useEffect(() => {
    const i = POSTS.findIndex((p) => location.hash.startsWith(`#${p.ancre}`));
    if (i < 0) return;
    jeu.current?.scrollIntoView();
    const t = setTimeout(() => miser(i), 500);
    return () => clearTimeout(t);
  }, [miser]);

  // Les deux compteurs montent ensemble, et chacun s'arrête à son vrai nombre.
  useEffect(() => {
    if (mise === null) return;
    const debut = performance.now();
    const duree = calme() ? 1 : 4600;
    let image = 0;
    const monter = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - debut) / duree));
      setCompte(k === 1 ? MAX : MAX * (1 - Math.pow(1 - k, 1.7)));
      if (k < 1) image = requestAnimationFrame(monter);
    };
    image = requestAnimationFrame(monter);
    return () => cancelAnimationFrame(image);
  }, [mise]);

  useEffect(() => {
    if (!fini || !verdict.current) return;
    const trop = verdict.current.getBoundingClientRect().bottom + 20 - innerHeight;
    if (trop > 0) scrollBy({ top: trop, behavior: calme() ? "instant" : "smooth" });
  }, [fini]);

  return (
    <section className="po-scene" ref={jeu}>
      <h1>Les paris sont ouverts</h1>
      <p className="po-consigne">
        {typo(
          mise === null
            ? "Le même réalisateur, la même collection, deux posts. Lequel a eu le plus de j’aime ?"
            : fini
              ? "Les jeux sont faits."
              : "Rien ne va plus. Les j’aime montent…",
        )}
      </p>
      <div className="po-piste">
        {POSTS.map((p, i) => {
          const n = Math.min(p.jaime, compte);
          return (
            <button
              key={p.ancre}
              type="button"
              className="po-post"
              disabled={mise !== null}
              onClick={() => miser(i)}
            >
              <span className="po-compte">
                <img src="/da-2026/paris-ouverts/compte.jpg" alt="" width={71} height={71} />
                colebennett
              </span>
              <img
                src={`/da-2026/paris-ouverts/${p.ancre}.jpg`}
                alt={p.alt}
                width={712}
                height={890}
              />
              <span className="po-bas">
                <b>{p.nom}</b>
                <small>{p.texte}</small>
                {mise === null ? (
                  <span className="po-mise">{p.miser}</span>
                ) : (
                  <span className="po-course">
                    <span className="po-barre">
                      <i style={{ width: `${(n / MAX) * 100}%` }} />
                    </span>
                    <span className="po-score">{ecrire(n)}</span>
                    <span>{mise === i ? "Votre mise" : "\u00a0"}</span>
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
      <div className="po-verdict" aria-live="polite" ref={verdict}>
        {fini && (
          <>
            <h2>{typo(mise ? "Gagné !" : "Perdu !")}</h2>
            <p>
              {mise
                ? "Le grand-père l’emporte, avec 39\u00a0500 j’aime d’avance sur la vidéo officielle."
                : "La vidéo bien léchée s’arrête à 67\u00a0000, et le grand-père continue tout seul jusqu’à 106\u00a0500."}
            </p>
            <p>
              Vous pouvez refaire le même pari chez vous avec votre prochaine annonce, même sans
              grand-père mannequin.
            </p>
            <button
              type="button"
              className="pill discret"
              onClick={() => {
                setMise(null);
                setCompte(0);
              }}
            >
              Rejouer
            </button>
            <p className="po-source">
              Captures du compte Instagram de Cole Bennett :{" "}
              <a href={POSTS[0].lien} target="_blank" rel="noreferrer">
                voir l’annonce
              </a>
              ,{" "}
              <a href={POSTS[1].lien} target="_blank" rel="noreferrer">
                voir les coulisses
              </a>
              .
            </p>
          </>
        )}
      </div>
    </section>
  );
}
