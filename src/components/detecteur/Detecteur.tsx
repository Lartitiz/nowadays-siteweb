import { useCallback, useEffect, useRef, useState } from "react";
import { typo } from "@/components/da-2026/Briques";
import { PHRASES } from "@/lib/detecteur";

const DUREE = 3400;
/** Jusqu'ici, tous les tracés se ressemblent : on ne devine rien avant la fin. */
const BASCULE = 0.62;

const mouvementReduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Hauteur du tracé, entre -1 et 1 environ, au point x (0 à 1). */
function hauteur(x: number, vrai: boolean, frequence: number) {
  if (x < 0.04) return 0;
  const f = x * frequence;
  const bruit = Math.sin(f * 61) * 0.45 + Math.sin(f * 137 + 1) * 0.35 + Math.sin(f * 23 + 2) * 0.3;
  const montee = 0.1 + 0.34 * (Math.min(x, BASCULE) / BASCULE) ** 2;
  if (x < BASCULE) return bruit * montee * Math.min(1, (x - 0.04) * 20);
  if (vrai) return bruit * montee * Math.exp(-(x - BASCULE) * 26);
  const affole = Math.sin(f * 190) * 0.72 + Math.sin(f * 311) * 0.42;
  return affole * Math.min(1.9, 0.4 + (x - BASCULE) * 12) * (x > 0.95 ? (1 - x) * 20 : 1);
}

function dessiner(toile: HTMLCanvasElement, avance: number, vrai: boolean) {
  const l = toile.clientWidth;
  const h = toile.clientHeight;
  const g = toile.getContext("2d");
  if (!l || !g) return;
  const d = Math.min(window.devicePixelRatio || 1, 2);
  toile.width = l * d;
  toile.height = h * d;
  g.scale(d, d);
  const milieu = h / 2;
  const ampleur = h * (vrai ? 0.46 : 0.25);
  const frequence = Math.max(1, l / 620);
  const y = (x: number) => milieu + hauteur(x, vrai, frequence) * ampleur;
  g.lineWidth = 2;
  g.lineJoin = "round";
  g.strokeStyle = g.fillStyle = getComputedStyle(toile).color;
  g.beginPath();
  g.moveTo(0, milieu);
  for (let x = 0; x <= l * avance; x += 1.5) g.lineTo(x, y(x / l));
  g.stroke();
  if (avance > 0 && avance < 1) {
    g.beginPath();
    g.arc(l * avance, y(avance), 6, 0, 7);
    g.fill();
  }
  g.globalAlpha = 0.35;
  g.beginPath();
  g.moveTo(l * avance, milieu);
  g.lineTo(l, milieu);
  g.stroke();
}

