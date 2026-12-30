import { useMemo, type ComponentType } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

import { Articles } from "@/components/da-2026/Articles";
import { Bande, DeuxPortes, Fin, Tete, avecAccent, typo } from "@/components/da-2026/Briques";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { SCHEMAS_ARTICLES } from "@/components/da-2026/SchemasArticles";
import { SCHEMAS_EN_PLUS } from "@/components/da-2026/SchemasEnPlus";
import { Sommaire } from "@/components/da-2026/Sommaire";
import { RichText } from "@/components/site/RichText";
import { pickRelated } from "@/lib/articles-related";
import {
  getArticleBySlug,
  listArticles,
  type ArticleBlock,
  type ArticleFull,
} from "@/lib/articles.functions";
import { dateFr, moisFr } from "@/lib/date-fr";
import { imageSize } from "@/lib/image-sizes";
import { ancre, minutesDeLecture, sommaire } from "@/lib/lecture";
import { questionDe } from "@/lib/questions-blog";
import { AGENCE, auteurice } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import schemasArticlesCss from "@/styles/da-2026/schemas-articles.css?url";
import schemasEnPlusCss from "@/styles/da-2026/schemas-en-plus.css?url";

const SCHEMAS: Record<string, ComponentType> = { ...SCHEMAS_ARTICLES, ...SCHEMAS_EN_PLUS };

const articleQueryOptions = (slug: string) =>
  queryOptions({
    queryKey: ["article", slug],
    queryFn: () => getArticleBySlug({ data: { slug } }),
  });

const relatedQueryOptions = queryOptions({
  queryKey: ["articles", "list"],
  queryFn: () => listArticles(),
});

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ context, params }) => {
    // La liste sert aux « à lire aussi ». On l'attend : sinon la page entière part
    // cachée du serveur, et reste vide sans JavaScript.
    const [article] = await Promise.all([
      context.queryClient.ensureQueryData(articleQueryOptions(params.slug)),
      context.queryClient.ensureQueryData(relatedQueryOptions).catch(() => null),
    ]);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.article as ArticleFull | undefined;
    if (!a) return { meta: [{ title: "Article | Nowadays" }] };
    const title = a.seo_title ?? `${a.title} | Nowadays`;
    const description = a.seo_description ?? a.excerpt ?? "";
    const meta = [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: absoluteUrl(`/blog/${a.slug}`) },
      { property: "article:published_time", content: a.published_at },
      { property: "article:author", content: a.author },
    ];
    if (a.cover_url) {
      meta.push({ property: "og:image", content: absoluteUrl(a.cover_url) });
      meta.push({ name: "twitter:image", content: absoluteUrl(a.cover_url) });
    }
    const articleSchema: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description,
      datePublished: a.published_at,
      author: auteurice(a.author),
      publisher: { "@type": "ProfessionalService", ...AGENCE, name: "Nowadays Agency" },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": absoluteUrl(`/blog/${a.slug}`),
      },
    };
    if (a.cover_url) articleSchema.image = absoluteUrl(a.cover_url);
    // Google privilégie le contenu tenu à jour : sans `dateModified`, un article
    // révisé passe pour aussi vieux que sa date de publication.
    if (a.updated_at) articleSchema.dateModified = a.updated_at;
    const breadcrumbs = {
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
        {
          "@type": "ListItem",
          position: 3,
          name: a.title,
          item: absoluteUrl(`/blog/${a.slug}`),
        },
      ],
    };
    return {
      meta,
      links: [
        { rel: "canonical", href: absoluteUrl(`/blog/${a.slug}`) },
        { rel: "stylesheet", href: schemasEnPlusCss },
        { rel: "stylesheet", href: schemasArticlesCss },
      ],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(articleSchema) },
        { type: "application/ld+json", children: JSON.stringify(breadcrumbs) },
      ],
    };
  },
  errorComponent: () => <Absent titre="L’article ne s’est pas chargé" />,
  notFoundComponent: () => <Absent titre="Cet article n’existe pas" />,
  component: ArticlePage,
});

function Absent({ titre }: { titre: string }) {
  return (
    <Da26Layout>
      <Tete fond="lilas" titre={titre}>
        <Link className="pill solid small" to="/blog">
          Voir tous les articles
        </Link>
      </Tete>
    </Da26Layout>
  );
}

