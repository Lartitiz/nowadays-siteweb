import { BINOME_PRICING } from "./binome-pricing";
import type { ArticleBlock, ArticleFull } from "./articles.functions";

/**
 * Le texte des articles du blog vit dans src/content/articles/<slug>.json depuis
 * la refonte du 29/12/2026. Supabase garde la liste des articles, leur titre, leur
 * date et leur auteur·ice ; ce qui est écrit dans un fichier JSON l'emporte sur la base.
 * Un article sans fichier s'affiche tel qu'il est en base.
 */
type VersionDuSite = Partial<
  Pick<
    ArticleFull,
    | "excerpt"
    | "cover_url"
    | "cover_alt"
    | "seo_title"
    | "seo_description"
    | "accent"
    | "intro"
    | "resume"
  >
> & { updated_at: string; content: ArticleBlock[] };

const FICHIERS = import.meta.glob<VersionDuSite>("../content/articles/*.json", {
  eager: true,
  import: "default",
});

const PRIX = `${BINOME_PRICING.monthlyTtc} par mois (${BINOME_PRICING.monthlyHt} par mois)`;

const VERSIONS = new Map(
  Object.entries(FICHIERS).map(([chemin, version]) => [
    chemin.replace(/^.*\/|\.json$/g, ""),
    {
      ...version,
      // Le prix de Ta Binôme de Com' ne s'écrit qu'à un endroit : binome-pricing.ts.
      content: version.content.map((b) =>
        b.type === "p" ? { ...b, text: b.text.replace("{{prixBinome}}", PRIX) } : b,
      ),
    },
  ]),
);

export function avecVersionDuSite<T extends { slug: string }>(article: T): T {
  return { ...article, ...VERSIONS.get(article.slug) };
}

/** Date de la dernière modification, pour le plan du site. */
export function dateVersionDuSite(slug: string): string | undefined {
  return VERSIONS.get(slug)?.updated_at;
}
