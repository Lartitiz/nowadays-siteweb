import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { typo } from "@/components/da-2026/Briques";
import { CARTES, MOT, type Carte } from "@/lib/piocher";
import { absoluteUrl } from "@/lib/site";

const COULEURS = ["prune", "lilas", "beurre", "rose"];
const couleur = (lettre: number) => COULEURS[lettre % COULEURS.length];

type Tirage = {
  lettre: number;
  carte: number;
  /** Place du dos cliqué dans l'éventail : la carte part de là. Sinon, du bas. */
  depuis?: DOMRect;
};

const auHasard = (pris: number[]) => {
  const libres = MOT.map((_, i) => i).filter((i) => !pris.includes(i));
  return libres[Math.floor(Math.random() * libres.length)];
};

const mouvementReduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Sans passer par le routeur, qui a remplacé history.replaceState par la sienne et
// rechargerait la page à chaque carte.
function changerAncre(slug: string) {
  History.prototype.replaceState.call(
    window.history,
    window.history.state,
    "",
    window.location.pathname + window.location.search + (slug && `#${slug}`),
  );
}

export function Pioche() {
  const [tirages, setTirages] = useState<Tirage[]>([]);
  const [sortie, setSortie] = useState<number | null>(null);
  const scene = useRef<HTMLDivElement>(null);
  const eventail = useRef<HTMLDivElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);
  const retour = useRef(false);
  const ferme = tirages.length === 0;

  function tirer(choix: { lettre?: number; carte?: number } = {}) {
    const lettre = choix.lettre ?? auHasard(tirages.map((t) => t.lettre));
    const carte = choix.carte ?? auHasard(tirages.map((t) => t.carte));
    const depuis =
      ferme && choix.carte === undefined
        ? eventail.current?.children[lettre]?.getBoundingClientRect()
        : undefined;
    if (!ferme && !mouvementReduit()) setSortie(tirages.length - 1);
    setTirages([...tirages, { lettre, carte, depuis }]);
    changerAncre(CARTES[carte].slug);
    if ((scene.current?.getBoundingClientRect().top ?? 0) < 0) scene.current?.scrollIntoView();
  }

  function remelanger() {
    retour.current = true;
    setSortie(null);
    setTirages([]);
    changerAncre("");
  }

  // Un lien /piocher#la-dictee ouvre cette carte.
  useEffect(() => {
    const carte = CARTES.findIndex((c) => `#${c.slug}` === window.location.hash);
    if (carte >= 0) setTirages([{ lettre: auHasard([]), carte }]);
  }, []);

  useEffect(() => {
    if (ferme && retour.current) bouton.current?.focus({ preventScroll: true });
  }, [ferme]);

  return (
    <div className="scene" ref={scene}>
      <section className="jeu" inert={!ferme}>
        <div>
          <h1>
            Vous bloquez&nbsp;? <em>Piochez.</em>
          </h1>
          <p>
            Un post, une page, une offre&nbsp;: dix cartes pour débloquer votre com’, avec une chose
            à essayer tout de suite.
          </p>
        </div>
        <div className="eventail" ref={eventail}>
          {MOT.map((signe, i) => (
            <button
              key={i}
              type="button"
              className={`dos ${couleur(i)}`}
              style={{ "--n": i, "--k": i - 4.5, "--m": (i % 5) - 2 } as CSSProperties}
              aria-label={`Piocher la carte ${i + 1} sur ${MOT.length}`}
              onClick={() => tirer({ lettre: i })}
            >
              <span>{signe}</span>
            </button>
          ))}
        </div>
        <button type="button" className="pill solid" ref={bouton} onClick={() => tirer()}>
          Piocher une carte
        </button>
        <noscript>
          {CARTES.map((c) => (
            <div className="sans-script" key={c.slug}>
              <h2>{typo(c.blocage)}</h2>
              <p>{typo(`${c.idee} ${c.essai} ${c.apres}`)}</p>
            </div>
          ))}
        </noscript>
      </section>
      {tirages.map(
        (t, i) =>
          (i === tirages.length - 1 || i === sortie) && (
            <Tiree
              key={i}
              tirage={t}
              lettres={tirages.slice(0, i + 1).map((x) => x.lettre)}
              part={i !== tirages.length - 1}
              onPartie={() => setSortie((s) => (s === i ? null : s))}
              onSuite={i + 1 === CARTES.length ? remelanger : () => tirer()}
            />
          ),
      )}
    </div>
  );
}