function renderBlock(b: ArticleBlock, i: number) {
  if (b.type === "img") {
    return (
      <figure key={i}>
        <img src={b.src} alt={b.alt} loading="lazy" {...imageSize(b.src)} />
        {b.alt?.trim() && <figcaption>{b.alt}</figcaption>}
      </figure>
    );
  }
  if (b.type === "h2" || b.type === "h1") {
    return (
      <h2 key={i} id={ancre(b.text)}>
        <RichText text={b.text} />
      </h2>
    );
  }
  if (b.type === "h3") {
    return (
      <h3 key={i}>
        <RichText text={b.text} />
      </h3>
    );
  }
  if (b.type === "quote") {
    // Certains blocs « quote » sont en fait des EXEMPLES (« *👉 …* ») : on les
    // rend en encart, pas en grande citation, et sans leur émoji.
    const raw = b.text.trim();
    const isExample = raw.replace(/^\*+/, "").trimStart().startsWith("👉");
    if (isExample) {
      // On ne dégrafe l'italique que si le bloc est vraiment ENVELOPPÉ dedans.
      // Sinon un exemple qui se termine par une annotation en italique
      // (« …*(porte ouverte)* ») perd son astérisque fermante, et le lecteur
      // voit l'astérisque ouvrante en clair.
      const wrapped = /^\*[\s\S]*\*$/.test(raw);
      const cleaned = wrapped ? raw.replace(/^\*+/, "").replace(/\*+$/, "").trim() : raw;
      return (
        <aside key={i}>
          <RichText text={cleaned.replace(/👉\s*/, "")} />
        </aside>
      );
    }
    return (
      <blockquote key={i}>
        <RichText text={b.text} />
      </blockquote>
    );
  }
  if (b.type === "phrase") {
    return (
      <blockquote key={i} className="phrase">
        <p>{typo(b.text)}</p>
        {b.source && (
          <div>
            <RichText text={b.source} />
          </div>
        )}
      </blockquote>
    );
  }
  if (b.type === "chiffre") {
    return (
      <p key={i} className="chiffre">
        <b>{typo(b.valeur)}</b> <RichText text={b.text} />
      </p>
    );
  }
  if (b.type === "table") {
    // Un tableau de 4 colonnes est illisible sur un téléphone. Plutôt que de
    // dupliquer le contenu, que les lecteurs d'écran liraient deux fois, on
    // garde UN SEUL tableau : sur mobile chaque ligne devient une carte, et
    // chaque cellule affiche son en-tête de colonne via `data-label`.
    return (
      <table key={i}>
        {b.caption && <caption>{b.caption}</caption>}
        <thead>
          <tr>
            {b.headers.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {b.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td key={c} data-label={b.headers[c] ?? ""}>
                  <RichText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (b.type === "liste") {
    return (
      <ul key={i}>
        {b.items.map((item) => {
          // RichText retire les émojis : celui qui sert de puce s'affiche à part.
          const puce = item.match(/^(\p{Extended_Pictographic}\uFE0F?) /u)?.[1];
          return (
            <li key={item} className={puce ? "avec-puce" : undefined}>
              {puce && <span aria-hidden="true">{puce}</span>}
              <RichText text={puce ? item.slice(puce.length + 1) : item} />
            </li>
          );
        })}
      </ul>
    );
  }
  if (b.type === "schema") {
    const Schema = SCHEMAS[b.id];
    return Schema ? <Schema key={i} /> : null;
  }
  if (b.type === "cta") {
    const externe = b.href.startsWith("http");
    return (
      <div key={i} className="appel">
        <p>{typo(b.text)}</p>
        <a
          className="pill solid small"
          href={b.href}
          target={externe ? "_blank" : undefined}
          rel={externe ? "noopener noreferrer" : undefined}
        >
          {typo(b.label)}
        </a>
      </div>
    );
  }
  if (b.type === "button") {
    const externe = b.href.startsWith("http");
    return (
      <p key={i} className="bouton">
        <a
          className="pill solid small"
          href={b.href}
          target={externe ? "_blank" : undefined}
          rel={externe ? "noopener noreferrer" : undefined}
        >
          {b.text}
        </a>
      </p>
    );
  }
  return (
    <p key={i}>
      <RichText text={b.text} />
    </p>
  );
}

type Bloc = { b: ArticleBlock; i: number };

/** « Questions fréquentes » : chaque question se déplie, la première est ouverte. */
function Faq({ titre, blocs }: { titre: string; blocs: Bloc[] }) {
  const questions: Array<{ q: string; reponse: Bloc[] }> = [];
  for (const bloc of blocs) {
    if (bloc.b.type === "h3") questions.push({ q: bloc.b.text, reponse: [] });
    else questions.at(-1)?.reponse.push(bloc);
  }
  const id = ancre(titre);
  return (
    <section className="faq-article" aria-labelledby={id}>
      <h2 id={id}>{avecAccent(typo(titre), "fréquentes")}</h2>
      {questions.map(({ q, reponse }, n) => (
        <details key={q} open={n === 0}>
          <summary>
            {/* Le caractère invisible empêche de couper « faut-il » en fin de ligne. */}
            <h3>{typo(q).replace(/-/g, "-\u2060")}</h3>
          </summary>
          <div>{reponse.map(({ b, i }) => renderBlock(b, i))}</div>
        </details>
      ))}
    </section>
  );
}

/** Le texte de l'article, où la partie « Questions fréquentes » devient un bloc à part. */
function renderContenu(content: ArticleBlock[]) {
  const debut = content.findIndex((b) => b.type === "h2" && /^questions fréquentes/i.test(b.text));
  const titre = content[debut];
  if (titre?.type !== "h2" || content[debut + 1]?.type !== "h3") return content.map(renderBlock);
  const suivant = content.findIndex((b, i) => i > debut && b.type === "h2");
  const fin = suivant === -1 ? content.length : suivant;
  const blocs = content.map((b, i) => ({ b, i }));
  return [
    ...blocs.slice(0, debut).map(({ b, i }) => renderBlock(b, i)),
    <Faq key="faq" titre={titre.text} blocs={blocs.slice(debut + 1, fin)} />,
    ...blocs.slice(fin).map(({ b, i }) => renderBlock(b, i)),
  ];
}

function ArticlePage() {
  const { slug } = Route.useParams();
  const { data: article } = useSuspenseQuery(articleQueryOptions(slug));
  const { data: allArticles } = useSuspenseQuery(relatedQueryOptions);

  const parties = useMemo(() => sommaire(article?.content ?? []), [article]);

  if (!article) return null;

  const [suite, ...autres] = pickRelated(article.slug, allArticles, 4);
  const question = questionDe(article.slug);
  const intro = article.intro ?? article.excerpt;

  return (
    <Da26Layout>
      <div className="tete tete-article" data-fond="lilas">
        <div>
          <Link className="retour" to="/blog" hash={question?.id}>
            {question && question.titre !== typo(article.title).replace(/\u00a0/g, " ")
              ? typo(question.titre)
              : "Tous les articles"}
          </Link>
          <h1 className={article.title.length > 45 ? "titre-long" : undefined}>
            {avecAccent(typo(article.title), article.accent)}
          </h1>
          {intro && <p className="chapo">{typo(intro)}</p>}
          <p className="note">
            {article.author}, {minutesDeLecture(article.content)} min de lecture
            <br />
            {dateFr(article.published_at)}
            {article.updated_at && <>, mis à jour en {moisFr(article.updated_at)}</>}
          </p>
        </div>
        {article.cover_url && (
          <img
            src={article.cover_url}
            alt={article.cover_alt === article.title ? "" : (article.cover_alt ?? "")}
            {...imageSize(article.cover_url)}
          />
        )}
      </div>
      <div className="lecture">
        <Sommaire parties={parties} />
        <article className="prose">
          {article.resume && (
            <section className="minute" aria-labelledby="une-minute">
              <h2 id="une-minute">
                Si vous n’avez <em>qu’une minute</em>
              </h2>
              <ul>
                {article.resume.map((r) => (
                  <li key={r}>{typo(r)}</li>
                ))}
              </ul>
            </section>
          )}
          {renderContenu(article.content)}
        </article>
      </div>

      {/* Passerelle vers les offres : sans elle, un article ne renvoie qu'à
          d'autres articles et à Calendly, donc hors du site. */}
      <DeuxPortes
        titre={
          <>
            Et si on le faisait <em>ensemble&nbsp;?</em>
          </>
        }
      />

      {suite && (
        <Bande>
          <Link className="ensuite" to="/blog/$slug" params={{ slug: suite.slug }}>
            <span>À lire ensuite</span>
            <h2>{typo(suite.title)}</h2>
            <span className="pill">Lire l’article</span>
          </Link>
          <Articles articles={autres} />
        </Bande>
      )}
      <Fin />
    </Da26Layout>
  );
}
