import { Link, useRouterState } from "@tanstack/react-router";

import { Bande, typo } from "@/components/da-2026/Briques";
import { getEtudeNeighbours } from "@/lib/etudes-index";

// Navigation de bas d'étude de cas : projet précédent / suivant dans la même
// famille, puis un rappel de l'offre correspondante et de la page de liste.
//
// Le slug est lu dans l'URL plutôt que passé en prop : pas de slug à tenir à
// jour à deux endroits. Si l'étude n'est pas dans l'index, le bloc ne
// s'affiche pas.
export function CaseStudyNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const n = getEtudeNeighbours(pathname);
  if (!n) return null;

  return (
    <Bande>
      {/* role="navigation" plutôt qu'un <nav> : socle.css met en forme toute
          balise nav comme le menu de l'en-tête. */}
      <div role="navigation" aria-label="Autres projets">
        <div className="aplats portes">
          <Link to={n.prev.path} data-fond="brume">
            <p>Projet précédent</p>
            <div>
              <h2>{n.prev.brand}</h2>
              <p>{typo(n.prev.teaser)}</p>
            </div>
          </Link>
          <Link to={n.next.path} data-fond="lilas">
            <p>Projet suivant</p>
            <div>
              <h2>{n.next.brand}</h2>
              <p>{typo(n.next.teaser)}</p>
            </div>
          </Link>
        </div>
        <p className="sous-portes centre">
          Un projet comme celui-là, pour vous&nbsp;? <Link to={n.offerPath}>{n.offerLabel}</Link>,
          ou{" "}
          <Link to={n.listingPath}>
            {n.listingLabel.charAt(0).toLowerCase() + n.listingLabel.slice(1)}
          </Link>
          .
        </p>
      </div>
    </Bande>
  );
}
