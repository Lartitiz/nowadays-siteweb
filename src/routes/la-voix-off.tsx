import { createFileRoute } from "@tanstack/react-router";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { VoixOff } from "@/components/voix-off/VoixOff";
import { absoluteUrl } from "@/lib/site";
import voixOffCss from "@/styles/da-2026/voix-off.css?url";

const TITRE = "La voix off";
const DESCRIPTION = "Un e-mail très poli, et ce que je pense vraiment en l'écrivant.";

/*
 * L'e-mail de bienvenue de la newsletter, relu par la voix de Laetitia. Hors menu,
 * hors sitemap et hors Google : on y arrive seulement par les liens de l'e-mail.
 */
export const Route = createFileRoute("/la-voix-off")({
  head: () => ({
    meta: [
      { title: `${TITRE} | Nowadays` },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/la-voix-off") },
      { name: "twitter:title", content: TITRE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/la-voix-off") },
      { rel: "stylesheet", href: voixOffCss },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Da26Layout>
      <VoixOff />
    </Da26Layout>
  );
}
