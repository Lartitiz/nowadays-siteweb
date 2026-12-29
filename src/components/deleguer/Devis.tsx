import { useState } from "react";
import { ExempleDevis } from "@/components/deleguer/ExempleDevis";

const LECTEURS = ["Toute l’équipe", "La direction", "Les finances", "La personne qui fait la com’"];

// pour : les lecteurs (rang dans LECTEURS) qui cherchent cette ligne en premier.
const LIGNES = [
  {
    titre: "L’objectif",
    texte: "Ce qu’on veut obtenir, auprès de qui et pour quelle date.",
    pour: [1],
  },
  {
    titre: "Les priorités",
    texte: "Ce que je ferais en premier, et ce qui peut attendre.",
    pour: [1, 2],
  },
  {
    titre: "Qui fait quoi",
    texte: "Qui écrit, qui relit, qui envoie, et avec qui je travaille si la mission le demande.",
    pour: [3],
  },
  {
    titre: "Le calendrier",
    texte: "Les dates de sortie et les moments où j’ai besoin de vous.",
    pour: [1, 3],
  },
  {
    titre: "Le budget",
    texte: "Un montant global fixé avant de commencer, avec les dates de paiement.",
    pour: [2],
  },
  {
    titre: "La suite",
    texte: "Le jour où votre équipe reprend la main, et ce que je lui laisse pour continuer.",
    pour: [1, 3],
  },
];

/** La proposition commerciale, relue par chaque personne qui aura son mot à dire. */
export function Devis() {
  const [lecteur, setLecteur] = useState(0);

  return (
    <section className="devis fibre" aria-labelledby="devis">
      <div className="wrap">
        <div className="tete">
          <h2 id="devis">
            Un devis que vous pouvez <em>faire circuler.</em>
          </h2>
          <p>
            Entre la direction, le conseil d’administration et les finances, on décide rarement
            seul·e. J’écris une proposition que vos collègues peuvent lire sans avoir participé à
            notre appel, et sans vous demander la traduction.
          </p>
          <div className="lecteurs" role="group" aria-label="Qui lit le devis ?">
            <p>Qui le lit&nbsp;?</p>
            {LECTEURS.map((nom, i) => (
              <button
                key={nom}
                type="button"
                aria-pressed={lecteur === i}
                onClick={() => setLecteur(i)}
              >
                {nom}
              </button>
            ))}
          </div>
        </div>
        <div className="document">
          <h3>
            Votre mission, <em>noir sur blanc.</em>
          </h3>
          <dl>
            {LIGNES.map(({ titre, texte, pour }) => {
              const etat = lecteur === 0 ? undefined : pour.includes(lecteur) ? "vise" : "calme";
              return (
                <div key={titre} className={etat}>
                  <dt>{titre}</dt>
                  <dd>{texte}</dd>
                </div>
              );
            })}
          </dl>
          <ExempleDevis />
        </div>
      </div>
    </section>
  );
}
