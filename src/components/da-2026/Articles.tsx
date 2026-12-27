import { Link } from "@tanstack/react-router";

import { typo } from "@/components/da-2026/Briques";
import type { ArticleListItem } from "@/lib/articles.functions";
import { dateFr } from "@/lib/date-fr";
import { imageSize } from "@/lib/image-sizes";

/** Grille d'articles : la page du blog et « À lire aussi ». */
export function Articles({ articles }: { articles: ArticleListItem[] }) {
  return (
    <ul className="articles">
      {articles.map((a) => (
        <li key={a.slug}>
          <Link to="/blog/$slug" params={{ slug: a.slug }}>
            {a.cover_url && (
              <img
                src={a.cover_url}
                {...imageSize(a.cover_url)}
                alt={a.cover_alt ?? ""}
                loading="lazy"
              />
            )}
            <h3>{typo(a.title)}</h3>
            {a.excerpt && <p>{typo(a.excerpt)}</p>}
            <small>{dateFr(a.published_at)}</small>
          </Link>
        </li>
      ))}
    </ul>
  );
}
