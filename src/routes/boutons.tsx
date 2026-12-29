import { createFileRoute } from "@tanstack/react-router";
import { Boutons } from "@/components/jeux-emails/Boutons";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { absoluteUrl } from "@/lib/site";
import boutonsCss from "@/styles/da-2026/boutons.css?url";

const TITRE = "Vendre, ça donne des boutons";
const DESCRIPTION = "Un prix, huit excuses, et vous appuyez dessus pour les enlever.";

/*
 * Le jeu de l'e-mail 2 du cours (« Vendre, ça me donnait des boutons »). Hors menu, hors
 * sitemap et hors Google : on y arrive seulement par le lien de l'e-mail.
 */
export const Route = createFileRoute("/boutons")({
  head: () => ({
    meta: [
      { title: `${TITRE} | Nowadays` },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/boutons") },
      { name: "twitter:title", content: TITRE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/boutons") },
      { rel: "stylesheet", href: boutonsCss },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Da26Layout>
      <div className="boutons-prix">
        <Boutons />
      </div>
    </Da26Layout>
  );
}
