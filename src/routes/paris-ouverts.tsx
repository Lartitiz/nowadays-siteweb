import { createFileRoute } from "@tanstack/react-router";
import { ParisOuverts } from "@/components/jeux-emails/ParisOuverts";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { absoluteUrl } from "@/lib/site";
import feuille from "@/styles/da-2026/paris-ouverts.css?url";

const TITRE = "Les paris sont ouverts";
const DESCRIPTION = "Deux posts, une mise, et les j’aime qui montent.";

/*
 * Le jeu de l'e-mail 16 du cours (« Le post qui a mieux marché que l'annonce »). Hors menu, hors sitemap et
 * hors Google : on y arrive seulement par le lien de l'e-mail.
 */
export const Route = createFileRoute("/paris-ouverts")({
  head: () => ({
    meta: [
      { title: `${TITRE} | Nowadays` },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/paris-ouverts") },
      { name: "twitter:title", content: TITRE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/paris-ouverts") },
      { rel: "stylesheet", href: feuille },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Da26Layout>
      <div className="paris-ouverts">
        <ParisOuverts />
      </div>
    </Da26Layout>
  );
}
