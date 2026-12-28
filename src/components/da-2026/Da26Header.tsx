import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LienAccueil } from "./LienAccueil";

// rdv : l'adresse du rendez-vous de la page ; sans elle, le bouton mène à celui de l'accueil.
export function Da26Header({ rdv }: { rdv?: string | undefined }) {
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ouvert) return;
    function surEchap(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOuvert(false);
      bouton.current?.focus();
    }
    document.addEventListener("keydown", surEchap);
    return () => document.removeEventListener("keydown", surEchap);
  }, [ouvert]);

  return (
    <header className="wrap">
      <nav
        id="menu"
        aria-label="Navigation principale"
        className={ouvert ? "on" : undefined}
        onClick={() => setOuvert(false)}
      >
        <Link to="/accompagnement-communication">Faire ensemble</Link>
        <Link to="/cooperative-asso">Déléguer</Link>
        {/* Sur ordinateur, « À propos » est à droite du logo : voir plus bas. */}
        <Link to="/a-propos" className="menu-seul">
          À propos
        </Link>
      </nav>
      <LienAccueil ancre="haut" className="brand">
        <img src="/da-2026/nowadays.jpg" width={356} height={121} alt="Nowadays Agency, accueil" />
      </LienAccueil>
      <div className="droite">
        <Link to="/a-propos">À propos</Link>
        {rdv ? (
          <a href={rdv} className="pill solid" target="_blank" rel="noopener">
            On en parle ?
          </a>
        ) : (
          <LienAccueil ancre="rdv" className="pill solid">
            On en parle ?
          </LienAccueil>
        )}
      </div>
      <button
        ref={bouton}
        type="button"
        className="menu-bouton"
        aria-expanded={ouvert}
        aria-controls="menu"
        onClick={() => setOuvert((v) => !v)}
      >
        {ouvert ? "Fermer" : "Menu"}
      </button>
    </header>
  );
}
