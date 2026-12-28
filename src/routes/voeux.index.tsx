import { createFileRoute } from "@tanstack/react-router";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { Choix, Signature } from "@/components/voeux/Cartes";
import { absoluteUrl } from "@/lib/site";
import voeuxCss from "@/styles/da-2026/voeux.css?url";

export const Route = createFileRoute("/voeux/")({
  head: () => ({
    meta: [
      { title: "Piochez votre rebondissement de 2027 | Nowadays" },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Piochez votre rebondissement de 2027" },
      { property: "og:url", content: absoluteUrl("/voeux") },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/voeux") },
      { rel: "stylesheet", href: voeuxCss },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Da26Layout>
      <div className="voeux">
        <h1>
          Piochez votre rebondissement <em>de 2027</em>
        </h1>
        <p>
          Choisissez la carte qui vous attire, et <span className="insecable">retournez-la.</span>
        </p>
        <Choix />
        <Signature />
      </div>
    </Da26Layout>
  );
}
