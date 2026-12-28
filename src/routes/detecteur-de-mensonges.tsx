import { createFileRoute, Link } from "@tanstack/react-router";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { Atelier } from "@/components/detecteur/Atelier";
import { Detecteur } from "@/components/detecteur/Detecteur";
import { absoluteUrl } from "@/lib/site";
import detecteurCss from "@/styles/da-2026/detecteur.css?url";

const TITRE = "Le détecteur de mensonges";
const DESCRIPTION = "Trois phrases sur moi, dont une fausse. À vous de trouver laquelle.";

/*
 * Le jeu de l'e-mail « L'une de ces trois phrases est fausse ». Hors menu, hors
 * sitemap et hors Google : on y arrive seulement par le lien de l'e-mail.
 */
export const Route = createFileRoute("/detecteur-de-mensonges")({
  head: () => ({
    meta: [
      { title: `${TITRE} | Nowadays` },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/detecteur-de-mensonges") },
      { name: "twitter:title", content: TITRE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/detecteur-de-mensonges") },
      { rel: "stylesheet", href: detecteurCss },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Da26Layout>
      <div className="detecteur">
        <Detecteur />
        <section className="a-vous" id="a-vous">
          <h2>
            À vous <em>de mentir</em>
          </h2>
          <p className="intro">
            Voilà le conseil Instagram&nbsp;: ce jeu marche aussi pour vous présenter en story. Les
            gens votent, et le lendemain, vous racontez la vraie histoire derrière chaque phrase.
          </p>
          <Atelier />
          <p className="intro">
            Et si vous avez envie qu’on travaille votre Instagram ensemble,{" "}
            <Link to="/accompagnement-communication">découvrez Ta Binôme de Com’</Link>.
          </p>
        </section>
      </div>
    </Da26Layout>
  );
}
