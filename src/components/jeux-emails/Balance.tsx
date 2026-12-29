import { type CSSProperties, useEffect, useRef, useState } from "react";
import { typo } from "@/components/da-2026/Briques";

/** Un exemple : six mois de travail à 1 800 €. Du haut de la pile vers le bas. */
const TRAVAIL = [
  { nom: "La mise en ligne", prix: 100 },
  { nom: "Les visuels", prix: 400 },
  { nom: "Le sixième mois", prix: 200 },
  { nom: "Le cinquième mois", prix: 200 },
  { nom: "Les quatre premiers mois", prix: 900 },
];
const DEPART = 1800;
/** Ce qu'on vous dit, et le prix qui reste après. */
const REMARQUES = [
  { dit: "« C’est un peu cher pour ce que c’est »", prix: 1400 },
  { dit: "« J’ai trouvé moins cher »", prix: 1000 },
  { dit: "« Ça va vous faire de la visibilité »", prix: 0 },
];
const euros = (n: number) => `${n.toLocaleString("fr-FR").replace(/\u202f/g, "\u00a0")}\u00a0€`;

/** La réponse à dire, écrite à partir de ce qui a été enlevé. */
function reponse(prix: number, enleves: number[]) {
  const mois = enleves.filter((i) => i === 2 || i === 3).length;
  const repris = [enleves.includes(1) && "les visuels", enleves.includes(0) && "la mise en ligne"];
  const reste = repris.filter(Boolean).join(" et ");
  const bouts = [
    mois && `on passe de six mois à ${mois === 2 ? "quatre" : "cinq"}`,
    reste && `vous reprenez ${reste} de votre côté`,
  ];
  const suite = bouts.filter(Boolean).join(", et ");
  return `Je peux descendre à ${euros(prix)}. ${suite[0].toUpperCase()}${suite.slice(1)}. Le reste ne bouge pas.`;
}

const Fils = () => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path d="M50 0L1 100M50 0L99 100" vectorEffect="non-scaling-stroke" />
  </svg>
);

