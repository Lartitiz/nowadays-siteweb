import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "@/lib/site";

import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { Ouverture } from "@/components/accueil/Ouverture";
import { Orientation } from "@/components/accueil/Orientation";
import { Travail } from "@/components/accueil/Travail";
import { Galerie } from "@/components/accueil/Galerie";
import { Etapes } from "@/components/accueil/Etapes";
import { Manifeste } from "@/components/accueil/Manifeste";
import { Laetitia } from "@/components/accueil/Laetitia";
import { Temoignages } from "@/components/accueil/Temoignages";
import { Questions } from "@/components/accueil/Questions";
import { VoixOff } from "@/components/accueil/VoixOff";
import { RendezVous } from "@/components/accueil/RendezVous";
import socleCss from "../styles/da-2026/socle.css?url";
import accueilCss from "../styles/da-2026/accueil.css?url";

const TITRE = "Agence de communication indépendante et engagée, art de vivre et culture | Nowadays";

const DESCRIPTION =
  "Agence de communication engagée basée à Joigny : créatrices, associations, coopératives et PME à impact gagnent en visibilité, sans vendre leur âme.";

const OG_IMAGE = absoluteUrl("/og-image-nowadays.jpg");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITRE },
      { name: "description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:title", content: TITRE },
      {
        property: "og:description",
        content: "On aide les projets engagés à gagner en visibilité, sans vendre leur âme.",
      },
      { property: "og:url", content: absoluteUrl("/") },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITRE },
      {
        name: "twitter:description",
        content: "On aide les projets engagés à gagner en visibilité, sans vendre leur âme.",
      },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/") },
      // Direction artistique 2026, chargée sur cette page seulement.
      ...[
        "instrument-serif-latin-400-normal",
        "instrument-serif-latin-400-italic",
        "hanken-grotesk-latin-400-normal",
      ].map((police) => ({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: `/da-2026/polices/${police}.woff2`,
        crossOrigin: "anonymous" as const,
      })),
      { rel: "stylesheet", href: socleCss },
      { rel: "stylesheet", href: accueilCss },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Nowadays Agency",
          description:
            "Agence de communication engagée et responsable, qui vise une communication plus éthique, pour les créatrices, associations, coopératives et PME à impact.",
          url: absoluteUrl("/"),
          email: "laetitia@nowadaysagency.com",
          telephone: "+33614133921",
          founder: { "@type": "Person", name: "Laetitia Mattioli" },
          address: {
            "@type": "PostalAddress",
            addressLocality: "Joigny",
            postalCode: "89300",
            addressCountry: "FR",
          },
          areaServed: "FR",
          priceRange: "€€",
          knowsAbout: [
            "communication engagée",
            "communication responsable",
            "communication éthique",
            "stratégie de communication",
            "réseaux sociaux",
            "relations presse",
            "référencement naturel",
          ],
          sameAs: [
            "https://www.instagram.com/nowadaysagency/",
            "https://www.linkedin.com/company/nowadays-agency/",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

// L'accueil est la première page en direction artistique 2026 (<Da26Layout>).
// Toutes les autres gardent <DaLayout> et design-system.css, inchangés.
function Index() {
  return (
    <Da26Layout>
      <Ouverture />
      <Orientation />
      <Travail />
      <Galerie />
      <Etapes />
      <Laetitia />
      <Manifeste />
      <Temoignages />
      <Questions />
      <VoixOff />
      <RendezVous />
    </Da26Layout>
  );
}
