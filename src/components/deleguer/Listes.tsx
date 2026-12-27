import { useEffect, useLayoutEffect, useRef, useState } from "react";

const TACHES = [
  "Écrire la newsletter qui devait partir mardi",
  "Préparer les publications du mois",
  "Répondre à la journaliste",
  "Trouver des partenaires pour en parler",
  "Remettre à jour la page du site",
  "Relire la quinzième version",
];

const TOUTES = TACHES.map((_, i) => i);

// Pendant l'hydratation React signale useLayoutEffect côté serveur : on l'évite.
const useMesure = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Deux listes : les tâches passent de celle de la structure à la mienne.
 * Sans script, on voit l'état d'arrivée, où tout m'est déjà confié.
 */
export function Listes() {
  const bloc = useRef<HTMLDivElement>(null);
  const places = useRef(new Map<number, DOMRect>());
  const minuteries = useRef<number[]>([]);
  // Les tâches confiées, dans l'ordre où elles sont arrivées sur ma liste.
  const [confiees, setConfiees] = useState<number[]>(TOUTES);
  const restantes = TOUTES.filter((i) => !confiees.includes(i));

  const arreter = () => {
    minuteries.current.forEach((m) => clearTimeout(m));
    minuteries.current = [];
  };

  // Avant chaque changement, on retient où est chaque tâche pour la faire glisser.
  const retenir = () => {
    places.current.clear();
    bloc.current?.querySelectorAll<HTMLElement>("[data-tache]").forEach((el) => {
      places.current.set(Number(el.dataset.tache), el.getBoundingClientRect());
    });
  };
  const confier = (i: number) => {
    retenir();
    setConfiees((avant) => (avant.includes(i) ? avant : [...avant, i]));
  };
  const reprendre = (i: number) => {
    retenir();
    setConfiees((avant) => avant.filter((autre) => autre !== i));
  };
  const toutConfier = (premierDelai = 0) => {
    arreter();
    TOUTES.forEach((i, rang) => {
      minuteries.current.push(window.setTimeout(() => confier(i), premierDelai + rang * 620));
    });
  };

  useMesure(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    bloc.current?.querySelectorAll<HTMLElement>("[data-tache]").forEach((el) => {
      const avant = places.current.get(Number(el.dataset.tache));
      if (!avant) return;
      const apres = el.getBoundingClientRect();
      const x = avant.left - apres.left;
      const y = avant.top - apres.top;
      if (Math.abs(x) < 1 && Math.abs(y) < 1) return;
      const traverse = Math.abs(x) > 40 || Math.abs(y) > 90;
      el.animate(
        [
          { transform: `translate(${x}px, ${y}px)`, zIndex: traverse ? 2 : 0 },
          { transform: "none", zIndex: traverse ? 2 : 0 },
        ],
        { duration: traverse ? 560 : 320, easing: "cubic-bezier(.3,.7,.2,1)" },
      );
    });
    places.current.clear();
  }, [confiees]);

  // À l'arrivée à l'écran, les tâches passent toutes seules, une par une.
  useEffect(() => {
    const el = bloc.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.6) return;
    setConfiees([]);
    const observateur = new IntersectionObserver(
      (entrees) => {
        if (!entrees.some((e) => e.isIntersecting)) return;
        observateur.disconnect();
        toutConfier(700);
      },
      { threshold: 0.45 },
    );
    observateur.observe(el);
    return () => {
      observateur.disconnect();
      arreter();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="wrap listes" aria-labelledby="listes">
      <div className="tete">
        <h2 id="listes">
          Votre liste s’allège, <em>la mienne se remplit.</em>
        </h2>
        <p>
          Dans une équipe où tout le monde a déjà un métier, la com’ passe après le reste. On poste
          quand on peut, et la newsletter attend un moment plus calme.
        </p>
      </div>
      <div className="paire" ref={bloc}>
        <div className="liste vous fibre">
          <h3>La vôtre</h3>
          <ul>
            <li className="fixe">Me raconter votre projet</li>
            <li className="fixe">Valider les grandes lignes</li>
            {restantes.map((i) => (
              <li key={i} data-tache={i}>
                <button
                  type="button"
                  aria-label={`Me confier : ${TACHES[i]}`}
                  onClick={() => {
                    arreter();
                    confier(i);
                  }}
                >
                  {TACHES[i]}
                  <span aria-hidden="true">→</span>
                </button>
              </li>
            ))}
          </ul>
          <p className={restantes.length ? "souffle" : "souffle la"}>Et vous respirez.</p>
        </div>
        <div className="liste moi sur-prune">
          <h3>La mienne</h3>
          <ul>
            {confiees.map((i) => (
              <li key={i} data-tache={i}>
                <button
                  type="button"
                  aria-label={`Reprendre : ${TACHES[i]}`}
                  onClick={() => {
                    arreter();
                    reprendre(i);
                  }}
                >
                  {TACHES[i]}
                  <span aria-hidden="true">←</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="promis">
        Rien ne sort sans votre accord, <em>et rien n’attend après vous non plus.</em>
      </p>
    </section>
  );
}
