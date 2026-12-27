import type { ReactNode } from "react";
import { Tete } from "./Briques";
import { Da26Layout } from "./Da26Layout";

// CGV et mentions légales : le sommaire reste à gauche, le texte défile à droite.
// Le contenu juridique vit dans les deux routes, mot pour mot.

type Sommaire = ReadonlyArray<readonly [id: string, titre: string]>;

export function PageLegale({
  titre,
  chapo,
  miseAJour,
  sommaire,
  children,
}: {
  titre: ReactNode;
  chapo?: string;
  miseAJour: string;
  sommaire: Sommaire;
  children: ReactNode;
}) {
  return (
    <Da26Layout>
      <Tete fond="lilas" titre={titre} chapo={chapo}>
        <p className="note">Dernière mise à jour&nbsp;: {miseAJour}</p>
      </Tete>
      <div className="bande page-legale">
        <nav aria-label="Sommaire">
          <h2>Sommaire</h2>
          <ol>
            {sommaire.map(([id, label], i) => (
              <li key={id}>
                <span>{i + 1}</span>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ol>
        </nav>
        <article>{children}</article>
      </div>
    </Da26Layout>
  );
}

export function PartieLegale({
  id,
  sommaire,
  children,
}: {
  id: string;
  sommaire: Sommaire;
  children: ReactNode;
}) {
  const i = sommaire.findIndex(([cle]) => cle === id);
  return (
    <section id={id}>
      <h2>
        <em>{i + 1}</em> {sommaire[i][1]}
      </h2>
      {children}
    </section>
  );
}