function Tiree({
  tirage,
  lettres,
  part,
  onPartie,
  onSuite,
}: {
  tirage: Tirage;
  lettres: number[];
  /** La carte précédente, qui s'en va pendant que la suivante arrive. */
  part: boolean;
  onPartie: () => void;
  onSuite: () => void;
}) {
  const boite = useRef<HTMLElement>(null);
  const objet = useRef<HTMLDivElement>(null);
  const partie = useRef(onPartie);
  partie.current = onPartie;
  const { depuis } = tirage;
  const carte = CARTES[tirage.carte];
  const signe = MOT[tirage.lettre];
  const fond = couleur(tirage.lettre);

  // L'arrivée : la carte vient face cachée, puis se retourne.
  useLayoutEffect(() => {
    const el = objet.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    if (mouvementReduit()) return;
    const ici = el.getBoundingClientRect();
    const x = depuis ? depuis.left + depuis.width / 2 - ici.left - ici.width / 2 : 0;
    const y = depuis
      ? depuis.top + depuis.height / 2 - ici.top - ici.height / 2
      : window.innerHeight * 0.9;
    const taille = depuis ? depuis.width / ici.width : 0.8;
    const mouvements = [
      el.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(${taille}) rotateY(-180deg)` },
          { transform: "translate(0, -14px) scale(1.02) rotateY(-70deg)", offset: 0.65 },
          { transform: "none" },
        ],
        { duration: 950, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "backwards" },
      ),
      ...[...(boite.current?.children ?? [])].slice(1).map((e) =>
        e.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 300,
          delay: 800,
          fill: "backwards",
        }),
      ),
    ];
    return () => mouvements.forEach((m) => m.cancel());
  }, [depuis]);

  useLayoutEffect(() => {
    if (!part || !objet.current) return;
    const depart = objet.current.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: "translate(-70vw, -40px) rotate(-14deg)", opacity: 0 },
      ],
      { duration: 450, easing: "ease-in", fill: "forwards" },
    );
    depart.onfinish = () => partie.current();
    return () => depart.cancel();
  }, [part]);

  return (
    <article className={part ? "tiree part" : "tiree"} inert={part} ref={boite}>
      <div className="carte" tabIndex={-1} ref={objet}>
        <div className={`face ${fond}`}>
          <div className="coin">
            <span>{typo(carte.nom)}</span>
            <span className="lettre" aria-hidden="true">
              {signe}
            </span>
          </div>
          <h2>{typo(carte.blocage)}</h2>
          <p className="idee">{typo(carte.idee)}</p>
          <h3>
            <em>À essayer</em>
          </h3>
          <p>{typo(carte.essai)}</p>
          <h3>
            <em>Et après</em>
          </h3>
          <p>{typo(carte.apres)}</p>
        </div>
        <div className={`verso ${fond}`} aria-hidden="true">
          {signe}
        </div>
      </div>
      <div className="bas">
        <button type="button" className="pill solid" onClick={onSuite}>
          {lettres.length === CARTES.length ? "Remélanger les cartes" : "Piocher une autre carte"}
        </button>
        <Envoyer carte={carte} />
      </div>
      <div
        className="mot"
        role="img"
        aria-label={`${lettres.length} ${lettres.length > 1 ? "cartes piochées" : "carte piochée"} sur ${CARTES.length}`}
      >
        {MOT.map((s, i) => (
          <span key={i} className={lettres.includes(i) ? "allumee" : undefined}>
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}

function Envoyer({ carte }: { carte: Carte }) {
  const [copie, setCopie] = useState(false);
  const url = absoluteUrl(`/piocher#${carte.slug}`);

  async function envoyer() {
    if (navigator.share) {
      try {
        await navigator.share({ title: typo(carte.blocage), url });
        return;
      } catch (e) {
        // La personne a refermé la fenêtre de partage : on ne fait rien d'autre.
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopie(true);
      setTimeout(() => setCopie(false), 3000);
    } catch {
      window.prompt("Le lien de la carte, à copier :", url);
    }
  }

  return (
    <button type="button" className="lien" onClick={() => void envoyer()}>
      <span aria-live="polite">
        {copie ? "Lien copié, à coller où vous voulez" : "L’envoyer à quelqu’un qui bloque"}
      </span>
    </button>
  );
}
