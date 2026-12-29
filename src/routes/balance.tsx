import { createFileRoute } from "@tanstack/react-router";
import { Balance } from "@/components/jeux-emails/Balance";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { absoluteUrl } from "@/lib/site";
import feuille from "@/styles/da-2026/balance.css?url";

const TITRE = "La balance";
const DESCRIPTION =
  "Votre prix d’un côté, votre travail de l’autre, et quelqu’un qui trouve ça trop cher.";

/*
 * Le jeu de l'e-mail 13 du cours (« Le mail de prospection que je n'ai pas supprimé »). Hors menu, hors sitemap et
 * hors Google : on y arrive seulement par le lien de l'e-mail.
 */
export const Route = createFileRoute("/balance")({
  head: () => ({
    meta: [
      { title: `${TITRE} | Nowadays` },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/balance") },
      { name: "twitter:title", content: TITRE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/balance") },
      { rel: "stylesheet", href: feuille },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Da26Layout>
      <div className="jeu-balance">
        <Balance />
      </div>
    </Da26Layout>
  );
}
