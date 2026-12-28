import { createFileRoute, Link } from "@tanstack/react-router";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { Pioche } from "@/components/piocher/Pioche";
import { absoluteUrl } from "@/lib/site";
import piocherCss from "@/styles/da-2026/piocher.css?url";

const TITRE = "Vous bloquez ? Piochez.";
const DESCRIPTION =
  "Un post, une page, une offre : dix cartes pour débloquer votre communication, avec une chose à essayer tout de suite.";

export const Route = createFileRoute("/piocher")({
  head: () => ({
    meta: [
      { title: `${TITRE} | Nowadays` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/piocher") },
      { name: "twitter:title", content: TITRE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/piocher") },
      { rel: "stylesheet", href: piocherCss },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Da26Layout>
      <div className="piocher">
        <Pioche />
        <section className="suite">
          <h2>Et si vous bloquez souvent&nbsp;?</h2>
          <p>On peut avancer ensemble, pendant six mois, sur toute votre communication.</p>
          <Link to="/accompagnement-communication" className="pill solid">
            Découvrir Ta Binôme de Com’
          </Link>
        </section>
      </div>
    </Da26Layout>
  );
}
