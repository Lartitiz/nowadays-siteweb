import { createFileRoute } from "@tanstack/react-router";
import { Foire } from "@/components/da-2026/Briques";
import { Benefices, Guide, PourQui, Pourquoi, Programme } from "@/components/da-2026/Guide";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/guide-storytelling")({
  head: () => ({
    meta: [
      { title: "Storytelling de marque : guide gratuit avec un exemple suivi" },
      {
        name: "description",
        content:
          "Un guide gratuit de 34 pages pour écrire l'histoire de ta marque en 5 étapes, avec un exemple de storytelling que tu suis du début à la fin.",
      },
      {
        property: "og:title",
        content: "Storytelling de marque : guide gratuit avec un exemple suivi",
      },
      {
        property: "og:description",
        content:
          "Le guide gratuit pour écrire l'histoire de ta marque en 5 étapes, à lire et à remplir.",
      },
      { property: "og:url", content: absoluteUrl("/guide-storytelling") },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/guide-storytelling") }],
  }),
  component: Page,
});

const BENEFITS = [
  {
    title: "Un récit qui résonne",
    body: "Une histoire vraie, racontée simplement, sans pathos ni grand déclic inventé.",
  },
  {
    title: "Une voix distinctive",
    body: "Un ton de marque reconnaissable en 3 lignes, qui te différencie sans avoir à crier plus fort.",
  },
  {
    title: "Un fil réutilisable partout",
    body: "Bio, page À propos, posts, pitch client, newsletter : la même colonne vertébrale, déclinée.",
  },
  {
    title: "Des gens qui se reconnaissent",
    body: "Tu pars de ce que la personne vit, avec ses mots à elle, et ça lui donne envie de lire la suite.",
  },
];

const AUDIENCE = [
  {
    label: "Entrepreneur·e en quête de voix",
    body: "Tu lances ou refondes ta marque et tu veux poser un récit fondateur clair, pas un slogan de plus.",
  },
  {
    label: "Freelance qui veut sortir du CV",
    body: "Tu ne veux plus vendre tes compétences à la liste : tu veux raconter ce qui te rend unique.",
  },
  {
    label: "Marque engagée en quête d'incarnation",
    body: "Tu as les valeurs, l'impact, le produit. Manque le récit qui les fait tenir ensemble.",
  },
];

const STEPS = [
  {
    duration: "environ 15 min",
    title: "Le terreau",
    goal: "Remonter aux racines : le déclic, la colère ou l'évidence qui a fait naître ta marque.",
    content: [
      "Les 3 questions fondatrices : pourquoi maintenant, pourquoi toi, pourquoi ça.",
      "Passer d'une liste de faits à une histoire, avec des « mais » et des « donc ».",
      "Mon histoire en version courte, et celle de Lucie, une décoratrice inventée que tu suis dans tout le guide.",
    ],
    activity:
      "Écrire ton « moment de bascule » en 5 lignes, en répondant à : qu'est-ce qui n'allait plus avant cette marque ?",
    deliverable: "Ton paragraphe d'origine prêt à l'emploi (bio long format, page À propos).",
  },
  {
    duration: "environ 15 min",
    title: "La mission",
    goal: "Formuler la transformation que tu rends possible, pas ce que tu vends.",
    content: [
      "La différence entre offre, mission, vision (et pourquoi on confond les trois).",
      "La formule en une phrase : « j'aide [qui] à [transformation] grâce à [comment] ».",
      "Le test des 3 secondes : ta mission tient-elle dans une réponse à « tu fais quoi ? ».",
    ],
    activity:
      "Rédiger 3 versions de ta mission en une phrase, garder celle qui passe le test des 3 secondes.",
    deliverable: "Ta phrase de mission validée, utilisable en pitch et en bio.",
  },
  {
    duration: "environ 15 min",
    title: "Le personnage",
    goal: "Mettre ton client·e au centre du récit, pas ta marque. C'est lui ou elle, le héros.",
    content: [
      "Anatomie d'un personnage-cible : désir, obstacle, peur, victoire visée.",
      "Le rôle de ta marque : guide, pas héros (le piège du « regardez comme on est bons »).",
      "Comment éviter la persona stéréotypée façon « Sophie, 34 ans, aime le yoga ».",
    ],
    activity:
      "Écrire le « avant / après » d'une cliente type : ce qu'elle vivait, ce qu'elle vit grâce à toi.",
    deliverable: "Une fiche personnage actionnable + 2 phrases d'accroche orientées client·e.",
  },
  {
    duration: "environ 20 min",
    title: "Le récit en 3 actes",
    goal: "Structurer ton histoire de marque en 3 actes, la mécanique narrative qui fonctionne depuis Aristote.",
    content: [
      "Acte 1 : le monde d'avant (le problème, le statu quo qui dysfonctionne).",
      "Acte 2 : la rencontre (ce qui change, ta proposition, le pivot).",
      "Acte 3 : le monde d'après (la transformation concrète, ce qui devient possible).",
      "La grille « Il était une fois », à remplir ligne par ligne.",
    ],
    activity: "Remplir le canevas en 3 actes avec les éléments des étapes 1 à 3.",
    deliverable:
      "Ton récit complet en 3 actes, à raccourcir ou à rallonger selon l'endroit où tu le racontes.",
  },
  {
    duration: "environ 15 min",
    title: "La mise en voix",
    goal: "Décliner le récit partout sans le diluer, avec un ton de marque cohérent du pitch au post.",
    content: [
      "Les endroits où la raconter : bio Instagram, page À propos, signature d'e-mail, e-mail de bienvenue.",
      "Les 3 marqueurs de voix : les mots que tu répètes, la longueur de tes phrases, ce que tu ne dis jamais.",
      "Un prompt à copier dans ChatGPT ou Claude, qui part de tes notes et n'invente rien.",
    ],
    activity:
      "Réécrire ta bio Instagram et ta phrase d'ouverture de page À propos avec ton nouveau récit.",
    deliverable: "2 textes prêts à publier + ta charte de voix de marque condensée en 1 page.",
  },
];

