import { useEffect, useRef, useState } from "react";

const PARTS = [
  {
    nom: "Stratégie",
    texte:
      "Je fixe un objectif avec vous, je choisis les canaux et je prépare le calendrier. À la fin, je fais le bilan.",
  },
  {
    nom: "Identité visuelle",
    texte:
      "Le logo, les couleurs, les typographies, et la charte qui explique comment s’en servir. C’est un devis à part.",
  },
  {
    nom: "Site et Google",
    texte:
      "Je réécris vos pages et je les règle pour qu’on vous trouve sur Google. Pour créer un site complet, c’est un devis à part.",
  },
  {
    nom: "Réseaux sociaux",
    texte:
      "J’écris les publications, je les mets en page et je les programme, là où se trouve votre public.",
  },
  {
    nom: "Influence",
    texte:
      "Je cherche les créateurs et créatrices qui ont une vraie raison de parler de vous, je leur écris et je suis les échanges.",
  },
  {
    nom: "Newsletters",
    texte: "J’écris vos lettres, je prépare les emails de bienvenue et je programme les envois.",
  },
  {
    nom: "Presse",
    texte: "Je trouve l’angle, j’écris le communiqué et je contacte les journalistes.",
  },
  {
    nom: "Événements",
    texte:
      "J’annonce votre expo, votre festival ou votre lancement, je donne envie de venir, et je raconte ensuite ce qui s’est passé.",
  },
];
const PAS = 360 / PARTS.length;

/** Un point du cercle, angle compté depuis le haut. */
const point = (rayon: number, angle: number) => {
  const a = ((angle - 90) * Math.PI) / 180;
  return `${(500 + rayon * Math.cos(a)).toFixed(2)} ${(500 + rayon * Math.sin(a)).toFixed(2)}`;
};
const BORD = PAS / 2;
const QUARTIER = `M${point(496, -BORD)} A496 496 0 0 1 ${point(496, BORD)} L${point(262, BORD)} A262 262 0 0 0 ${point(262, -BORD)}Z`;
const LIGNE = `M${point(396, -BORD)} A396 396 0 0 1 ${point(396, BORD)}`;

/**
 * Tout ce que je peux prendre en charge, autour d'une seule personne.
 * La roue fait un tour complet en arrivant, puis on la tourne d'un clic.
 */
export function Roue() {
  const bloc = useRef<HTMLDivElement>(null);
  const [choisie, setChoisie] = useState(0);
  const [angle, setAngle] = useState(0);
  const [lancee, setLancee] = useState(false);

  useEffect(() => {
    if (!bloc.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observateur = new IntersectionObserver(
      (entrees) => {
        if (!entrees.some((entree) => entree.isIntersecting)) return;
        observateur.disconnect();
        setLancee(true);
        setAngle((a) => a + 360);
      },
      { threshold: 0.4 },
    );
    observateur.observe(bloc.current);
    return () => observateur.disconnect();
  }, []);

  function tourner(vers: number) {
    // Par le chemin le plus court.
    let ecart = (((choisie - vers) % PARTS.length) + PARTS.length) % PARTS.length;
    if (ecart > PARTS.length / 2) ecart -= PARTS.length;
    setLancee(false);
    setAngle(angle + ecart * PAS);
    setChoisie(vers);
  }

  return (
    <section className="wrap tour" aria-labelledby="tour">
      <div className="dire">
        <h2 id="tour">
          Vous me confiez tout, <em>à 360°.</em>
        </h2>
        <p>
          Je peux prendre en charge toute la communication de votre projet, du premier plan jusqu’au
          bilan. Et vous n’avez qu’une personne à appeler.
        </p>
        <div className="pile" aria-live="polite">
          {PARTS.map(({ nom, texte }, i) => (
            <div key={nom} className={i === choisie ? "active" : undefined}>
              <h3>{nom}</h3>
              <p>{texte}</p>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="pill"
          onClick={() => tourner((choisie + 1) % PARTS.length)}
        >
          Tourner la roue
        </button>
      </div>
      <div className="roue" ref={bloc}>
        <svg
          viewBox="0 0 1000 1000"
          className={lancee ? "lancee" : undefined}
          style={{ transform: `rotate(${angle}deg)` }}
          role="group"
          aria-label="Ce que je peux prendre en charge"
        >
          <defs>
            <path id="tour-ligne" d={LIGNE} />
          </defs>
          {PARTS.map(({ nom }, i) => (
            <g
              key={nom}
              transform={`rotate(${i * PAS} 500 500)`}
              role="button"
              tabIndex={0}
              aria-label={nom}
              aria-pressed={i === choisie}
              onClick={() => tourner(i)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                tourner(i);
              }}
            >
              <path d={QUARTIER} />
              <text textAnchor="middle">
                <textPath href="#tour-ligne" startOffset="50%">
                  {nom}
                </textPath>
              </text>
            </g>
          ))}
        </svg>
        <img
          src="/images/home/laetitia-portrait.jpg"
          width={933}
          height={1400}
          loading="lazy"
          alt="Laetitia Mattioli, au centre de la roue"
        />
      </div>
    </section>
  );
}
