import { useEffect, useRef, useState } from "react";
import { typo } from "@/components/da-2026/Briques";
import { BANDES, phrase } from "@/lib/cadavre-exquis";

const mouvementReduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function CadavreExquis() {
  const rails = useRef<(HTMLDivElement | null)[]>([]);
  const places = useRef([0, 0, 0]);
  const attentes = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [idees, setIdees] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  function mettre(i: number, n: number, doux = true) {
    const total = BANDES[i].choix.length;
    const rail = rails.current[i];
    places.current[i] = ((n % total) + total) % total;
    rail?.scrollTo({
      left: places.current[i] * rail.clientWidth,
      behavior: doux && !mouvementReduit() ? "smooth" : "instant",
    });
  }

  useEffect(() => {
    const recaler = () => places.current.forEach((n, i) => mettre(i, n, false));
    window.addEventListener("resize", recaler);
    return () => window.removeEventListener("resize", recaler);
  }, []);

  /** Ce qui est vraiment affiché, même si la bande vient d'être glissée au doigt. */
  function lire(i: number) {
    const rail = rails.current[i];
    if (rail) places.current[i] = Math.round(rail.scrollLeft / rail.clientWidth);
  }

  function tirer() {
    BANDES.forEach((b, i) =>
      setTimeout(
        () => mettre(i, places.current[i] + 1 + Math.floor(Math.random() * (b.choix.length - 1))),
        i * 260,
      ),
    );
  }

  function garder() {
    BANDES.forEach((_, i) => lire(i));
    const idee = phrase(places.current);
    if (idees.includes(idee)) {
      setMessage("Celle-là, vous l’avez déjà.");
      return;
    }
    setIdees([...idees, idee]);
    setMessage("Gardée. Vous pouvez en tirer une autre.");
  }

  async function copier() {
    try {
      await navigator.clipboard.writeText(idees.join("\n"));
      setMessage("C’est copié. Collez-les dans votre calendrier.");
    } catch {
      setMessage("La copie n’a pas marché. Sélectionnez le texte à la main.");
    }
  }

  return (
    <section className="scene">
      <h1>Le cadavre exquis</h1>
      <p className="consigne">
        Faites glisser chaque bande, ou laissez faire le hasard. Il y a 512 combinaisons, et vous
        n’en cherchez qu’une.
      </p>
      <div className="papier">
        {BANDES.map((b, i) => (
          <div className="feuillet" key={b.nom}>
            <span>{b.nom}</span>
            <button
              type="button"
              aria-label={`${b.nom} : précédent`}
              onClick={() => mettre(i, places.current[i] - 1)}
            >
              ‹
            </button>
            <div
              className="rail"
              role="group"
              aria-label={b.nom}
              tabIndex={0}
              ref={(el) => {
                rails.current[i] = el;
              }}
              onScroll={() => {
                clearTimeout(attentes.current[i]);
                attentes.current[i] = setTimeout(() => lire(i), 120);
              }}
              onKeyDown={(e) => {
                const pas = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
                if (!pas) return;
                e.preventDefault();
                mettre(i, places.current[i] + pas);
              }}
            >
              {b.choix.map((c) => (
                <p key={c}>{typo(c)}</p>
              ))}
            </div>
            <button
              type="button"
              aria-label={`${b.nom} : suivant`}
              onClick={() => mettre(i, places.current[i] + 1)}
            >
              ›
            </button>
          </div>
        ))}
      </div>
      <div className="boutons-jeu">
        <button type="button" className="pill" onClick={tirer}>
          Tirer au hasard
        </button>
        <button type="button" className="pill discret" onClick={garder}>
          Garder cette idée
        </button>
      </div>
      {idees.length > 0 && (
        <ul className="gardees">
          {idees.map((idee) => (
            <li key={idee}>{typo(idee)}</li>
          ))}
        </ul>
      )}
      <p className="message" aria-live="polite">
        {message}
      </p>
      {idees.length > 0 && (
        <div className="boutons-jeu">
          <button type="button" className="pill" onClick={copier}>
            Copier mes idées
          </button>
        </div>
      )}
    </section>
  );
}
