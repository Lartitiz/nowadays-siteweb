import { createFileRoute } from "@tanstack/react-router";
import { Benefices, Guide, PourQui, Pourquoi, Programme } from "@/components/da-2026/Guide";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/guide-storytelling")({
  head: () => ({
    meta: [
      { title: "Guide storytelling gratuit : la méthode en 5 étapes" },
      {
        name: "description",
        content:
          "Reçois le guide gratuit pour écrire le storytelling de ta marque en 5 étapes. Canevas pratique, exemples concrets, méthode testée sur des marques éthiques.",
      },
      { property: "og:title", content: "Guide storytelling gratuit : la méthode en 5 étapes" },
      {
        property: "og:description",
        content:
          "Le guide gratuit pour structurer ton récit de marque en 5 étapes. Canevas pratique inclus.",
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
    body: "Une histoire de marque ancrée, qui parle au cœur sans tomber dans le pathos ni le storytelling de coach.",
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
    title: "Des contenus qui convertissent",
    body: "Sans vendre. Parce qu'une bonne histoire fait plus de travail qu'une promo répétée 30 fois.",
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
    label: "Marque éthique en quête d'incarnation",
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
      "Distinguer le récit personnel et le récit de marque, sans les confondre.",
      "Exemples : 2 marques éthiques qui racontent leur origine sans tomber dans la confession.",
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
      "Adaptation aux formats courts : bio Instagram, séquence e-mail, page de vente.",
    ],
    activity: "Remplir le canevas en 3 actes avec les éléments des étapes 1 à 3.",
    deliverable:
      "Ta narrative complète, prête à être déclinée : la colonne vertébrale de toute ta com'.",
  },
  {
    duration: "environ 15 min",
    title: "La mise en voix",
    goal: "Décliner le récit partout sans le diluer, avec un ton de marque cohérent du pitch au post.",
    content: [
      "Les 4 surfaces clés : bio (Insta / LinkedIn), page À propos, pitch oral, signature email.",
      "Les 3 marqueurs de voix : vocabulaire récurrent, rythme de phrase, ce qu'on ne dit jamais.",
      "Les pièges : voix corporate, jargon coach, fausse intimité.",
    ],
    activity:
      "Réécrire ta bio Instagram et ta phrase d'ouverture de page À propos avec ton nouveau récit.",
    deliverable: "2 textes prêts à publier + ta charte de voix de marque condensée en 1 page.",
  },
];

function Page() {
  return (
    <Guide
      fond="beurre"
      source="guide-storytelling"
      titre={
        <>
          Le guide storytelling <em>gratuit</em>
        </>
      }
      chapo="Écris l'histoire de ta marque en 5 étapes, avec la méthode que j'utilise avec mes clientes pour transformer un message flou en récit qui résonne."
      bouton="Recevoir le guide"
      note="5 étapes, canevas inclus. Plus de 200 marques engagées ont déjà structuré leur récit avec."
      merci="Merci ! Ton guide arrive dans quelques minutes."
      expediteur="Nowadays Agency"
      fin={{
        titre: (
          <>
            Reçois ton guide <em>maintenant</em>
          </>
        ),
        texte: "Le guide arrive directement dans ta boîte mail. Bonne écriture, Laetitia.",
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
        texte="Les mots qui font mouche, la structure du récit étape par étape, des exemples concrets (oui, même Harry Potter) : tout est prêt à appliquer."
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
    </Guide>
  );
}