export function Detecteur() {
  const [enCours, setEnCours] = useState<number | null>(null);
  const [testees, setTestees] = useState<number[]>([]);
  const [trouve, setTrouve] = useState(false);
  const toiles = useRef<(HTMLCanvasElement | null)[]>([]);
  const verdicts = useRef<(HTMLDivElement | null)[]>([]);
  const avances = useRef(PHRASES.map(() => 0));
  const image = useRef(0);
  const reste = PHRASES.length - testees.length;

  const redessiner = useCallback(() => {
    toiles.current.forEach((t, i) => t && dessiner(t, avances.current[i], PHRASES[i].vrai));
  }, []);

  function tester(i: number) {
    if (enCours !== null || testees.includes(i)) return;
    const { vrai } = PHRASES[i];
    const calme = mouvementReduit();
    setEnCours(i);
    toiles.current[i]?.scrollIntoView({ block: "center", behavior: calme ? "auto" : "smooth" });
    let debut: number | undefined;
    const avancer = (t: number) => {
      debut ??= t;
      const u = calme ? 1 : Math.min(1, (t - debut) / DUREE);
      avances.current[i] = u;
      if (!vrai && u > BASCULE + 0.06) setTrouve(true);
      const toile = toiles.current[i];
      if (toile) dessiner(toile, u, vrai);
      if (u < 1) {
        image.current = requestAnimationFrame(avancer);
        return;
      }
      setEnCours(null);
      setTestees((deja) => [...deja, i]);
    };
    image.current = requestAnimationFrame(avancer);
  }

  // Les tracés prennent la couleur du texte : on les refait quand le fond change.
  useEffect(() => {
    redessiner();
    window.addEventListener("resize", redessiner);
    return () => window.removeEventListener("resize", redessiner);
  }, [redessiner, trouve]);

  useEffect(() => {
    const derniere = testees.at(-1);
    if (derniere !== undefined) verdicts.current[derniere]?.focus({ preventScroll: true });
  }, [testees]);

  // Dans l'e-mail, chaque phrase a son lien : la page s'ouvre et la teste aussitôt.
  const testerRef = useRef(tester);
  testerRef.current = tester;
  useEffect(() => {
    // MailerLite peut coller son suivi (?utm…) après l'ancre : on ne lit que le début.
    const ancre = window.location.hash.slice(1).split(/[?&]/)[0];
    const i = PHRASES.findIndex((p) => p.slug === ancre);
    const attente = i < 0 ? 0 : window.setTimeout(() => testerRef.current(i), 500);
    return () => {
      window.clearTimeout(attente);
      cancelAnimationFrame(image.current);
    };
  }, []);

  let consigne = "Deux phrases sont vraies, une est fausse. Touchez celle qui ment.";
  if (trouve && testees.length)
    consigne = reste
      ? "Les autres sont vraies. Touchez-les pour connaître l'histoire."
      : "Vous savez tout.";
  else if (reste === 2) consigne = "Raté, celle-ci est vraie. Il en reste deux.";
  else if (reste === 1) consigne = "Vraie aussi. Vous savez laquelle il reste.";

  function titreVerdict(i: number) {
    const rang = testees.indexOf(i);
    if (!PHRASES[i].vrai) return rang === 0 ? "Bien vu, je mens." : "C'est faux, je mens.";
    const mensonge = testees.findIndex((t) => !PHRASES[t].vrai);
    return mensonge >= 0 && mensonge < rang ? "C'est vrai." : "Raté, c'est vrai.";
  }

  function invitation(i: number) {
    if (enCours === i) return "Je vérifie…";
    return trouve && enCours === null ? "Lire la vraie histoire" : "C'est celle-ci";
  }

  return (
    <section className={trouve ? "scene trouve" : "scene"}>
      <h1>
        Le détecteur <em>de mensonges</em>
      </h1>
      <p className="consigne">{typo(consigne)}</p>
      {PHRASES.map((p, i) => {
        const finie = testees.includes(i);
        return (
          <div
            key={p.slug}
            className={p.vrai ? "piste" : trouve ? "piste menteuse affolee" : "piste menteuse"}
          >
            <button type="button" disabled={finie} onClick={() => tester(i)}>
              <span className="phrase">{typo(p.texte)}</span>
              {!finie && <span className="invitation">{typo(invitation(i))}</span>}
            </button>
            <canvas
              aria-hidden="true"
              ref={(el) => {
                toiles.current[i] = el;
              }}
            />
            {finie && (
              <div
                className="verdict"
                tabIndex={-1}
                ref={(el) => {
                  verdicts.current[i] = el;
                }}
              >
                <h2>{typo(titreVerdict(i))}</h2>
                <p>{typo(p.histoire)}</p>
              </div>
            )}
          </div>
        );
      })}
      {trouve && enCours === null && (
        <a href="#a-vous" className="pill">
          Fabriquer mon propre jeu
        </a>
      )}
      <noscript>
        {PHRASES.map((p) => (
          <p key={p.slug}>
            {typo(`${p.texte} ${p.vrai ? "C'est vrai." : "C'est faux."} ${p.histoire}`)}
          </p>
        ))}
      </noscript>
    </section>
  );
}
