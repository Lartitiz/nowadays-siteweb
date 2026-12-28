import { useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { CarteARetourner, Choix, Partager, Signature } from "@/components/voeux/Cartes";
import { absoluteUrl } from "@/lib/site";
import { trouverCarte } from "@/lib/voeux";
import voeuxCss from "@/styles/da-2026/voeux.css?url";

/*
 * La carte choisie dans l'e-mail de vœux se retourne sur son vœu. Hors menu, hors
 * sitemap et hors Google : on y arrive par l'e-mail ou par une carte partagée.
 */
export const Route = createFileRoute("/voeux/$carte")({
  loader: ({ params }) => {
    const carte = trouverCarte(params.carte);
    if (!carte) throw redirect({ to: "/voeux" });
    return carte;
  },
  head: ({ loaderData: carte }) => {
    if (!carte) return {};
    const url = absoluteUrl(`/voeux/${carte.slug}`);
    const image = absoluteUrl(`/da-2026/voeux/${carte.slug}-partage.jpg`);
    const titre = `${carte.titre} : une carte à retourner pour 2027`;
    const description = "Je vous souhaite de beaux rebondissements. Retournez la carte.";
    return {
      meta: [
        { title: `${titre} | Nowadays` },
        { name: "description", content: description },
        { name: "robots", content: "noindex" },
        { property: "og:title", content: titre },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { name: "twitter:title", content: titre },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
      links: [
        { rel: "canonical", href: url },
        { rel: "stylesheet", href: voeuxCss },
      ],
    };
  },
  component: Page,
});

function Page() {
  const carte = Route.useLoaderData();
  // La clé relance l'animation et referme le choix quand on pioche une autre carte.
  return <Voeu key={carte.slug} carte={carte} />;
}

function Voeu({ carte }: { carte: ReturnType<typeof Route.useLoaderData> }) {
  const [choix, setChoix] = useState(false);
  return (
    <Da26Layout>
      <div className="voeux">
        <h1>
          Votre rebondissement <em>de 2027</em>
        </h1>
        <CarteARetourner carte={carte} />
        <div className="actions">
          <Partager carte={carte} />
          <button
            type="button"
            className="autre"
            aria-expanded={choix}
            onClick={() => setChoix((v) => !v)}
          >
            Piocher une autre carte
          </button>
        </div>
        {choix && <Choix saufSlug={carte.slug} />}
        <Signature />
      </div>
    </Da26Layout>
  );
}
