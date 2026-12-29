import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

import {
  activerGoogle,
  couperGoogle,
  garderChoix,
  lireChoix,
  surReouverture,
  type Choix,
} from "@/lib/consentement";

/*
 * La question sur Google Analytics. Les deux réponses ont le même bouton, la
 * même taille et la même place : refuser doit être aussi simple qu'accepter.
 */

// /coulisses est privée. Calendly peut ajouter le nom et l'e-mail de la
// personne à l'adresse de /merci-rdv : cette page ne part jamais chez Google.
// /carnet/invitation n'a pas le pied de page qui permet de changer d'avis.
const SANS_GOOGLE = ["/coulisses", "/merci-rdv", "/carnet/invitation"];

// Hauteur du bandeau sur téléphone (200 px) et sa marge du bas.
const HAUTEUR_TELEPHONE = 210;

export function Cookies() {
  const chemin = useRouterState({ select: (s) => s.location.pathname });
  const exclu = SANS_GOOGLE.includes(chemin.replace(/\/+$/, ""));
  const [ouvert, setOuvert] = useState(false);
  const boite = useRef<HTMLElement>(null);
  const retour = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (exclu) return;
    const choix = lireChoix();
    if (choix === "oui") activerGoogle();
    if (choix !== null) return;

    // Sur téléphone, la question ne couvre jamais un formulaire d'inscription
    // du premier écran (guides) : elle attend qu'il soit remonté au-dessus.
    const formulaire = document.querySelector("main form");
    const telephone = window.matchMedia("(max-width: 760px)").matches;
    function gene() {
      if (!telephone || !formulaire) return false;
      const { top, bottom } = formulaire.getBoundingClientRect();
      return top < window.innerHeight && bottom > window.innerHeight - HAUTEUR_TELEPHONE;
    }
    if (!gene()) {
      setOuvert(true);
      return;
    }
    setOuvert(false);
    function surDefilement() {
      if (gene()) return;
      window.removeEventListener("scroll", surDefilement);
      setOuvert(true);
    }
    window.addEventListener("scroll", surDefilement, { passive: true });
    return () => window.removeEventListener("scroll", surDefilement);
  }, [exclu, chemin]);

  useEffect(
    () =>
      surReouverture(() => {
        retour.current = document.activeElement as HTMLElement | null;
        setOuvert(true);
        requestAnimationFrame(() => boite.current?.focus());
      }),
    [],
  );

  if (!ouvert) return null;

  function repondre(choix: Choix) {
    garderChoix(choix);
    if (choix === "non") couperGoogle();
    else if (!exclu) activerGoogle();
    setOuvert(false);
    retour.current?.focus({ preventScroll: true });
    retour.current = null;
  }

  return (
    <div className="da26 cookies-cadre">
      <section className="cookies" aria-labelledby="cookies-titre" tabIndex={-1} ref={boite}>
        <h2 id="cookies-titre">Je peux compter votre visite&nbsp;?</h2>
        <p>
          Avec votre accord, Google Analytics dépose des cookies pour me dire quelles pages sont
          lues et d’où viennent les visites. Aucune publicité. Si vous refusez, le site marche
          pareil, et vous pouvez changer d’avis en bas de chaque page.{" "}
          <a href="/mentions-legales#cookies">En savoir plus</a>
        </p>
        <div className="cookies-choix">
          <button type="button" className="pill" onClick={() => repondre("non")}>
            Refuser
          </button>
          <button type="button" className="pill" onClick={() => repondre("oui")}>
            Accepter
          </button>
        </div>
      </section>
    </div>
  );
}
