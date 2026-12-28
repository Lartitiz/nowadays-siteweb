import { createFileRoute } from "@tanstack/react-router";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { Traducteur } from "@/components/jargon/Traducteur";
import { absoluteUrl } from "@/lib/site";
import jargonCss from "@/styles/da-2026/jargon.css?url";

const TITRE = "Le traducteur de jargon marketing";
const DESCRIPTION =
  "Tunnel de vente, lead magnet, persona… 36 mots de marketing traduits en français de tous les jours, avec un peu d’humour.";

export const Route = createFileRoute("/traducteur-jargon")({
  head: () => ({
    meta: [
      { title: `${TITRE} | Nowadays` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/traducteur-jargon") },
      { name: "twitter:title", content: TITRE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/traducteur-jargon") },
      { rel: "stylesheet", href: jargonCss },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Da26Layout>
      <div className="jargon">
        <Traducteur />
      </div>
    </Da26Layout>
  );
}
