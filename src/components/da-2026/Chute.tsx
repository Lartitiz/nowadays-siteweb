import { useEffect, useRef, type ReactNode } from "react";
import { activerChute } from "./chute";

export type MotQuiTombe = { mot: string; grand?: boolean; accent?: boolean };

// Haut de page où des mots tombent et s'empilent sous le texte.
//
// Les enfants (titre, texte, bouton) restent lisibles : le tas ne les touche
// jamais. Sans script, ou si le moteur ne se charge pas, les mots sont rangés en
// bas du bloc. La page charge aussi src/styles/da-2026/chute.css. Les couleurs se
// règlent avec --chute-fond, --chute-mot, --chute-encre et --chute-accent.
export function Chute({
  mots,
  label,
  className,
  children,
}: {
  mots: MotQuiTombe[];
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const bloc = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bloc.current) return activerChute(bloc.current);
  }, []);

  return (
    <div className="chute" ref={bloc}>
      <div className={`chute-texte${className ? ` ${className}` : ""}`}>{children}</div>
      <ul className="chute-mots" aria-label={label}>
        {mots.map(({ mot, grand, accent }) => (
          <li
            key={mot}
            className={
              [grand && "grand", accent && "accent"].filter(Boolean).join(" ") || undefined
            }
          >
            {mot}
          </li>
        ))}
      </ul>
    </div>
  );
}
