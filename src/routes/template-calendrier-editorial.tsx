import { createFileRoute } from "@tanstack/react-router";
import { Bande, Duo, typo } from "@/components/da-2026/Briques";
import { Guide } from "@/components/da-2026/Guide";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/template-calendrier-editorial")({
  head: () => ({
    meta: [
      { title: "Calendrier éditorial gratuit à remplir | Google Sheets | Nowadays" },
      {
        name: "description",
        content:
          "Reçois gratuitement mon calendrier éditorial : un Google Sheets à copier, avec 48 idées de contenus à compléter et ton mois qui se remplit tout seul.",
      },
      { property: "og:title", content: "Calendrier éditorial gratuit à remplir" },
      {
        property: "og:description",
        content:
          "48 idées de contenus à compléter avec ton histoire, et un calendrier pour leur donner une date. Gratuit, reçu par e-mail.",
      },
      { property: "og:url", content: absoluteUrl("/template-calendrier-editorial") },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/template-calendrier-editorial") }],
  }),
  component: Page,
});

const ONGLETS = [
  {
    title: "Ta base",
    body: "À qui tu parles, tes trois sujets et ton rythme. Huit cases, une phrase dans chacune, et tu le fais une seule fois.",
  },
  {
    title: "Les idées",
    body: "48 idées à compléter avec ton histoire. Chacune te dit quoi raconter, à quoi elle sert et dans quel format.",
  },
  {
    title: "Le calendrier",
    body: "Une ligne par contenu, avec sa date et où tu en es : une idée, en cours, prêt ou publié.",
  },
  {
    title: "Ton mois",
    body: "Il se remplit tout seul avec tes dates. Tu vois d'un coup d'œil si tu ne parles que de ton offre, ou jamais.",
  },
  {
    title: "Ton bilan",
    body: "Quatre chiffres et deux questions par mois, pour savoir ce que tu refais et ce que tu arrêtes.",
  },
  {
    title: "Plus d'idées avec l'IA",
    body: "Un prompt déjà rempli avec les réponses de ta base, à copier quand tu veux d'autres idées.",
  },
];

function Page() {
  return (
    <Guide
      fond="beurre"
      source="calendrier-editorial"
      titre={
        <>
          Ton calendrier éditorial <em>à remplir</em>
        </>
      }
      chapo="On est mardi, il faudrait publier, et tu fixes ton écran. Avec ce calendrier, tu notes tes idées quand elles viennent, tu leur donnes une date, et mardi prochain tu n'as plus qu'à regarder."
      bouton="Recevoir le calendrier"
      note="Gratuit, à remplir dans Google Sheets (un compte Google gratuit suffit)."
      merci="Merci ! Ton calendrier arrive dans quelques minutes."
      fin={{
        titre: (
          <>
            Reçois ton calendrier <em>maintenant</em>
          </>
        ),
        texte:
          "Il arrive dans ta boîte mail. Tu en fais ta copie dans Google Sheets, et tu remplis les cases jaunes. À toi de jouer, Laetitia.",
      }}
    >
      <Bande>
        <div className="centre">
          <h2>
            Ce que tu vas <em>y trouver</em>
          </h2>
        </div>
        <ol className="huit">
          {ONGLETS.map((onglet, i) => (
            <li key={onglet.title}>
              <span aria-hidden="true">{i + 1}</span>
              <h3>{typo(onglet.title)}</h3>
              <p>{typo(onglet.body)}</p>
            </li>
          ))}
        </ol>
      </Bande>
      <Duo
        titre={
          <>
            À qui s’adresse <em>ce calendrier&nbsp;?</em>
          </>
        }
      >
        <p>
          À toi si tu gères ta com’ toi-même, et que tu cherches quoi publier au moment de publier.
        </p>
        <p>
          Tu choisis un rythme que tu peux tenir, même une semaine où tout va de travers. Et si tu
          sautes un jour, personne ne va appeler la police du calendrier.
        </p>
      </Duo>
    </Guide>
  );
}
