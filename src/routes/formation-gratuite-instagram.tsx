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
    body: "Des méthodes testées sur des marques éthiques. Pas du blabla de coach business.",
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
    title: "Bases",
    goal: "Poser des fondations solides et cohérentes, alignées avec ton univers lifestyle/éthique.",
    content: [
      "Contexte & enjeux : pourquoi un bon profil, alignement des valeurs.",
      "2 axes clés : bio (positionnement, ton, CTA minimal) et photo (cohérence visuelle).",
      "Les « highlights éthiques » triés et structurés.",
    ],
    activity: "Remplir une grille « identité visuelle + 3 parties clés de la bio ».",
    deliverable: "Version prête de ta bio + plan rapide de 3 highlights alignés.",
  },
  {
    duration: "environ 20 min",
    title: "Stratégie média",
    goal: "Jeter les bases d'un mix de formats (visuels / vidéos) adaptés à ton audience.",
    content: [
      "Panorama des formats : Reels, Feed, Stories, Carrousels.",
      "Exemples inspirants, codes éthiques centrés communauté & storytelling.",
    ],
    activity:
      "Remplir ta grille média hebdomadaire (ex. Lundi : quote + Reel, Mercredi : carrousel, Vendredi : Story participative).",
    deliverable: "Plan média hebdo visuel + note « pourquoi ce choix, impact attendu ».",
  },
  {
    duration: "environ 15 min",
    title: "Stratégie description",
    goal: "Maîtriser les mots justes, efficaces, alignés, pour inviter à l'action en douceur.",
    content: [
      "Anatomie d'une légende qui fonctionne : accroche, storytelling, valeur, CTA.",
      "3 modèles de légendes : storytelling produit, engagement doux, appel à la réflexion.",
    ],
    activity: "Choisir un de tes futurs posts et réécrire la légende en appliquant un modèle.",
    deliverable: "Ta légende prête, avec note « pourquoi ça marche ».",
  },
  {
    duration: "environ 15 min",
    title: "Stratégie d'engagement",
    goal: "Réveiller une communauté engagée sans y passer ta vie.",
    content: [
      "Formats d'engagement efficaces : questions ouvertes, sondages Story, tags/collabs.",
      "Calendrier interactif (ex. « poser une question le mardi », « répondre aux DM le jeudi »).",
    ],
    activity: "Identifier 2 à 3 tactiques d'engagement à tester cette semaine.",
    deliverable: "Mini-planning d'interactions + 2 modèles de phrases à adapter.",
  },
  {
    duration: "environ 20 min",
    title: "Planification",
    goal: "Transformer ton énergie en routine fluide et créative, sans pression.",
    content: [
      "Pourquoi un calendrier éditorial : clarté, régularité, alignement.",
      "Les 4 piliers de contenu (inspiration, mise en valeur, communauté, valeurs).",
    ],
    activity: "Remplir un calendrier type (1 mois) avec ton mix de contenu selon tes 4 piliers.",
    deliverable: "Calendrier éditorial visuel (template Canva) prêt à l'emploi.",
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
      note="5 modules, environ 90 minutes. Plus de 200 créatrices et projets engagés l'ont déjà téléchargé."
      merci="Merci ! Ton guide arrive dans quelques minutes."
      expediteur="Laetitia de Nowadays"
      fin={{
        titre: (
          <>
            Reçois ton guide <em>maintenant</em>
          </>
        ),
        texte: "Le guide arrive directement dans ta boîte mail. Bonne lecture, Laetitia.",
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
