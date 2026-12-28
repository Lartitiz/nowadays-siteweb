import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { FAMILLES, MOTS, PREMIER_MOT, type Mot } from "@/lib/jargon";

const useEffetAvantAffichage = typeof window === "undefined" ? useEffect : useLayoutEffect;

const motDemande = () => MOTS.find((m) => m.id === window.location.hash.slice(1));

function melanger(mots: Mot[]): Mot[] {
  const pile = [...mots];
  for (let i = pile.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pile[i], pile[j]] = [pile[j], pile[i]];
  }
  return pile;
}

// Un seul mot à l'écran. On le traduit, puis on en tire un autre : aucun ne revient
// avant que les 36 soient passés.
export function Traducteur() {
  const [mot, setMot] = useState<Mot>(PREMIER_MOT);
  const [traduit, setTraduit] = useState(false);
  const [fond, setFond] = useState<"beurre" | "lilas">("beurre");
  const pile = useRef<Mot[]>([]);
  const zone = useRef<HTMLElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);

  // Le mot prend toute la place possible, sans jamais se couper. On le mesure hors
  // de l'état traduit, où il est affiché en petit.
  const ajuster = useCallback(() => {
    const b = bouton.current;
    const texte = b?.firstElementChild as HTMLElement | null;
    if (!b || !texte || !b.parentElement || !zone.current) return;
    const large = b.parentElement.clientWidth;
    const haut = Math.max(150, window.innerHeight * 0.4);
    const etat = zone.current.dataset.etat;
    zone.current.dataset.etat = "mesure";
    let taille = Math.min(300, window.innerWidth * 0.3);
    for (;;) {
      b.style.setProperty("--taille", `${taille}px`);
      const tient = b.scrollWidth <= large && texte.offsetWidth <= large && b.offsetHeight <= haut;
      if (tient || taille < 40) break;
      taille *= 0.95;
    }
    zone.current.dataset.etat = etat;
  }, []);

  useEffetAvantAffichage(ajuster, [mot, ajuster]);

  useEffect(() => {
    document.fonts.ready.then(ajuster);
    window.addEventListener("resize", ajuster);
    return () => window.removeEventListener("resize", ajuster);
  }, [ajuster]);

  // Chaque mot a son adresse : /traducteur-jargon#cible s'ouvre déjà traduit.
  useEffect(() => {
    function ouvrir() {
      const m = motDemande();
      if (!m) return;
      setMot(m);
      setTraduit(true);
    }
    ouvrir();
    window.addEventListener("hashchange", ouvrir);
    return () => window.removeEventListener("hashchange", ouvrir);
  }, []);

  function traduire(m: Mot) {
    setMot(m);
    setTraduit(true);
    window.history.replaceState(window.history.state, "", `#${m.id}`);
  }

  function tirer() {
    if (!pile.current.length) pile.current = melanger(MOTS.filter((m) => m.id !== mot.id));
    const suivant = pile.current.pop();
    if (!suivant) return;
    setMot(suivant);
    setTraduit(false);
    setFond((f) => (f === "beurre" ? "lilas" : "beurre"));
  }

  return (
    <>
      <section
        ref={zone}
        className="scene"
        data-fond={fond}
        data-etat={traduit ? "traduit" : "a-traduire"}
      >
        <h1>Le traducteur de jargon marketing</h1>
        <p className="aide">
          Je vous explique les mots compliqués du marketing en français de tous les jours.
        </p>
        <div className="milieu">
          <div aria-live="polite">
            <button
              ref={bouton}
              type="button"
              className="mot"
              onClick={() => !traduit && traduire(mot)}
            >
              <span>{mot.mot}</span>
            </button>
            {traduit && (
              <div key={mot.id}>
                <p className="aide">ça veut dire&nbsp;:</p>
                <p className="sens">{mot.sens}</p>
                <p className="blague">{mot.blague}</p>
              </div>
            )}
          </div>
        </div>
        <button
          type="button"
          className="pill solid"
          onClick={() => (traduit ? tirer() : traduire(mot))}
        >
          {traduit ? "Voir un autre mot" : "Traduire ce mot"}
        </button>
      </section>

      <section className="suite">
        <p>
          Il manque un mot&nbsp;? <Link to="/contact">Écrivez-moi</Link>, je le traduis.
        </p>
        <details>
          <summary>Voir tous les mots</summary>
          {FAMILLES.map((famille) => (
            <div key={famille.titre}>
              <h2>{famille.titre}</h2>
              <dl>
                {famille.mots.map((m) => (
                  <div key={m.id}>
                    <dt>
                      <a
                        href={`#${m.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          traduire(m);
                          zone.current?.scrollIntoView();
                        }}
                      >
                        {m.mot}
                      </a>
                    </dt>
                    <dd>{m.sens}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </details>
      </section>
    </>
  );
}