const QUESTIONS = [
  {
    q: "C'est quoi, le storytelling de marque ?",
    r: "C'est raconter d'où vient ton projet et ce qu'il change pour les gens, avec une histoire vraie. Tu t'en sers ensuite dans ta bio, sur ta page À propos ou dans un e-mail de bienvenue.",
  },
  {
    q: "Et si je n'ai pas eu de grand déclic ?",
    r: "Beaucoup de projets se décident petit à petit. Dans ce cas, tu écris « peu à peu » et tu racontes ce qui s'est accumulé.",
  },
  {
    q: "Est-ce que je peux l'avoir en PDF ?",
    r: "Tu reçois un modèle Canva. Tu en fais ta copie avec un compte gratuit, tu la remplis, et tu peux ensuite la télécharger en PDF.",
  },
];

const APERCU = [
  {
    nom: "storytelling-faits",
    hautMobile: 435,
    alt: "Page du guide : la même histoire racontée deux fois, d'abord avec des « et puis », ensuite avec un « mais » et un « donc ».",
  },
  {
    nom: "storytelling-la-mienne",
    hautMobile: 599,
    alt: "Page du guide : l'histoire de Laetitia en version courte, avec les « mais » et les « donc » surlignés.",
  },
  {
    nom: "storytelling-moment",
    hautMobile: 622,
    alt: "Page du guide : cinq lignes à remplir pour raconter le moment où ça a changé, avec un exemple sur chacune.",
  },
  {
    nom: "storytelling-trois-actes",
    hautMobile: 528,
    alt: "Page du guide : le récit en trois temps, avant, la rencontre, après.",
  },
  {
    nom: "storytelling-bio",
    hautMobile: 511,
    alt: "Page du guide : ta bio Instagram et le début de ta page À propos, avec un exemple et une case à remplir pour chacune.",
  },
];

function Page() {
  return (
    <Guide
      fond="beurre"
      source="guide-storytelling"
      titre={
        <>
          Ton storytelling de marque, <em>le guide gratuit</em>
        </>
      }
      chapo="Écris l'histoire de ta marque en 5 étapes, avec la méthode que j'utilise avec mes clientes et un exemple de storytelling à suivre du début à la fin."
      bouton="Recevoir le guide"
      note="5 étapes à lire et à remplir directement dans Canva (un compte gratuit suffit)."
      merci="Merci ! Ton guide arrive dans quelques minutes."
      expediteur="Nowadays Agency"
      apercu={{
        titre: (
          <>
            Voilà <em>le guide</em>
          </>
        ),
        texte: "Tu lis, tu regardes ce que raconte Lucie, et tu remplis les cases jaunes.",
        pages: APERCU,
      }}
      fin={{
        titre: (
          <>
            Reçois ton guide <em>maintenant</em>
          </>
        ),
        texte:
          "Il arrive dans ta boîte mail. C'est un modèle Canva : tu en fais ta copie avec un compte gratuit, et tu remplis les pages jaunes. Bonne écriture, Laetitia.",
      }}
    >
      <Pourquoi
        titre={
          <>
            Pourquoi écrire <em>son storytelling&nbsp;?</em>
          </>
        }
        avis="« Simple, clair et hyper efficace. Ce guide m'a permis de créer un storytelling qui résonne vraiment. »"
        signature="Une lectrice"
      >
        <p>
          Tu sais ce que tu fais. Tu sais pourquoi tu le fais. Mais quand il faut le raconter (bio
          Instagram, page À propos, pitch en soirée), la phrase juste s’évapore.
        </p>
        <p>
          Le storytelling, ce n’est pas un exercice de style. C’est le fil qui relie ce que tu fais,
          à qui tu le fais, et pourquoi ça compte. Sans ce fil, ta communication ressemble à toutes
          les autres.
        </p>
        <p>
          Ce guide te donne une méthode concrète, testée sur les marques que j’accompagne, pour
          formuler un récit qui te ressemble, et que tu pourras décliner partout.
        </p>
      </Pourquoi>
      <Benefices
        titre={
          <>
            Ce que tu vas <em>en tirer</em>
          </>
        }
        texte="La structure du récit étape par étape, un exemple suivi du début à la fin, et des cases à remplir avec tes mots."
        liste={BENEFITS}
      />
      <Programme
        titre={
          <>
            5 étapes, <em>environ 80&nbsp;min</em> pour écrire ton récit
          </>
        }
        etapes={STEPS}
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
