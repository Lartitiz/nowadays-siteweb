import type { ArticleBlock } from "@/lib/articles.functions";

/** Le texte sans sa mise en forme : gras, italique, liens, émojis, numéro en tête. */
function sansMiseEnForme(texte: string): string {
  return texte
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*+/g, "")
    .replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, "")
    .replace(/^\s*(?:\d+|[IVX]+)\s*[-.]\s*/, "")
    .trim();
}

/** Adresse d'un intertitre dans la page. */
export function ancre(titre: string): string {
  return sansMiseEnForme(titre)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Les grandes parties de l'article, pour « Dans cet article ». */
export function sommaire(content: ArticleBlock[]): Array<{ id: string; titre: string }> {
  return content.flatMap((b) =>
    b.type === "h2" || b.type === "h1"
      ? [{ id: ancre(b.text), titre: sansMiseEnForme(b.text) }]
      : [],
  );
}

/** Temps de lecture, à 230 mots par minute. */
export function minutesDeLecture(content: ArticleBlock[]): number {
  const mots = content
    .flatMap((b) => [
      "text" in b ? b.text : "",
      ...(b.type === "liste" ? b.items : []),
      ...(b.type === "table" ? [...b.headers, ...b.rows.flat()] : []),
    ])
    .map((t) => t.replace(/\]\([^)]*\)/g, "]"))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(mots / 230));
}
