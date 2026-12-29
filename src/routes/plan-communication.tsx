import { createFileRoute } from "@tanstack/react-router";
import { Bande, Duo, Foire, typo } from "@/components/da-2026/Briques";
import { Guide, PourQui } from "@/components/da-2026/Guide";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/plan-communication")({
  head: () => ({
    meta: [
      { title: "Modèle de plan de communication gratuit, avec exemples" },
      {
        name: "description",
        content:
          "Un modèle de plan de communication gratuit : 32 pages à remplir dans Canva, de tes objectifs à ton calendrier de contenus, avec des exemples.",
      },
      { property: "og:title", content: "Modèle de plan de communication gratuit, avec exemples" },
      {
        property: "og:description",
        content:
          "Tes objectifs, ta cliente idéale, tes messages, tes canaux et tes contenus dans un seul document. Gratuit, reçu directement par e-mail.",
      },
      { property: "og:url", content: absoluteUrl("/plan-communication") },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/plan-communication") }],
  }),
  component: Page,
});

const PARTIES = [
  {
    title: "Tes fondations",
    body: "Ta marque en une phrase, tes 3 objectifs sur 6 mois et ce que tu refuses de faire.",
  },
  {
    title: "Ta cliente idéale",
    body: "Ses problèmes, ses besoins, son budget, et les endroits où tu peux la trouver.",
  },
  {
    title: "Tes messages clés",
    body: "Les 3 à 5 messages que tu veux répéter partout, et l'action que tu proposes à la fin.",
  },
  {
    title: "Tes canaux",
    body: "Instagram, site, newsletter, Pinterest : lesquels sont prioritaires, et combien de temps tu peux vraiment leur donner.",
  },
  {
    title: "Tes 4 grands sujets",
    body: "Quatre familles de contenus avec des exemples, puis un calendrier du mois pour les placer.",
  },
  {
    title: "Tes modèles",
    body: "Un endroit où ranger tes modèles de posts et de newsletters, pour ne pas repartir de zéro.",
  },
  {
    title: "Ta liste de tâches",
    body: "Ce que tu fais chaque semaine du mois, et tous tes outils au même endroit.",
  },
  {
    title: "Tes rituels",
    body: "Les petites choses à faire régulièrement, pour ne pas te décourager.",
  },
];

const AUDIENCE = [
  {
    label: "Tu te lances",
    body: "Tu démarres ton projet et tu veux poser une base solide, sans réinventer ta com' chaque semaine.",
  },
  {
    label: "Tu publies sans trop savoir pourquoi",
    body: "Tu communiques depuis un moment, et tu as besoin de remettre du sens dans tout ça.",
  },
  {
    label: "Vous êtes plusieurs",
    body: "Dans une association ou une coopérative, il vous faut un document commun, à mettre à jour ensemble.",
  },
];

const QUESTIONS = [
  {
    q: "C'est quoi, un plan de communication ?",
    r: "Un document qui dit ce que tu veux obtenir, à qui tu parles, ce que tu racontes et à quel endroit. Tu y reviens chaque semaine pour savoir quoi faire.",
  },
  {
    q: "Est-ce qu'il existe en Word, en Excel ou en PDF ?",
    r: "C'est un modèle Canva. Tu en fais ta copie avec un compte gratuit, tu la remplis, et tu peux la télécharger en PDF. Je n'ai pas de version Word ni Excel.",
  },
  {
    q: "Est-ce qu'il marche pour une association ?",
    r: "Oui. Les exemples parlent d'une créatrice de bijoux, mais les questions restent les mêmes. La « cliente idéale » devient la personne que vous voulez toucher, par exemple une adhérente ou un donateur.",
  },
];

const APERCU = [
  {
    nom: "plan-de-com-messages",
    hautMobile: 521,
    alt: "Page du modèle : une phrase à compléter, « je fais, pour, afin de, sans », avec l'exemple d'une créatrice d'alliances.",
  },
  {
    nom: "plan-de-com-objectifs",
    hautMobile: 510,
    alt: "Page du modèle : trois cases à remplir pour tes 3 objectifs prioritaires sur 6 mois, avec un exemple sous chacune.",
  },
  {
    nom: "plan-de-com-canaux",
    hautMobile: 542,
    alt: "Page du modèle : Instagram, site, newsletter, influence, avec le temps que tu peux donner à chaque canal.",
  },
  {
    nom: "plan-de-com-calendrier",
    hautMobile: 568,
    alt: "Page du modèle : un calendrier Instagram du mois, où chaque contenu est placé selon son rôle.",
  },
  {
    nom: "plan-de-com-taches",
    hautMobile: 553,
    alt: "Page du modèle : la liste de tâches du mois, semaine par semaine.",
  },
];

function Page() {
  return (
    <Guide
      fond="lilas"
      source="plan-communication"
      titre={
        <>
          Ton modèle de plan de communication <em>à remplir</em>
        </>
      }
      chapo="Tu en as marre de poster « au feeling » sans savoir si ça marche ? Ce modèle de plan de communication t'aide à décider quoi dire, à qui, et où. Tu le remplis dans Canva, à ton rythme."
      bouton="Recevoir le modèle"
      note="Gratuit, reçu directement par e-mail."
      merci="Merci ! Ton plan de com' arrive dans quelques minutes."
      apercu={{
        titre: (
          <>
            Des cases à remplir, <em>et des exemples</em>
          </>
        ),
        texte: "Voilà cinq des 32 pages du modèle.",
        pages: APERCU,
      }}
      fin={{
        titre: (
          <>
            Reçois ton plan de com’ <em>maintenant</em>
          </>
        ),
        texte: "Le modèle arrive directement dans ta boîte mail. Bon plan de com', Laetitia.",
      }}
    >
      <Bande>
        <div className="centre">
          <h2>
            Ce que tu vas <em>y écrire</em>
          </h2>
        </div>
        <ol className="huit">
          {PARTIES.map((partie, i) => (
            <li key={partie.title}>
              <span aria-hidden="true">{i + 1}</span>
              <h3>{typo(partie.title)}</h3>
              <p>{typo(partie.body)}</p>
            </li>
          ))}
        </ol>
      </Bande>
      <Duo
        titre={
          <>
            Comment <em>t’en servir&nbsp;?</em>
          </>
        }
      >
        <p>
          Ne le remplis pas tout d’un coup. Avance page par page, au fur et à mesure&nbsp;: c’est un
          outil vivant.
        </p>
        <p>
          Reviens-y ensuite chaque semaine, par exemple en bloquant 30&nbsp;minutes le lundi matin
          pour consulter ton plan.
        </p>
        <p>Et si quelque chose ne fonctionne pas, tu ajustes.</p>
      </Duo>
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
