import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { typo } from "@/components/da-2026/Briques";

/** Les lignes du ticket, dans l'ordre où elles sortent. `ecran` change le montant affiché. */
const LIGNES: { mot: string; valeur?: string; note?: string; total?: boolean; ecran?: number }[] = [
  { mot: "1 template plan de com’", valeur: "30,00", ecran: 30 },
  { mot: "Le travail qu’il y a derrière", valeur: "compris" },
  { mot: "S’être posée et avoir réfléchi", valeur: "offert" },
  { mot: "Charité mal placée", valeur: "0,00" },
  { mot: "Remise", note: "« mon métier, c’est d’aider »", valeur: "-30,00", ecran: 0 },
  { mot: "Total", valeur: "0,00 €", total: true },
  { mot: "Reste à votre charge", valeur: "le remplir" },
];
/** Le nom en haut du ticket, puis les lignes, puis le mot de la fin. */
const ETAPES = LIGNES.length + 2;

const calme = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function TicketDeCaisse() {
  const ticket = useRef<HTMLDivElement>(null);
  const caisse = useRef<HTMLDivElement>(null);
  const [sorti, setSorti] = useState(0);
  const [imprime, setImprime] = useState(false);
  const [hauteur, setHauteur] = useState(0);

  const fini = sorti === ETAPES;
  const montant =
    LIGNES.slice(0, Math.max(0, sorti - 1))
      .filter((l) => l.ecran !== undefined)
      .pop()?.ecran ?? 30;

  // Une ligne toutes les demi-secondes.
  useEffect(() => {
    if (!imprime) return;
    if (sorti === ETAPES) {
      setImprime(false);
      return;
    }
    const t = setTimeout(() => setSorti((n) => n + 1), calme() ? 0 : sorti ? 520 : 200);
    return () => clearTimeout(t);
  }, [imprime, sorti]);

  // Le papier monte de la hauteur de ce qui est imprimé, et la caisse reste à l'écran.
  useLayoutEffect(() => {
    const mesurer = () => setHauteur(sorti ? (ticket.current?.offsetHeight ?? 0) : 0);
    mesurer();
    addEventListener("resize", mesurer);
    return () => removeEventListener("resize", mesurer);
  }, [sorti]);
  useEffect(() => {
    if (!sorti || !caisse.current) return;
    const trop = caisse.current.getBoundingClientRect().bottom + 70 - innerHeight;
    if (trop > 0) scrollBy({ top: trop, behavior: calme() ? "instant" : "smooth" });
  }, [sorti, hauteur]);

  return (
    <>
      <section className="tc-scene">
        <h1>Passage en caisse</h1>
        <p className="tc-consigne">
          {typo("Un article dans votre panier : le template de plan de com’.")}
        </p>
        <div className="tc-rouleau" style={{ height: hauteur }}>
          <div className="tc-ticket" ref={ticket}>
            {sorti > 0 && <p className="tc-nom">Nowadays</p>}
            {LIGNES.slice(0, Math.max(0, sorti - 1)).map((l) => (
              <p key={l.mot} className={l.total ? "tc-ligne tc-total" : "tc-ligne"}>
                <span>
                  {l.mot}
                  {l.note && <small>{typo(l.note)}</small>}
                </span>
                <span>{l.valeur && typo(l.valeur)}</span>
              </p>
            ))}
            {fini && (
              <p className="tc-merci">
                Merci de votre visite.
                <br />
                Ni repris, ni échangé, ni payé.
              </p>
            )}
          </div>
        </div>
        <div className="tc-caisse" ref={caisse}>
          <output>{montant},00&nbsp;€</output>
          <button
            type="button"
            className="pill"
            disabled={imprime}
            onClick={() => {
              setSorti(0);
              setImprime(true);
            }}
          >
            {imprime ? "Impression…" : fini ? "Repasser en caisse" : "Sortir mon ticket"}
          </button>
        </div>
      </section>
      {fini && (
        <section className="tc-fin">
          <h2>Gardez vos 30&nbsp;€</h2>
          <p>
            Avant d’investir un seul euro dans votre communication, il faut avoir fait ce
            travail-là. Commencez par la partie diagnostic.
          </p>
        </section>
      )}
    </>
  );
}
