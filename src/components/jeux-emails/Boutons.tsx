import { Fragment, useRef, useState } from "react";
import { typo } from "@/components/da-2026/Briques";

/** La phrase, morceau par morceau. Sans `dit`, c'est le prix : le seul morceau qui reste. */
const MORCEAUX: { mot: string; dit?: string }[] = [
  { mot: "Alors, euh,", dit: "On n’a pas encore commencé, et on s’excuse déjà." },
  { mot: "je sais, c’est un peu cher,", dit: "La personne n’y pensait pas. Maintenant, si." },
  {
    mot: "mais il y a beaucoup de travail,",
    dit: "C’est vrai, et ça va dans le devis. Pas besoin de se défendre.",
  },
  { mot: "pour ce projet, c’est 450 €" },
  { mot: "mais on peut s’arranger,", dit: "Personne n’a encore rien demandé." },
  { mot: "enfin, c’est vous qui voyez,", dit: "Oui, elle voit très bien toute seule." },
  { mot: "sans pression, hein,", dit: "Il n’y avait pas de pression avant cette phrase." },
  { mot: "et si c’est trop, je comprends,", dit: "Si c’est trop, elle saura vous le dire." },
  { mot: "voilà, voilà.", dit: "Le bruit que fait une phrase qui ne sait pas comment finir." },
];
const TOTAL = MORCEAUX.filter((m) => m.dit).length;

/** Le prix tapé, ou 450 tant qu'il ne veut rien dire. */
function lirePrix(texte: string) {
  const p = parseFloat(texte.replace(/[\s\u00a0\u202f€]/g, "").replace(",", "."));
  return p > 0 ? p : 450;
}

export function Boutons() {
  const jeu = useRef<HTMLElement>(null);
  const [otes, setOtes] = useState<number[]>([]);
  const [partis, setPartis] = useState<number[]>([]);
  const [prix, setPrix] = useState("");
  const [retour, setRetour] = useState("");

  const fini = otes.length === TOTAL;
  const montant = lirePrix(prix);
  const nue = `Pour ce projet, c’est ${montant
    .toLocaleString("fr-FR", {
      minimumFractionDigits: Number.isInteger(montant) ? 0 : 2,
      maximumFractionDigits: 2,
    })
    .replace(/\u202f/g, "\u00a0")}\u00a0€.`;

  function appuyer(i: number) {
    if (partis.includes(i)) return;
    setPartis((p) => [...p, i]);
    setRetour(MORCEAUX[i].dit ?? "");
    // Le bouton s'enfonce, puis disparaît.
    setTimeout(() => {
      setOtes((o) => [...o, i]);
      if (partis.length + 1 === TOTAL) jeu.current?.scrollIntoView();
    }, 170);
  }

  async function copier() {
    try {
      await navigator.clipboard.writeText(nue);
      setRetour("C’est copié. Collez-la telle quelle, sans rien ajouter derrière.");
    } catch {
      setRetour("La copie n’a pas marché. Sélectionnez le texte à la main.");
    }
  }

  function remettre() {
    setOtes([]);
    setPartis([]);
    setPrix("");
    setRetour("");
  }

  return (
    <section className="bt-scene" ref={jeu}>
      <h1 className={fini ? "bt-cache" : ""}>Vendre, ça donne des boutons</h1>
      <p className="bt-consigne">
        {typo(
          fini
            ? "Voilà, c’est tout. C’est la même phrase, sans les boutons."
            : "Quelqu’un vient de demander un prix, et voilà la réponse. Appuyez sur tout ce qui ne sert à rien.",
        )}
      </p>
      {fini ? (
        <p className="bt-phrase bt-nue">{nue}</p>
      ) : (
        <p className="bt-phrase">
          {MORCEAUX.map((m, i) =>
            otes.includes(i) ? null : (
              <Fragment key={m.mot}>
                {m.dit ? (
                  <button
                    type="button"
                    className={partis.includes(i) ? "bt-parti" : ""}
                    onClick={() => appuyer(i)}
                  >
                    {m.mot}
                  </button>
                ) : (
                  <span>{typo(m.mot)}</span>
                )}{" "}
              </Fragment>
            ),
          )}
        </p>
      )}
      <p className="bt-retour" aria-live="polite">
        {typo(retour)}
      </p>
      {fini && (
        <>
          <div className="bt-tien">
            <label htmlFor="bt-prix">{typo("Et vous, c’est combien ?")}</label>
            <input
              id="bt-prix"
              inputMode="decimal"
              maxLength={7}
              placeholder="450"
              autoComplete="off"
              value={prix}
              onChange={(e) => {
                setPrix(e.target.value);
                setRetour("Lisez-la une fois à voix haute, et taisez-vous après.");
              }}
            />
          </div>
          <div className="bt-suite">
            <button type="button" className="pill" onClick={copier}>
              Copier ma phrase
            </button>
            <button type="button" className="pill discret" onClick={remettre}>
              Remettre les boutons
            </button>
          </div>
        </>
      )}
    </section>
  );
}