export function Balance() {
  const jeu = useRef<HTMLElement>(null);
  const fleau = useRef<HTMLDivElement>(null);
  const remarques = useRef<HTMLDivElement>(null);
  const message = useRef<HTMLDivElement>(null);
  const [choix, setChoix] = useState<number | null>(null);
  const [enleves, setEnleves] = useState<number[]>([]);
  const [copie, setCopie] = useState("");
  const [bras, setBras] = useState(230);

  useEffect(() => {
    const mesurer = () => setBras((fleau.current?.offsetWidth ?? 460) / 2);
    mesurer();
    addEventListener("resize", mesurer);
    return () => removeEventListener("resize", mesurer);
  }, []);

  const prix = choix === null ? DEPART : REMARQUES[choix].prix;
  const travail = TRAVAIL.reduce((s, t, i) => s + (enleves.includes(i) ? 0 : t.prix), 0);
  const ecart = travail - prix;
  const droit = choix !== null && ecart === 0;
  const h = Math.min(70, bras * 0.42) * Math.max(-1, Math.min(1, ecart / 1100));
  const pose = {
    "--ba-d": `${h}px`,
    "--ba-e": `${bras - Math.sqrt(bras * bras - h * h)}px`,
    "--ba-a": `${Math.asin(h / bras)}rad`,
  } as CSSProperties;

  function dire(i: number) {
    setChoix(i);
    setEnleves([]);
    setCopie("");
    // Sur un petit écran, on descend pour voir la balance et ce qu'elle dit.
    setTimeout(() => {
      if (!message.current || message.current.getBoundingClientRect().bottom <= innerHeight) return;
      const haut = remarques.current?.children[i].getBoundingClientRect().top ?? 0;
      const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollBy({ top: haut - 90, behavior: calme ? "instant" : "smooth" });
    }, 30);
  }

  function bouger(i: number) {
    setCopie("");
    setEnleves((e) => (e.includes(i) ? e.filter((x) => x !== i) : [...e, i]));
  }

  async function copier() {
    try {
      await navigator.clipboard.writeText(reponse(prix, enleves));
      setCopie("C’est copié");
    } catch {
      setCopie("La copie n’a pas marché");
    }
  }

  let titre = "";
  let texte = "";
  if (choix !== null) {
    if (droit && prix) titre = "C’est droit, et ça se dit comme ça";
    else if (droit) {
      titre = "Zéro euro, zéro travail";
      texte = "La balance est droite, et vous avez votre journée.";
    } else if (ecart < 0) {
      titre = "Là, vous en avez trop enlevé";
      texte = "Remettez quelque chose, sinon c’est la personne en face qui se fait avoir.";
    } else if (enleves.length) {
      titre = "Ça penche encore";
      texte = `Il y a ${euros(ecart)} de travail que personne ne paie.`;
    } else if (!prix) {
      titre = "Et voilà, vous travaillez pour la gloire";
      texte = "La visibilité ne pèse rien, j’ai vérifié.";
    } else {
      titre = "Et voilà, ça penche";
      texte = `Il y a ${euros(ecart)} de travail que personne ne paie.`;
    }
  }

  return (
    <section className="ba-scene" ref={jeu}>
      <h1>La balance</h1>
      <p className="ba-consigne">
        {typo(
          choix === null
            ? "Un exemple : six mois de travail à 1 800 €. Tout est à l’équilibre, jusqu’à ce que quelqu’un ouvre la bouche. Choisissez ce qu’on vous dit."
            : "Le prix a baissé, le travail n’a pas bougé. Touchez ce que vous enlevez pour remettre la balance droite.",
        )}
      </p>
      <div className="ba-dits" ref={remarques}>
        {REMARQUES.map((r, i) => (
          <button key={r.dit} type="button" aria-pressed={choix === i} onClick={() => dire(i)}>
            {typo(r.dit)}
          </button>
        ))}
      </div>
      <div className="ba-balance" style={pose}>
        <div className="ba-pied" />
        <div className="ba-fleau" ref={fleau} />
        <div className="ba-plateau ba-gauche">
          <Fils />
          <div className="ba-pile">
            <div className="ba-prix" style={{ height: prix ? 60 + (prix / DEPART) * 170 : 52 }}>
              {euros(prix)}
            </div>
          </div>
          <div className="ba-fond" />
        </div>
        <div className="ba-plateau ba-droite">
          <Fils />
          <div className="ba-pile">
            {TRAVAIL.map((t, i) =>
              enleves.includes(i) ? null : (
                <button
                  key={t.nom}
                  type="button"
                  className={i === 4 ? "ba-gros" : ""}
                  disabled={choix === null}
                  aria-label={`Enlever : ${t.nom}, ${euros(t.prix)}`}
                  onClick={() => bouger(i)}
                >
                  <span>{t.nom}</span>
                  <small>{euros(t.prix)}</small>
                </button>
              ),
            )}
          </div>
          <div className="ba-fond" />
        </div>
      </div>
      <div className="ba-message" aria-live="polite" ref={message}>
        {titre && <h2>{titre}</h2>}
        {texte && <p>{texte}</p>}
        {droit && (
          <>
            {prix > 0 && <p className="ba-reponse">«&nbsp;{reponse(prix, enleves)}&nbsp;»</p>}
            <div className="ba-suite">
              {prix > 0 && (
                <button type="button" className="pill" onClick={copier}>
                  {copie || "Copier la phrase"}
                </button>
              )}
              <button
                type="button"
                className="pill discret"
                onClick={() => {
                  setChoix(null);
                  setEnleves([]);
                  setCopie("");
                  jeu.current?.scrollIntoView();
                }}
              >
                Recommencer
              </button>
            </div>
          </>
        )}
      </div>
      {enleves.length > 0 && !droit && (
        <div className="ba-enleves">
          <p>Enlevé (touchez pour remettre)</p>
          {enleves.map((i) => (
            <button key={i} type="button" onClick={() => bouger(i)}>
              {TRAVAIL[i].nom}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
