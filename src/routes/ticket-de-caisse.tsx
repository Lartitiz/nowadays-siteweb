import { createFileRoute } from "@tanstack/react-router";
import { TicketDeCaisse } from "@/components/jeux-emails/TicketDeCaisse";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { absoluteUrl } from "@/lib/site";
import feuille from "@/styles/da-2026/ticket-de-caisse.css?url";

const TITRE = "Passage en caisse";
const DESCRIPTION = "Un template, une remise, et un total qui fait zéro.";

/*
 * Le jeu de l'e-mail 4 du plan de com' (« Pourquoi ce template est gratuit »). Hors menu, hors sitemap et
 * hors Google : on y arrive seulement par le lien de l'e-mail.
 */
export const Route = createFileRoute("/ticket-de-caisse")({
  head: () => ({
    meta: [
      { title: `${TITRE} | Nowadays` },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/ticket-de-caisse") },
      { name: "twitter:title", content: TITRE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/ticket-de-caisse") },
      { rel: "stylesheet", href: feuille },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Da26Layout>
      <div className="ticket-caisse">
        <TicketDeCaisse />
      </div>
    </Da26Layout>
  );
}
