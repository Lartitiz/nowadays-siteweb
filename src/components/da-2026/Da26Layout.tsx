import type { ReactNode } from "react";
import { Da26Header } from "./Da26Header";
import { Da26Footer } from "./Da26Footer";

// Gabarit de la direction artistique 2026 : en-tête, contenu, vichy, pied de page.
//
// Il pose la classe .da26, dont dépendent toutes les règles de
// src/styles/da-2026/ (socle.css et pages.css sont chargées par __root.tsx).
export function Da26Layout({ children }: { children: ReactNode }) {
  return (
    <div className="da26" id="haut">
      <a href="#principal" className="skip">
        Aller au contenu
      </a>
      <Da26Header />
      <main id="principal" className="wrap">
        {children}
      </main>
      <div className="vichy" aria-hidden="true" />
      <Da26Footer />
    </div>
  );
}
