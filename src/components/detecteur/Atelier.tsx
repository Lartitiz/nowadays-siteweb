import { useRef, useState } from "react";
import { typo } from "@/components/da-2026/Briques";

const CHAMPS = [
  {
    question: "Une chose vraie que personne ne devinerait sur vous",
    exemple: "J'ai appris la céramique dans mon garage.",
  },
  {
    question: "Une deuxième, sur votre métier",
    exemple: "Mon premier bol a servi de gamelle au chat.",
  },
  {
    question: "Un mensonge que tout le monde va croire",
    exemple: "Je ne casse jamais rien.",
  },
];
/** Dans la story, le mensonge (troisième champ) se glisse au milieu. */
const ORDRE = [0, 2, 1];

const AIDE =
  "Le bon mensonge, c'est l'idée reçue qu'on a sur votre métier. Quand vous donnez la réponse, vous pouvez expliquer comment ça se passe en vrai.";

/** La personne écrit ses trois phrases, et repart avec le même jeu pour ses stories. */
export function Atelier() {
  const [textes, setTextes] = useState(CHAMPS.map(() => ""));
  const [message, setMessage] = useState(AIDE);
  const champs = useRef<(HTMLTextAreaElement | null)[]>([]);

  async function copier() {
    const vide = textes.findIndex((t) => !t.trim());
    if (vide >= 0) {
      setMessage("Il manque une phrase. Écrivez vos trois phrases, et je m'occupe du reste.");
      champs.current[vide]?.focus();
      return;
    }
    const lignes = ORDRE.map((c, i) => `${i + 1}. ${textes[c].trim()}`);
    try {
      await navigator.clipboard.writeText(`Laquelle est fausse ?\n\n${lignes.join("\n")}`);
      setMessage(
        "C'est copié. Collez-les dans une story, ajoutez le sticker Quiz avec 1, 2 et 3, et cochez la 2 : c'est votre mensonge.",
      );
    } catch {
      setMessage("La copie n'a pas marché. Sélectionnez le texte à la main dans l'aperçu.");
    }
  }

  return (
    <div className="atelier">
      <div>
        {CHAMPS.map((c, i) => (
          <label key={c.question}>
            <span>{typo(c.question)}</span>
            <textarea
              rows={2}
              maxLength={90}
              placeholder={typo(c.exemple)}
              value={textes[i]}
              ref={(el) => {
                champs.current[i] = el;
              }}
              onChange={(e) => setTextes(textes.map((t, j) => (j === i ? e.target.value : t)))}
            />
          </label>
        ))}
        <button type="button" className="pill solid" onClick={() => void copier()}>
          Copier mes trois phrases
        </button>
        <p className="aide" aria-live="polite">
          {typo(message)}
        </p>
      </div>
      <div className="story">
        <h3>{typo("Laquelle est fausse ?")}</h3>
        {ORDRE.map((c, i) => (
          <p key={c}>
            {i + 1}. {textes[c].trim() || typo(CHAMPS[c].exemple)}
          </p>
        ))}
      </div>
    </div>
  );
}
