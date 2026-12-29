import { createFileRoute } from "@tanstack/react-router";
import { BoutiquePiegee } from "@/components/jeux-emails/BoutiquePiegee";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { absoluteUrl } from "@/lib/site";
import boutiqueCss from "@/styles/da-2026/boutique-piegee.css?url";

const TITRE = "La boutique piégée";
const DESCRIPTION = "Une fausse boutique, cinq pièges de vente à trouver.";

/*
 * Le jeu de l'e-mail 3 du cours (« la liberté des femmes », la cigarette). Hors menu, hors
 * sitemap et hors Google : on y arrive seulement par le lien de l'e-mail.
 */
export const Route = createFileRoute("/boutique-piegee")({
  head: () => ({
    meta: [
      { title: `${TITRE} | Nowadays` },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/boutique-piegee") },
      { name: "twitter:title", content: TITRE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/boutique-piegee") },
      { rel: "stylesheet", href: boutiqueCss },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Da26Layout>
      <div className="boutique-piegee">
        <BoutiquePiegee />
      </div>
    </Da26Layout>
  );
}
