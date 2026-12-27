import { BINOME_PRICING } from "./binome-pricing";
import type { ArticleBlock, ArticleFull } from "./articles.functions";

const ARTICLE_SLUG = "alternative-formation-instagram";
const ARTICLE_LINK = "[Ta Binôme de Com'](/accompagnement-communication)";
const OLD_PRICE = "325 € HT par mois (390 € TTC)";
const NEW_PRICE = `${BINOME_PRICING.monthlyTtc} par mois (${BINOME_PRICING.monthlyHt} par mois)`;

/** Met à jour le seul bloc de prix Binôme de l'article ciblé, côté serveur. */
export function withCurrentBinomeArticlePrice(article: ArticleFull): ArticleFull {
  if (article.slug !== ARTICLE_SLUG) return article;

  let changed = false;
  const content = article.content.map((block): ArticleBlock => {
    if (
      block.type !== "p" ||
      !block.text.includes(ARTICLE_LINK) ||
      !block.text.includes(OLD_PRICE)
    ) {
      return block;
    }
    changed = true;
    return { ...block, text: block.text.replace(OLD_PRICE, NEW_PRICE) };
  });

  return changed ? { ...article, content } : article;
}
