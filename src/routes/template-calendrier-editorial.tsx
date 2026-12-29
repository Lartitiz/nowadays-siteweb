import { createFileRoute } from "@tanstack/react-router";
import { Bande, Duo, Foire, typo } from "@/components/da-2026/Briques";
import { Guide } from "@/components/da-2026/Guide";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/template-calendrier-editorial")({
  head: () => ({
    meta: [
      { title: "Modèle de calendrier éditorial gratuit pour Google Sheets" },
      {
        name: "description",
        content:
          "Un modèle de calendrier éditorial gratuit à copier dans Google Sheets, avec 48 idées de contenus à compléter et ton mois qui se remplit tout seul.",
      },
      {
        property: "og:title",
        content: "Modèle de calendrier éditorial gratuit pour Google Sheets",
      },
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

type Capture = {
  nom: string;
  alt: string;
  width: number;
  height: number;
  /** Même onglet, resserré sur les colonnes utiles pour rester lisible au téléphone. */
  mobile: { width: number; height: number };
};

const MOIS: Capture = {
  nom: "mois",
  alt: "L'onglet « Ton mois » en janvier : deux contenus par semaine, le mardi et le jeudi, affichés dans les cases du calendrier.",
  width: 1865,
  height: 1364,
  mobile: { width: 776, height: 1120 },
};

const ONGLETS: { title: string; body: string; capture: Capture }[] = [
  {
    title: "Ta base",
    body: "À qui tu parles, tes trois sujets et ton rythme. Huit cases, une phrase dans chacune, et tu le fais une seule fois.",
    capture: {
      nom: "base",
      alt: "L'onglet « Ta base » : une question par ligne, une case jaune à remplir, et la réponse de Nina en exemple.",
      width: 1861,
      height: 763,
      mobile: { width: 760, height: 763 },
    },
  },
  {
    title: "Les idées",
    body: "48 idées à compléter avec ton histoire. Chacune te dit quoi raconter, à quoi elle sert et dans quel format.",
    capture: {
      nom: "idees",
      alt: "L'onglet « Les idées » : une liste d'idées à cocher, avec ce que tu racontes, à quoi ça sert et le format.",
      width: 1807,
      height: 880,
      mobile: { width: 800, height: 726 },
    },
  },
  {
    title: "Le calendrier",
    body: "Une ligne par contenu, avec sa date et où tu en es : une idée, en cours, prêt ou publié.",
    capture: {
      nom: "lignes",
      alt: "L'onglet « Le calendrier » : huit contenus de janvier, avec leur date, leur idée, leur format et où ils en sont.",
      width: 1316,
      height: 464,
      mobile: { width: 680, height: 464 },
    },
  },
];

const ENSUITE = [
  {
    title: "Ton bilan",
    body: "Quatre chiffres et deux questions par mois, pour savoir ce que tu refais et ce que tu arrêtes.",
  },
  {
    title: "Plus d'idées avec l'IA",
    body: "Un prompt déjà rempli avec les réponses de ta base, à copier quand tu veux d'autres idées.",
  },
];

function Onglet({ capture }: { capture: Capture }) {
  const src = `/guide/calendrier-${capture.nom}`;
  return (
    <picture>
      <source
        media="(max-width: 760px)"
        srcSet={`${src}-mobile.webp`}
        width={capture.mobile.width}
        height={capture.mobile.height}
      />
      <img
        src={`${src}.webp`}
        alt={typo(capture.alt)}
        width={capture.width}
        height={capture.height}
        loading="lazy"
      />
    </picture>
  );
}

const QUESTIONS = [
  {
    q: "C'est quoi, un calendrier éditorial ?",
    r: "Un tableau où tu notes ce que tu vas publier, quel jour et dans quel format. Tu décides à l'avance, au lieu de chercher une idée le jour même.",
  },
  {
    q: "Est-ce que je peux l'avoir en Excel ?",
    r: "Il est fait pour Google Sheets, avec un compte Google gratuit. Je te conseille d'y rester : ton mois se remplit avec des formules, et je ne peux pas te promettre qu'elles marchent toutes dans Excel.",
  },
  {
    q: "C'est vraiment gratuit ?",
    r: "Oui. Tu me laisses ton prénom et ton e-mail, et tu reçois ensuite mes e-mails. Tu te désinscris en un clic quand tu veux.",
  },
];

function Page() {
  return (
    <Guide
      fond="beurre"
      source="calendrier-editorial"
      titre={
        <>
          Calendrier éditorial gratuit <em>à remplir</em>
        </>
      }
      chapo="On est mardi, il faudrait publier, et tu fixes ton écran. Avec ce modèle de calendrier éditorial, tu notes tes idées quand elles viennent, tu leur donnes une date, et mardi prochain tu n'as plus qu'à regarder."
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
      <Bande className="captures">
        <div className="centre">
          <h2>
            Ton mois <em>se remplit tout seul</em>
          </h2>
          <p>
            Tu notes tes contenus, tu leur donnes une date, et ils s’affichent ici. Pour te montrer,
            j’ai rempli le mois de janvier de Nina, une prof de chant que j’ai inventée.
          </p>
        </div>
        <Onglet capture={MOIS} />
        <div className="reperes">
          <p>Sous le mois, trois chiffres te disent si tu ne parles que de ton offre, ou jamais.</p>
          <img
            src="/guide/calendrier-reperes.webp"
            alt={typo(
              "Le compte du mois : 3 contenus pour me faire découvrir, 3 pour créer la confiance, 2 pour proposer mon offre.",
            )}
            width={1865}
            height={310}
            loading="lazy"
          />
        </div>
      </Bande>
      <Bande className="captures">
        <div className="centre">
          <h2>
            Ce que tu vas <em>y remplir</em>
          </h2>
        </div>
        <ol className="onglets">
          {ONGLETS.map((onglet) => (
            <li key={onglet.title}>
              <h3>{typo(onglet.title)}</h3>
              <p>{typo(onglet.body)}</p>
              <Onglet capture={onglet.capture} />
            </li>
          ))}
        </ol>
        <div className="lignes">
          {ENSUITE.map((onglet) => (
            <div key={onglet.title}>
              <h3>{typo(onglet.title)}</h3>
              <p>{typo(onglet.body)}</p>
            </div>
          ))}
        </div>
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
