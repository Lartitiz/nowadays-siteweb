import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

import { Fin, Tete, avecAccent, typo } from "@/components/da-2026/Briques";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { listArticles } from "@/lib/articles.functions";
import { imageSize } from "@/lib/image-sizes";
import { parQuestion } from "@/lib/questions-blog";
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
  const groupes = parQuestion(articles);

  return (
    <Da26Layout>
      <div className="tete tete-blog" data-fond="lilas">
        <h1>
          Le blog de la communication <em>engagée</em>
        </h1>
        <p className="chapo">
          Des conseils pratiques pour vous faire connaître tout en respectant votre éthique.
        </p>
        <ul aria-label="Les questions">
          {groupes.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`}>{typo(g.titre)}</a>
            </li>
          ))}
        </ul>
      </div>
      {groupes.map((g, n) => (
        <section key={g.id} id={g.id} className="question" aria-labelledby={`${g.id}-titre`}>
          <h2 id={`${g.id}-titre`}>{avecAccent(typo(g.titre), g.accent)}</h2>
          <ul>
            {g.liste.map((a) => (
              <li key={a.slug}>
                <Link to="/blog/$slug" params={{ slug: a.slug }}>
                  <div>
                    <h3>{typo(a.title)}</h3>
                    {a.minutes && <p>{a.minutes} min de lecture</p>}
                  </div>
                  {a.cover_url && (
                    <img
                      src={a.cover_url}
                      {...imageSize(a.cover_url)}
                      alt=""
                      loading={n === 0 ? "eager" : "lazy"}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Fin />
    </Da26Layout>
  );
}
