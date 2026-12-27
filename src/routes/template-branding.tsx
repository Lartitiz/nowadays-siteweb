import { createFileRoute } from "@tanstack/react-router";
import { Bande, Duo, typo } from "@/components/da-2026/Briques";
import { Guide } from "@/components/da-2026/Guide";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/template-branding")({
  head: () => ({
    meta: [
      { title: "Template Branding gratuit | Stratégie de marque | Nowadays" },
      {
        name: "description",
        content:
          "Reçois gratuitement mon template de branding : 8 étapes pour construire ta stratégie de marque, de la mission au storytelling et à l'identité visuelle.",
      },
      { property: "og:title", content: "Template Branding gratuit : stratégie de marque" },
      {
        property: "og:description",
        content:
          "Le modèle à modifier pour clarifier ta marque en 8 étapes. Gratuit, reçu directement par email.",
      },
      { property: "og:url", content: absoluteUrl("/template-branding") },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/template-branding") }],
  }),
  component: Page,
});

const PLAN = [
  {
    title: "Ta mission",
    body: "Définis la raison d'être de ta marque : pourquoi elle existe et quel problème elle cherche à résoudre. C'est le socle de ton identité.",
  },
  {
    title: "Ton audience",
    body: "Identifie tes clientes idéales. Comprends leurs besoins, leurs désirs et comment elles interagissent avec des marques comme la tienne.",
  },
  {
    title: "Ton offre & positionnement",
    body: "Détaille tes produits ou services et positionne ta marque de manière unique pour te démarquer de la concurrence.",
  },
  {
    title: "Tes storytellings",
    body: "Crée des histoires captivantes qui communiquent tes valeurs et résonnent émotionnellement avec ton audience.",
  },
  {
    title: "Tes valeurs, ennemis et combats",
    body: "Expose tes valeurs fondamentales, identifie les problématiques que tu combats et montre comment ta marque s'y oppose activement.",
  },
  {
    title: "Ton identité visuelle",
    body: "Développe une identité cohérente qui reflète ta mission : logo, palette de couleurs, style typographique.",
  },
  {
    title: "Tes territoires d'expression",
    body: "Identifie les plateformes et les moyens de communication où ta marque peut s'exprimer pleinement et toucher ton audience.",
  },
  {
    title: "Ta liste de contenus à créer",
    body: "Planifie les contenus qui soutiennent ta stratégie de marque, des vidéos engageantes aux articles de blog.",
  },
];

function Page() {
  return (
    <Guide
      fond="rose"
      source="template-branding"
      titre={
        <>
          Ton template de branding <em>en cadeau</em>
        </>
      }
      chapo="Un modèle à modifier, structuré et pratique, pour clarifier ta stratégie de marque en 8 étapes. Pensé pour les entrepreneures et créatrices engagées, débutantes ou expérimentées."
      bouton="Recevoir mon modèle"
      note="Gratuit, reçu directement par e-mail."
      merci="Merci ! Ton template arrive dans quelques minutes."
      fin={{
        titre: (
          <>
            Reçois ton template <em>maintenant</em>
          </>
        ),
        texte: "Le modèle arrive directement dans ta boîte mail. Bonne stratégie, Laetitia.",
      }}
    >
      <Bande>
        <div className="centre">
          <h2>
            Ta stratégie de marque, <em>en 8 étapes</em>
          </h2>
        </div>
        <ol className="huit">
          {PLAN.map((etape, i) => (
            <li key={etape.title}>
              <span aria-hidden="true">{i + 1}</span>
              <h3>{typo(etape.title)}</h3>
              <p>{typo(etape.body)}</p>
            </li>
          ))}
        </ol>
      </Bande>
      <Duo
        titre={
          <>
            À qui s’adresse <em>ce modèle&nbsp;?</em>
          </>
        }
      >
        <p>
          Ce template s’adresse aux entrepreneures et créatrices engagées qui cherchent à développer
          leur activité avec une approche stratégique, que tu sois novice ou expérimentée.
        </p>
        <p>Il est conçu pour&nbsp;:</p>
        <ul className="puces">
          <li>Faciliter la création et le renforcement de ton identité de marque.</li>
          <li>
            Explorer diverses stratégies de positionnement pour distinguer ta marque sur le marché.
          </li>
          <li>Maintenir une cohérence de marque dans le temps.</li>
        </ul>
      </Duo>
    </Guide>
  );
}
