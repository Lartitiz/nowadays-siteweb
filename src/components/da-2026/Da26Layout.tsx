import type { ReactNode } from "react";
import { CALENDLY_AGENCY_URL, CALENDLY_BINOME_URL } from "@/lib/links";
import { Da26Header } from "./Da26Header";
import { Da26Footer } from "./Da26Footer";

// Gabarit de la direction artistique 2026 : en-tête, contenu, vichy, pied de page.
//
// Il pose la classe .da26, dont dépendent toutes les règles de
// src/styles/da-2026/ (socle.css et pages.css sont chargées par __root.tsx).
//
// Une feuille de style reste chargée quand on passe d'une page à l'autre. `page` dit
// donc quelle feuille s'applique ici, pour qu'elles ne se mélangent pas :
// interieur → pages.css, accueil → accueil.css, deleguer → deleguer.css,
// offre → aucune des trois (ensemble.css a son propre cadre, #ensemble).
type Page = "interieur" | "accueil" | "deleguer" | "offre";

// Sur les pages d'offres, « On en parle ? » ouvre directement le rendez-vous de l'offre.
const RDV: Partial<Record<Page, string>> = {
  offre: CALENDLY_BINOME_URL,
  deleguer: CALENDLY_AGENCY_URL,
};

export function Da26Layout({
  children,
  page = "interieur",
}: {
  children: ReactNode;
  page?: Page;
}) {
  return (
    <div className={`da26 ${page}`} id="haut">
      <a href="#principal" className="skip">
        Aller au contenu
      </a>
      <Da26Header rdv={RDV[page]} />
      <main id="principal" className="wrap">
        {children}
      </main>
      <div className="vichy" aria-hidden="true" />
      <Da26Footer />
    </div>
  );
}
