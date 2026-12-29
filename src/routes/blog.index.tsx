import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

import { Articles } from "@/components/da-2026/Articles";
import { Bande, Fin, Tete, typo } from "@/components/da-2026/Briques";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { listArticles } from "@/lib/articles.functions";
import { dateFr } from "@/lib/date-fr";
import { imageSize } from "@/lib/image-sizes";
import { absoluteUrl } from "@/lib/site";

const articlesQueryOptions = queryOptions({
  queryKey: ["articles", "list"],
  queryFn: () => listArticles(),
});

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Le blog de la communication engagée | Nowadays Agency" },
      {
        name: "description",
        content:
          "Des conseils pratiques pour vous faire connaître tout en respectant votre éthique. Stratégie, influence, branding, marketing responsable.",
      },
      { property: "og:title", content: "Le blog de la communication engagée | Nowadays Agency" },
      {
        property: "og:description",
        content:
          "Des conseils pratiques pour vous faire connaître tout en respectant votre éthique.",
      },
      { property: "og:url", content: absoluteUrl("/blog") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/blog") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Accueil",
              item: absoluteUrl("/"),
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Blog",
              item: absoluteUrl("/blog"),
            },
          ],
        }),
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQueryOptions),
  errorComponent: () => (
    <Da26Layout>
      <Tete
        fond="lilas"
        titre={
          <>
            Les articles ne se sont pas <em>chargés</em>
          </>
        }
        chapo="Le problème vient du site, pas de vous. Rechargez la page dans un instant."
      />
    </Da26Layout>
  ),
  component: BlogPage,
});

function BlogPage() {
  const { data: articles } = useSuspenseQuery(articlesQueryOptions);
  const [une, ...suite] = articles;

  return (
    <Da26Layout>
      <Tete
        fond="lilas"
        titre={
          <>
            Le blog de la communication <em>engagée</em>
          </>
        }
        chapo="Des conseils pratiques pour vous faire connaître tout en respectant votre éthique."
      />
      {une && (
        <Bande>
          <Link className="une" to="/blog/$slug" params={{ slug: une.slug }} data-fond="beurre">
            {une.cover_url && (
              <img
                src={une.cover_url}
                {...imageSize(une.cover_url)}
                alt={une.cover_alt ?? ""}
                loading="eager"
              />
            )}
            <div>
              <h2>{typo(une.title)}</h2>
              {une.excerpt && <p>{typo(une.excerpt)}</p>}
              <p>
                <span className="aller">Lire l’article</span>, {dateFr(une.published_at)}
              </p>
            </div>
          </Link>
        </Bande>
      )}
      <Bande>
        <Articles articles={suite} />
      </Bande>
      <Fin />
    </Da26Layout>
  );
}
