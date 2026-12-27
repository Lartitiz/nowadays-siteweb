import { useEffect, useRef, useState } from "react";

const MOIS = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin"];

// Le plan d'exemple : un canal par ligne ; de / a = colonnes de la grille, 1 = janvier.
const PLAN = [
  { canal: "Votre site", messages: [{ texte: "Ce que vous proposez", de: 1, a: 7 }] },
  {
    canal: "Vos réseaux",
    messages: [
      { texte: "Vos coulisses", de: 1, a: 3 },
      { texte: "Vos idées", de: 3, a: 5 },
      { texte: "Votre nouveauté", de: 5, a: 7 },
    ],
  },
  { canal: "La presse", messages: [{ texte: "Votre nouveauté", de: 4, a: 6 }] },
  {
    canal: "Vos partenaires",
    messages: [
      { texte: "Vos valeurs", de: 2, a: 4 },
      { texte: "Votre nouveauté", de: 5, a: 7 },
    ],
  },
];

// Chaque carte fait ce qu'elle dit : sa petite scène s'anime quand elle est « jouée ».
const ACTIONS = [
  {
    debut: "Je refais",
    fin: "votre page de\u00a0vente.",
    scene: (
      <div className="scene scene-page" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    ),
  },
  {
    debut: "Je prépare",
    fin: "vos publications.",
    scene: (
      <div className="scene scene-posts" aria-hidden="true">
        <i>Un aveu</i>
        <i>Une question</i>
        <i>Un conseil</i>
        <i>Une idée</i>
      </div>
    ),
  },
  {
    debut: "J’écris",
    fin: "à un journaliste.",
    scene: (
      <div className="scene scene-lettre" aria-hidden="true">
        <b>Bonjour,</b>
        <br />
        {"j’ai un sujet qui devrait vous plaire.".split(" ").map((mot) => (
          <i key={mot}>{mot} </i>
        ))}
      </div>
    ),
  },
  {
    debut: "Je cherche",
    fin: "les bons partenaires.",
    scene: (
      <div className="scene scene-liste" aria-hidden="true">
        <i>Un média</i>
        <i>Une librairie</i>
        <i>Une marque</i>
        <i>Un festival</i>
      </div>
    ),
  },
];

/** Appelle `suite` une seule fois, quand `element` est assez visible. */
function quandVisible(element: Element, seuil: number, suite: () => void) {
  const observateur = new IntersectionObserver(
    (entrees) => {
      if (!entrees.some((entree) => entree.isIntersecting)) return;
      observateur.disconnect();
      suite();
    },
    { threshold: seuil },
  );
  observateur.observe(element);
  return () => observateur.disconnect();
}

// Les barres du plan se déroulent à l'arrivée à l'écran. Sans script, ou si la
// personne a réduit les animations, elles sont simplement là.
function Plan() {
  const figure = useRef<HTMLElement>(null);
  const [etat, setEtat] = useState<"" | "attend" | "deroule">("");

  useEffect(() => {
    if (!figure.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEtat("attend");
    return quandVisible(figure.current, 0.35, () => setEtat("deroule"));
  }, []);

  return (
    <div className="plan">
      <div>
        <h3>
          J’en fais <em>un plan de com’.</em>
        </h3>
        <p>Vous savez quoi dire, où et à&nbsp;quel&nbsp;moment.</p>
      </div>
      <figure ref={figure} className={etat}>
        <div className="mois" aria-hidden="true">
          {MOIS.map((mois) => (
            <span key={mois}>
              {mois[0]}
              <i>{mois.slice(1)}</i>
            </span>
          ))}
        </div>
        {PLAN.map(({ canal, messages }) => (
          <div className="canal" key={canal}>
            <p>{canal}</p>
            <div className="piste">
              {messages.map(({ texte, de, a }) => (
                <span key={texte} style={{ gridColumn: `${de} / ${a}` }}>
                  {texte}
                </span>
              ))}
            </div>
          </div>
        ))}
        <figcaption>Un exemple, à adapter à votre projet.</figcaption>
      </figure>
    </div>
  );
}

// À la souris, la carte survolée se joue. Au doigt, chacune se joue en arrivant à
// l'écran, puis à chaque toucher.
function Cartes() {
  const liste = useRef<HTMLUListElement>(null);
  const [jouees, setJouees] = useState<number[]>([]);

  useEffect(() => {
    if (!liste.current) return;
    const minuteries: number[] = [];
    const plusTard = (delai: number, suite: () => void) => {
      minuteries.push(window.setTimeout(suite, delai));
    };
    const cartes = [...liste.current.children];
    const arrets: (() => void)[] = [];

    if (!matchMedia("(hover: hover)").matches) {
      cartes.forEach((carte, i) => {
        const jouer = () =>
          plusTard(300 + (i % 2) * 500, () => setJouees((avant) => [...avant, i]));
        arrets.push(quandVisible(carte, 0.8, jouer));
      });
    } else if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // La première carte se joue une fois, pour montrer que la rangée réagit.
      const montrer = () => {
        setJouees((avant) => (avant.length ? avant : [0]));
        plusTard(1800, () => {
          if (!cartes[0].matches(":hover")) setJouees((avant) => avant.filter((i) => i !== 0));
        });
      };
      arrets.push(quandVisible(liste.current, 0.6, montrer));
    }

    return () => {
      arrets.forEach((arreter) => arreter());
      minuteries.forEach((minuterie) => clearTimeout(minuterie));
    };
  }, []);

  return (
    <ul ref={liste}>
      {ACTIONS.map(({ debut, fin, scene }, i) => (
        <li
          key={debut}
          className={jouees.includes(i) ? "jouee" : undefined}
          onPointerEnter={(e) => e.pointerType === "mouse" && setJouees([i])}
          onPointerLeave={(e) => e.pointerType === "mouse" && setJouees([])}
          onPointerUp={(e) => {
            if (e.pointerType === "mouse") return;
            setJouees((avant) =>
              avant.includes(i) ? avant.filter((autre) => autre !== i) : [...avant, i],
            );
          }}
        >
          {scene}
          <p>
            {debut} <em>{fin}</em>
          </p>
        </li>
      ))}
    </ul>
  );
}

export function Travail() {
  return (
    <section id="travail" aria-labelledby="commun">
      <h2 id="commun">
        Concrètement, je fais quoi <em>pour vous&nbsp;?</em>
      </h2>
      <p className="chapeau">
        Vous pouvez garder la main sur votre communication ou me la confier.
      </p>

      <div className="ecoute">
        <img
          src="/da-2026/accueil/laetitia-ecoute.webp"
          width={1100}
          height={1118}
          loading="lazy"
          alt="Laetitia, le menton posé sur la main, écoute la personne en face d’elle."
        />
        <div>
          <h3>
            Je commence <em>par vous écouter.</em>
          </h3>
          <p className="question">Que proposez-vous, à qui et pourquoi vous choisir&nbsp;?</p>
          <p>
            Je cherche ce qui rend votre projet désirable, les mots pour le raconter et les
            personnes à qui en parler.
          </p>
        </div>
      </div>

      <Plan />

      <div className="action">
        <h3>
          Ensuite, je passe <em>à l’action.</em>
        </h3>
        <Cartes />
        <p className="fin">Je choisis avec vous ce qui sert votre projet.</p>
      </div>
    </section>
  );
}
