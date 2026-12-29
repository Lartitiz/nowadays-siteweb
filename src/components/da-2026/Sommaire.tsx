import { useEffect, useState } from "react";

import { typo } from "@/components/da-2026/Briques";

type Partie = { id: string; titre: string };

function Liens({ parties, ici }: { parties: Partie[]; ici?: string }) {
  return (
    <ol>
      {parties.map((p) => (
        <li key={p.id}>
          <a href={`#${p.id}`} aria-current={p.id === ici ? "location" : undefined}>
            {typo(p.titre)}
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * « Dans cet article » : à gauche du texte sur ordinateur, où il suit la lecture,
 * et replié au-dessus du texte sur téléphone. Un seul des deux est affiché.
 */
export function Sommaire({ parties }: { parties: Partie[] }) {
  const [ici, setIci] = useState<string>();

  useEffect(() => {
    const titres = parties
      .map((p) => document.getElementById(p.id))
      .filter((t): t is HTMLElement => t !== null);
    let attente = 0;
    const suivre = () => {
      cancelAnimationFrame(attente);
      attente = requestAnimationFrame(() => {
        const passes = titres.filter((t) => t.getBoundingClientRect().top < innerHeight * 0.35);
        setIci(passes.at(-1)?.id);
      });
    };
    suivre();
    addEventListener("scroll", suivre, { passive: true });
    return () => {
      cancelAnimationFrame(attente);
      removeEventListener("scroll", suivre);
    };
  }, [parties]);

  return (
    <div className="sommaire">
      <nav aria-label="Dans cet article">
        <p>Dans cet article</p>
        <Liens parties={parties} ici={ici} />
      </nav>
      <details>
        <summary>Dans cet article</summary>
        <Liens parties={parties} />
      </details>
    </div>
  );
}
