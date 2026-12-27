import { createFileRoute } from "@tanstack/react-router";

import { DeuxPortes, Fin, Tete } from "@/components/da-2026/Briques";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { EnBref, Recit } from "@/components/da-2026/Recit";
import { imageSize } from "@/lib/image-sizes";
import { absoluteUrl } from "@/lib/site";

// Page « À propos ».
//
// Deux trous repérés à l'audit SEO du 03/08 :
//   1. Aucun ancrage local. « Bourgogne » et « Yonne » n'apparaissaient NULLE
//      PART sur le site, « Joigny » deux fois sur l'accueil — alors que les
//      données structurées portent bien l'adresse. Une requête du type
//      « agence de communication Yonne » n'avait rien à se mettre sous la dent.
//   2. Aucune page « qui je suis » vers laquelle pointer : la bio vivait au
//      milieu d'une page de vente.
//
// 🔑 Aucune phrase n'invente quoi que ce soit : les chiffres (dix ans, +150
// projets) et les partis pris sont ceux déjà publiés ailleurs sur le site. Le « pourquoi Nowadays » n'est pas recopié — il vit sur
// /demarche-ethique, on y renvoie, ce qui fait un lien interne de plus.

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos | Laetitia Mattioli, fondatrice | Nowadays" },
      {
        name: "description",
        content:
          "Qui est derrière Nowadays : Laetitia Mattioli, dix ans de marketing digital, un départ de Paris pour Joigny en 2021, et un tiers-lieu co-fondé dans l'Yonne.",
      },
      { property: "og:title", content: "À propos | Laetitia Mattioli, fondatrice de Nowadays" },
      {
        property: "og:description",
        content:
          "Qui est derrière Nowadays : Laetitia Mattioli, dix ans de marketing digital, un départ de Paris pour Joigny en 2021, et un tiers-lieu co-fondé dans l'Yonne.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: absoluteUrl("/a-propos") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/a-propos") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: absoluteUrl("/a-propos"),
          name: "À propos de Nowadays Agency",
          mainEntity: {
            "@type": "Person",
            name: "Laetitia Mattioli",
            jobTitle: "Fondatrice de Nowadays Agency",
            worksFor: { "@type": "Organization", name: "Nowadays Agency" },
            memberOf: {
              "@type": "Organization",
              name: "La Prochaine Aire",
              url: "https://laprochaineaire.fr/",
            },
            address: {
              "@type": "PostalAddress",
              addressLocality: "Joigny",
              postalCode: "89300",
              addressRegion: "Bourgogne-Franche-Comté",
              addressCountry: "FR",
            },
          },
        }),
      },
    ],
  }),
  component: Page,
});

const PORTRAIT = "/images/home/laetitia-objections.jpg";

function Page() {
  return (
    <Da26Layout>
      <Tete
        fond="beurre"
        titre={
          <>
            Derrière Nowadays, il y a <em>Laetitia</em>
          </>
        }
        chapo="Je m’appelle Laetitia Mattioli. J’ai créé Nowadays parce que trop de projets qui font du bien restent invisibles, pas faute de qualité, mais faute d’avoir appris à parler d’eux sans se trahir : pour moi, la communication n’est pas un outil de manipulation, c’est un outil d’émancipation."
      />
      <div className="portrait laetitia">
        <img
          src={PORTRAIT}
          {...imageSize(PORTRAIT)}
          alt="Laetitia Mattioli, dans un fauteuil près d’une grande fenêtre qui donne sur les arbres"
        />
      </div>
      <Recit />
      <EnBref />
      <DeuxPortes
        titre={
          <>
            Travailler <em>ensemble</em>
          </>
        }
      />
      <Fin />
    </Da26Layout>
  );
}
