import { imageSize } from "@/lib/image-sizes";
import { typo } from "@/components/da-2026/Briques";

export type Projet = {
  name: string;
  description: string;
  image: string;
  alt?: string;
  /** Étude de cas sur le site : /etudes/<slug>. */
  slug?: string;
  /** Sinon, le site ou le compte du projet. */
  externalUrl?: string;
};

function Carte({ projet: p }: { projet: Projet }) {
  const contenu = (
    <>
      <img src={p.image} {...imageSize(p.image)} alt={p.alt ?? ""} loading="lazy" />
      <h3>{p.name}</h3>
      <p>{typo(p.description)}</p>
      {p.slug && <span className="aller">Lire l’étude de cas</span>}
      {!p.slug && p.externalUrl && <span className="aller">Voir le projet</span>}
    </>
  );
  if (p.slug) return <a href={`/etudes/${p.slug}`}>{contenu}</a>;
  if (p.externalUrl)
    return (
      <a href={p.externalUrl} target="_blank" rel="noopener noreferrer">
        {contenu}
      </a>
    );
  return <div>{contenu}</div>;
}

// Les projets racontés en détail d'abord, en grand ; les autres ensuite. Une
// photo trop petite pour être agrandie reste dans la seconde grille.
const enGrand = (p: Projet) => Boolean(p.slug) && (imageSize(p.image)?.width ?? 0) >= 600;

export function Projets({ projets }: { projets: Projet[] }) {
  return (
    <>
      <section className="bande">
        <h2 className="hors-champ">Les projets racontés en détail</h2>
        <ul className="projets">
          {projets.filter(enGrand).map((p) => (
            <li key={p.name}>
              <Carte projet={p} />
            </li>
          ))}
        </ul>
      </section>
      <section className="bande">
        <h2>
          Et <em>aussi</em>
        </h2>
        <ul className="projets suite">
          {projets
            .filter((p) => !enGrand(p))
            .map((p) => (
              <li key={p.name}>
                <Carte projet={p} />
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}
