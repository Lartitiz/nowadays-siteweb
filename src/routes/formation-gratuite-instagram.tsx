import { createFileRoute } from "@tanstack/react-router";
import { Duo, Foire } from "@/components/da-2026/Briques";
import { Benefices, Guide, PourQui, Programme } from "@/components/da-2026/Guide";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/formation-gratuite-instagram")({
  head: () => ({
    meta: [
      { title: "Formation Instagram gratuite : guide à remplir en 5 modules" },
      {
        name: "description",
        content:
          "Reçois par e-mail un guide gratuit de 40 pages pour écrire ta bio, choisir tes contenus et préparer ton mois sur Instagram, avec un exemple suivi.",
      },
      {
        property: "og:title",
        content: "Formation Instagram gratuite : guide à remplir en 5 modules",
      },
      {
        property: "og:description",
        content:
          "Un guide gratuit de 40 pages pour écrire ta bio, choisir tes contenus et préparer ton mois.",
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
    title: "Une bio qui dit ce que tu fais",
    body: "Tu l'écris ligne par ligne, puis tu la fais lire à quelqu'un qui ne connaît pas ton travail.",
  },
  {
    title: "Des légendes que tu arrives à finir",
    body: "Trois débuts à compléter pour les jours de légende blanche, et une liste à relire avant de publier.",
  },
  {
    title: "Un rythme que tu peux tenir",
    body: "Tu décides combien tu publies, et ce que tu lâches les semaines où ça déborde.",
  },
  {
    title: "De quoi démarrer une conversation",
    body: "Deux modèles de messages à adapter, pour parler aux personnes qui te suivent déjà.",
  },
];

const AUDIENCE = [
  {
    label: "Coach ou accompagnante",
    body: "Tu veux qu'on comprenne ton métier dès qu'on arrive sur ton profil.",
  },
  {
    label: "Créatrice ou artisane",
    body: "Tu as plein de choses à montrer, et tu ne sais pas toujours quoi écrire dessous.",
  },
  {
    label: "Débordée mais motivée",
    body: "Tu prends un module quand tu as un moment, et tu reviens à la suite plus tard.",
  },
];

const QUESTIONS = [
  {
    q: "C'est une formation ou un guide ?",
    r: "Une formation écrite : un guide de 40 pages, en 5 modules, avec des pages à remplir. Il n'y a pas de vidéo, pas de séance en direct et pas de certificat.",
  },
  {
    q: "Je débute sur Instagram, c'est pour moi ?",
    r: "Oui, si ton compte est déjà créé. On commence par ta bio, et je t'explique à quoi sert chaque format. Par contre, le guide ne montre pas comment installer l'application ni sur quels boutons appuyer.",
  },
  {
    q: "Est-ce que je peux l'avoir en PDF ?",
    r: "Tu reçois un modèle Canva. Tu en fais ta copie avec un compte gratuit, tu la remplis, et tu peux ensuite la télécharger en PDF.",
  },
  {
    q: "Et si je ne suis pas céramiste ?",
    r: "Jeanne sert d'exemple. Les pages à remplir partent de ton métier à toi et des questions qu'on te pose.",
  },
  {
    q: "C'est vraiment gratuit ?",
    r: "Oui. Tu me laisses ton prénom et ton e-mail, et tu reçois ensuite mes e-mails. Tu te désinscris en un clic quand tu veux.",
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

const APERCU = [
  {
    nom: "instagram-bio",
    hautMobile: 551,
    alt: "Page du guide : la bio Instagram de Jeanne, céramiste, avec le rôle de chaque ligne numéroté de 1 à 4.",
  },
  {
    nom: "instagram-formats",
    hautMobile: 515,
    alt: "Page du guide : chaque format a son rôle, le Reel, le carrousel, la photo et la story.",
  },
  {
    nom: "instagram-legendes",
    hautMobile: 534,
    alt: "Page du guide : trois premières phrases de légende, avant et après, dont « Cette tasse a failli finir à la poubelle ».",
  },
  {
    nom: "instagram-dosage",
    hautMobile: 491,
    alt: "Page du guide : sur dix contenus, quatre pour me faire découvrir, quatre pour créer de la confiance, deux pour vendre.",
  },
  {
    nom: "instagram-mois",
    hautMobile: 565,
    alt: "Page du guide : le tableau « Mon mois », à remplir contenu par contenu, avec un exemple sur la première ligne.",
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
      chapo="Un guide de 40 pages à lire et à remplir, pour écrire ta bio, tes légendes et ton mois de contenus, même si tu fais ta com' tout·e seul·e."
      bouton="Recevoir le guide"
      note="5 modules, environ 90 minutes pour le lire et commencer à le remplir."
      merci="Merci ! Ton guide arrive dans quelques minutes."
      expediteur="Laetitia de Nowadays"
      apercu={{
        titre: (
          <>
            Voilà <em>le guide</em>
          </>
        ),
        texte: "Tu lis, tu regardes ce que fait Jeanne, et tu remplis les cases jaunes.",
        pages: APERCU,
      }}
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
      <Duo
        titre={
          <>
            Quand tu ne sais plus <em>quoi poster</em>
          </>
        }
      >
        <p>
          Tu postes… et personne ne répond à l’appel&nbsp;? Tu cherches encore une idée de post à
          23h57&nbsp;?
        </p>
        <p>
          Dans ce guide, on part de ce qui intéresse les gens avant de parler de ton travail.
          Ensuite tu choisis tes formats, et tu te fais une réserve d’idées pour les semaines où
          rien ne vient.
        </p>
        <p>
          À chaque module, tu lis, tu remplis la page jaune et tu essaies sur ton compte. Pour les
          exemples, j’ai inventé une céramiste, Jeanne, qu’on retrouve du début à la fin. (Elle
          écrit ses légendes sans jamais bloquer, c’est à ça qu’on voit qu’elle n’existe pas.)
        </p>
      </Duo>
      <Benefices
        titre={
          <>
            Ce que tu vas <em>en tirer</em>
          </>
        }
        texte="À la fin, tu as de quoi remplir ton compte pour le mois qui vient."
        liste={BENEFITS}
      />
      <Programme
        titre={
          <>
            Ce qu’il y a dans <em>les 5&nbsp;modules</em>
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
      <Foire
        titre={
          <>
            Tes questions <em>avant de t’inscrire</em>
          </>
        }
        questions={QUESTIONS}
      />
    </Guide>
  );
}
