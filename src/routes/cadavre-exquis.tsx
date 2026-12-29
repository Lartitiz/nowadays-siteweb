import { createFileRoute } from "@tanstack/react-router";
import { CadavreExquis } from "@/components/cadavre-exquis/CadavreExquis";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { absoluteUrl } from "@/lib/site";
import cadavreCss from "@/styles/da-2026/cadavre-exquis.css?url";

const TITRE = "Le cadavre exquis";
const DESCRIPTION = "Trois bandes de papier à faire glisser, et vous avez une idée de post.";

/*
 * Le jeu de l'e-mail « 31 idées de posts » (séquence Plan de com'). Hors menu, hors
 * sitemap et hors Google : on y arrive seulement par le lien de l'e-mail.
 */
export const Route = createFileRoute("/cadavre-exquis")({
  head: () => ({
    meta: [
      { title: `${TITRE} | Nowadays` },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/cadavre-exquis") },
      { name: "twitter:title", content: TITRE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/cadavre-exquis") },
      { rel: "stylesheet", href: cadavreCss },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Da26Layout>
      <div className="cadavre">
        <CadavreExquis />
      </div>
    </Da26Layout>
  );
}
