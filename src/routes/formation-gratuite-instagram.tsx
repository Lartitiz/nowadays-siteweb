import { createFileRoute } from "@tanstack/react-router";
import { Benefices, Guide, PourQui, Pourquoi, Programme } from "@/components/da-2026/Guide";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/formation-gratuite-instagram")({
  head: () => ({
    meta: [
      { title: "Formation Instagram gratuite | Guide | Nowadays Agency" },
      {
        name: "description",
        content:
          "Reçois gratuitement le guide pour bâtir une stratégie Instagram alignée : 5 modules, ~90 min, pensé pour les créatrices et marques engagées.",
      },
      { property: "og:title", content: "Formation Instagram gratuite : le guide" },
      {
        property: "og:description",
        content:
          "Le guide gratuit pour bâtir une stratégie Instagram alignée et durable. 5 modules, ~90 min.",
      },
      { property: "og:url", content: absoluteUrl("/formation-gratuite-instagram") },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/formation-gratuite-instagram") }],
  }),
  component: Page,
});

const BENEFITS = [
  {
    title: "Un compte Instagram qui attire",
    body: "Les bases pour capter l'attention en 3 secondes. Sans devoir se transformer en influenceur·se en maillot de bain.",
  },
  {
    title: "Des techniques hors-tutos YouTube",
    body: "Des méthodes testées avec des marques engagées. Pas du blabla de coach business.",
  },
  {
    title: "Une planification simple",
    body: "Fini le syndrome du « je sais pas quoi poster ». Un calendrier clair et tenable.",
  },
  {
    title: "Une marque qui te ressemble",
    body: "Parce que ton univers est unique, et que ton logo pastel mérite mieux que 12 likes.",
  },
];

const AUDIENCE = [
  {
    label: "Créatrice ou artisane",
    body: "Mode, bien-être, déco, art : un univers de marque à faire rayonner.",
  },
  {
    label: "Débordée mais motivée",
    body: "Même avec 2h/semaine à consacrer à ta communication.",
  },
  {
    label: "En quête d'une boussole",
    body: "Tu veux structurer une stratégie claire et alignée avec tes valeurs.",
  },
];

const MODULES = [
  {
    duration: "environ 20 min",
    title: "Ton compte",
    goal: "Savoir à qui tu parles, et ce qu'on comprend en arrivant chez toi.",
    content: [
      "Parler de ce qui intéresse les gens avant de parler de toi.",
      "Ta bio, ligne par ligne, et trois stories à la une pour répondre aux premières questions.",
    ],
    activity: "Écrire ta bio, et choisir ce que tu mets dans tes trois bulles.",
    deliverable: "Une bio prête à copier sur ton profil.",
  },
  {
    duration: "environ 20 min",
    title: "Tes contenus",
    goal: "Choisir le bon format selon ce que tu as à dire.",
    content: [
      "À quoi servent la photo, le carrousel, la story et le Reel.",
      "Combien de contenus pour te faire découvrir, pour créer de la confiance et pour vendre.",
    ],
    activity: "Remplir ta semaine : le jour, le format, le sujet, et pourquoi ce choix.",
    deliverable: "Une semaine de contenus que tu peux tenir.",
  },
  {
    duration: "environ 15 min",
    title: "Tes légendes",
    goal: "Savoir quoi écrire sous l'image, quand rien ne vient.",
    content: [
      "Une première phrase qui donne envie d'ouvrir, puis une histoire en six étapes.",
      "Une légende réécrite sous tes yeux, avant et après.",
    ],
    activity: "Reprendre un de tes posts avec un des trois débuts de légende à compléter.",
    deliverable: "Une légende prête, et la liste à relire avant de publier.",
  },
  {
    duration: "environ 15 min",
    title: "Ta communauté",
    goal: "T'occuper des personnes qui te suivent déjà, puis aller en rencontrer d'autres.",
    content: [
      "Accueillir une personne qui s'abonne et continuer une conversation partie d'une story.",
      "Commenter chez les autres pour qu'on ait envie de voir qui parle.",
    ],
    activity: "Choisir deux ou trois gestes et les poser dans ton agenda.",
    deliverable: "Tes gestes de la semaine, et deux modèles de messages à adapter.",
  },
  {
    duration: "environ 20 min",
    title: "Ton calendrier",
    goal: "Trouver un rythme que tu peux tenir, avec des idées en réserve.",
    content: [
      "Ce que tu gardes et ce que tu lâches quand ça déborde.",
      "Quatre familles d'idées pour ne plus chercher quoi dire.",
    ],
    activity: "Remplir ta réserve d'idées, puis piocher dedans pour ton mois.",
    deliverable: "Ton calendrier du mois, et de quoi regarder ce qui a marché.",
  },
];

function Page() {
  return (
    <Guide
      fond="lilas"
      source="formation-instagram"
      titre={
        <>
          Formation Instagram <em>gratuite</em>
        </>
      }
      chapo="Établis toute ta stratégie Instagram grâce à ce guide, pensé pour les créatrices, artisanes et marques qui veulent communiquer avec sens."
      bouton="Recevoir le guide"
      note="5 modules, environ 90 minutes."
      merci="Merci ! Ton guide arrive dans quelques minutes."
      expediteur="Laetitia de Nowadays"
      fin={{
        titre: (
          <>
            Reçois ton guide <em>maintenant</em>
          </>
        ),
        texte:
          "Il arrive dans ta boîte mail. C'est un modèle Canva : tu en fais ta copie avec un compte gratuit, et tu remplis les pages jaunes. Bonne lecture, Laetitia.",
      }}
    >
      <Pourquoi
        titre={
          <>
            Pourquoi télécharger <em>ce guide&nbsp;?</em>
          </>
        }
        avis="« Super utile et bien organisée. Les dossiers sont bien pensés ; ça change des formations floues qu'on ne termine jamais. »"
        signature="Une participante"
      >
        <p>
          Tu te sens un peu comme un fantôme digital sur Instagram malgré tes efforts&nbsp;? Tu
          postes… et personne ne répond à l’appel&nbsp;?
        </p>
        <p>
          Cette mini-formation gratuite est là pour t’aider à communiquer avec sens, gagner en
          visibilité et arrêter de t’épuiser à chercher la bonne idée de post à 23h57.
        </p>
        <p>
          Des solutions pratiques pour bâtir une stratégie Instagram performante, tout en respectant
          tes valeurs et tes objectifs.
        </p>
      </Pourquoi>
      <Benefices
        titre={
          <>
            Ce que tu vas <em>en tirer</em>
          </>
        }
        texte="4 acquis concrets, pensés pour passer de « je poste au feeling » à une présence Instagram alignée et durable."
        liste={BENEFITS}
      />
      <Programme
        titre={
          <>
            5 modules, <em>environ 90&nbsp;min</em> en tout
          </>
        }
        etapes={MODULES}
      />
      <PourQui
        titre={
          <>
            Pour qui <em>c’est fait&nbsp;?</em>
          </>
        }
        liste={AUDIENCE}
      />
    </Guide>
  );
}
