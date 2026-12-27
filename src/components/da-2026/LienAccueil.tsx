import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

type Ancre = "haut" | "offres" | "projets" | "manifeste" | "voix-off" | "rdv";

// Lien vers une section de l'accueil. Il fonctionne aussi depuis une autre page,
// et n'est annoncé « page courante » que si l'ancre correspond.
export function LienAccueil({
  ancre,
  className,
  children,
}: {
  ancre: Ancre;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      to="/"
      hash={ancre}
      activeOptions={{ includeHash: true }}
      {...(className ? { className } : {})}
    >
      {children}
    </Link>
  );
}
