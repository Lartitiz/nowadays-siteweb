import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { minutesDeLecture } from "@/lib/lecture";

function getPublicClient() {
  return createClient<Database>(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
  });
}

export type ArticleBlock =
  | { type: "h1" | "h2" | "h3"; text: string }
  | { type: "p" | "quote"; text: string }
  | { type: "img"; src: string; alt: string }
  | { type: "button"; text: string; href: string }
  // Tableau comparatif. `headers` donne les en-têtes de colonnes, `rows` les
  // lignes — chaque ligne doit avoir autant de cellules que d'en-têtes, la
  // première servant de libellé de ligne (et de titre de carte sur mobile).
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  // Une phrase du texte, sortie en grand sur toute la largeur.
  | { type: "phrase"; text: string; source?: string }
  // Un chiffre du texte, sorti en grand à côté de son explication.
  | { type: "chiffre"; valeur: string; text: string }
  // Liste à puces. Un émoji en tête de ligne remplace la puce.
  | { type: "liste"; items: string[] }
  // Schéma dessiné dans le code (SchemasArticles.tsx et SchemasEnPlus.tsx).
  | { type: "schema"; id: string }
  // Appel à l'action au fil du texte : une phrase et un bouton.
  | { type: "cta"; text: string; label: string; href: string };

export type ArticleListItem = {
  slug: string;
  title: string;
  excerpt: string | null;
  cover_url: string | null;
  cover_alt: string | null;
  author: string;
  published_at: string;
  /** Temps de lecture, pour les articles dont le texte est dans le site. */
  minutes?: number;
};

export type ArticleFull = ArticleListItem & {
  content: ArticleBlock[];
  /** Mots du titre à passer en italique. */
  accent?: string;
  /** Sous le titre de l'article ; à défaut, l'extrait. */
  intro?: string;
  /** « Si vous n'avez qu'une minute » : l'essentiel, en deux à quatre lignes. */
  resume?: string[];
  seo_title: string | null;
  seo_description: string | null;
  /** Sert à renseigner `dateModified` : Google privilégie le contenu tenu à jour. */
  updated_at: string | null;
};

export const listArticles = createServerFn({ method: "GET" }).handler(
  async (): Promise<ArticleListItem[]> => {
    const { data, error } = await getPublicClient()
      .from("articles" as never)
      .select("slug, title, excerpt, cover_url, cover_alt, author, published_at")
      .order("published_at", { ascending: false });
    if (error) throw new Error(error.message);
    const { articlesDuSiteSeul, avecVersionDuSite } = await import("./articles-contenu.server");
    const enBase = (data ?? []) as unknown as ArticleListItem[];
    const tous = [...enBase, ...articlesDuSiteSeul(enBase.map((a) => a.slug))].sort(
      (a, b) => Date.parse(b.published_at) - Date.parse(a.published_at),
    );
    return tous.map((a) => {
      const { slug, title, excerpt, cover_url, cover_alt, author, published_at, content } =
        avecVersionDuSite<ArticleListItem & Partial<Pick<ArticleFull, "content">>>(a);
      const minutes = content && minutesDeLecture(content);
      return { slug, title, excerpt, cover_url, cover_alt, author, published_at, minutes };
    });
  },
);

export const getArticleBySlug = createServerFn({ method: "GET" })
  .inputValidator((input) => z.object({ slug: z.string().min(1).max(200) }).parse(input))
  .handler(async ({ data }): Promise<ArticleFull | null> => {
    const { data: row, error } = await getPublicClient()
      .from("articles" as never)
      .select(
        "slug, title, excerpt, cover_url, cover_alt, author, published_at, content, seo_title, seo_description, updated_at",
      )
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    const { articlesDuSiteSeul, avecVersionDuSite } = await import("./articles-contenu.server");
    if (!row) return articlesDuSiteSeul([]).find((a) => a.slug === data.slug) ?? null;
    return avecVersionDuSite(row as unknown as ArticleFull);
  });
