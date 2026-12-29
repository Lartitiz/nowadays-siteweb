import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import socleCss from "../styles/da-2026/socle.css?url";
import pagesCss from "../styles/da-2026/pages.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SITE_ORIGIN, absoluteUrl } from "@/lib/site";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { Tete } from "@/components/da-2026/Briques";
import { Cookies } from "@/components/Cookies";
import { Mesure } from "@/components/Mesure";

function NotFoundComponent() {
  return (
    <Da26Layout>
      <Tete
        fond="lilas"
        titre={
          <>
            Cette page n’existe pas. <em>Votre visibilité, si.</em>
          </>
        }
        chapo="Le lien est peut-être périmé, ou l’adresse mal recopiée. Reprenons depuis le début."
      >
        <Link className="pill solid small" to="/">
          Revenir à l’accueil
        </Link>
      </Tete>
    </Da26Layout>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <Da26Layout>
      <Tete
        fond="lilas"
        titre={
          <>
            La page ne s’est pas <em>chargée.</em>
          </>
        }
        chapo="Le problème vient du site, pas de vous. Rechargez la page, ou repartez de l’accueil."
      >
        <button
          type="button"
          className="pill solid small"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
        >
          Réessayer
        </button>
        <p className="note">
          <a href="/">Revenir à l’accueil</a>
        </p>
      </Tete>
    </Da26Layout>
  );
}

const DEFAULT_OG_IMAGE = absoluteUrl("/og-image-nowadays.jpg?v=2027");

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // Vérification de propriété Google Search Console (compte laetitia@nowadaysagency.com).
      { name: "google-site-verification", content: "Y8J3OIMf50JQivkiGDJIxV9tWPeWhHU2y6Ev6ZHBoTQ" },
      { title: "Nowadays | Agence de communication indépendante et engagée" },
      {
        name: "description",
        content:
          "Agence de communication indépendante et engagée, spécialisée dans l’art de vivre et la culture. J’aide les projets engagés à gagner en visibilité, sans vendre leur âme.",
      },
      { property: "og:site_name", content: "Nowadays Agency" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      {
        property: "og:title",
        content: "Nowadays | Agence de communication indépendante et engagée",
      },
      {
        property: "og:description",
        content:
          "Agence de communication indépendante et engagée, spécialisée dans l’art de vivre et la culture. J’aide les projets engagés à gagner en visibilité, sans vendre leur âme.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Nowadays | Agence de communication indépendante et engagée",
      },
      {
        name: "twitter:description",
        content:
          "Agence de communication indépendante et engagée, spécialisée dans l’art de vivre et la culture. J’aide les projets engagés à gagner en visibilité, sans vendre leur âme.",
      },
      // Image de partage par défaut (LinkedIn, WhatsApp, Slack…). C'était une
      // capture d'écran de l'éditeur Lovable, hébergée sur son CDN : hors
      // charte, et hors de notre contrôle. Les pages qui ont leur propre
      // visuel (accueil, articles, études de cas) écrasent ces deux balises.
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [
      // Icône d'onglet : le « na » blanc sur prune, comme le logo de la page
      // LinkedIn. Le ?v= force les navigateurs à recharger l'icône : l'augmenter
      // à chaque changement de dessin.
      { rel: "icon", href: "/favicon.ico?v=2027", sizes: "48x48" },
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96.png?v=2027" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/favicon-192.png?v=2027" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png?v=2027" },
      // Les polices sont servies par le site : rien ne part chez Google.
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
      { rel: "stylesheet", href: appCss },
      // Direction artistique 2026 : tout est scopé sous .da26 (<Da26Layout>).
      { rel: "stylesheet", href: socleCss },
      { rel: "stylesheet", href: pagesCss },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": `${SITE_ORIGIN}/#organization`,
          name: "Nowadays Agency",
          alternateName: "Nowadays",
          description:
            "Agence de communication indépendante et engagée, spécialisée dans l’art de vivre et la culture.",
          url: absoluteUrl("/"),
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Mesure d'audience maison : voir src/lib/mesure.functions.ts. */}
      <Mesure />
      {/* Google Analytics, seulement après accord : voir src/lib/consentement.ts. */}
      <Cookies />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
