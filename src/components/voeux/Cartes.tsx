import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { typo } from "@/components/da-2026/Briques";
import { LienAccueil } from "@/components/da-2026/LienAccueil";
import { absoluteUrl } from "@/lib/site";
import { CARTES, type Carte } from "@/lib/voeux";

function Recto({ carte, petite = false }: { carte: Carte; petite?: boolean }) {
  return (
    <span className="carte recto">
      <img
        src={`/da-2026/voeux/${carte.slug}${petite ? "-petite" : ""}.webp`}
        width={688}
        height={1024}
        alt=""
      />
      <span className="titre">
        <i>{carte.numero}</i>
        {typo(carte.titre)}
      </span>
    </span>
  );
}

/**
 * La carte se montre, puis se retourne toute seule : l'animation est en CSS, le vœu
 * s'affiche donc aussi sans JavaScript. Ensuite, un clic la retourne dans les deux sens.
 */
export function CarteARetourner({ carte }: { carte: Carte }) {
  const [cote, setCote] = useState<"recto" | "verso" | null>(null);
  return (
    <div className="scene">
      <button
        type="button"
        className="flip"
        data-cote={cote ?? undefined}
        onClick={() => setCote((c) => (c === "recto" ? "verso" : "recto"))}
      >
        <Recto carte={carte} />
        <span className={`carte verso ${carte.fond}`}>
          <span>Je vous souhaite</span>
          <span className="voeu">{typo(carte.voeu)}</span>
          <span>Belle année 2027. Laetitia</span>
        </span>
      </button>
    </div>
  );
}

export function Choix({ saufSlug }: { saufSlug?: string }) {
  return (
    <ul className="choix">
      {CARTES.filter((c) => c.slug !== saufSlug).map((c) => (
        <li key={c.slug}>
          <Link to="/voeux/$carte" params={{ carte: c.slug }}>
            <Recto carte={c} petite />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Partager({ carte }: { carte: Carte }) {
  const [copie, setCopie] = useState(false);
  const url = absoluteUrl(`/voeux/${carte.slug}`);

  async function partager() {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Une carte pour 2027", url });
        return;
      } catch (e) {
        // La personne a refermé la fenêtre de partage : on ne fait rien d'autre.
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopie(true);
      setTimeout(() => setCopie(false), 3000);
    } catch {
      window.prompt("Le lien de la carte, à copier :", url);
    }
  }

  return (
    <button type="button" className="pill solid" onClick={() => void partager()}>
      <span aria-live="polite">
        {copie ? "Lien copié, à coller où vous voulez" : typo("Envoyer cette carte à quelqu'un")}
      </span>
    </button>
  );
}

export function Signature() {
  return (
    <div className="signature">
      <p>
        Ces cartes viennent de Laetitia, de Nowadays Agency. Chaque semaine, j’envoie aussi{" "}
        <LienAccueil ancre="voix-off">La Voix Off</LienAccueil>, un e-mail avec des conseils pour
        faire grandir votre compte Instagram.
      </p>
      <p className="small">Illustrations imaginées par Laetitia et générées avec une IA.</p>
    </div>
  );
}
