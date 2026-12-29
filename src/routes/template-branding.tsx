import { createFileRoute } from "@tanstack/react-router";
import { Bande, Duo, Foire, typo } from "@/components/da-2026/Briques";
import { Guide } from "@/components/da-2026/Guide";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/template-branding")({
  head: () => ({
    meta: [
      { title: "Template branding gratuit : ta plateforme de marque" },
      {
        name: "description",
        content:
          "Un modèle Canva gratuit pour écrire ta plateforme de marque en 7 petites étapes, de ta mission à ton identité visuelle, avec un exemple suivi.",
      },
      { property: "og:title", content: "Template branding gratuit : ta plateforme de marque" },
      {
        property: "og:description",
        content:
          "Le modèle à remplir dans Canva pour poser ta marque en 7 petites étapes. Gratuit, reçu par e-mail.",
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
    body: "Ce qui t'agace depuis longtemps, et ce que tu aimerais voir changer. Tu repars avec une phrase.",
  },
  {
    title: "Ton audience",
    body: "Une seule vraie personne, avec ses mots à elle : ce qu'elle cherche, ce qui la retient, et le moment où elle pense à toi.",
  },
  {
    title: "Ton positionnement",
    body: "Ce que les autres ne font pas, et ta phrase de présentation : quoi, pour qui, et ce qu'on y gagne.",
  },
  {
    title: "Tes valeurs",
    body: "Trois valeurs à choisir, comment elles se voient dans ton travail, ce contre quoi tu te bats et la cause que tu défends.",
  },
  {
    title: "Ton ton",
    body: "Trois mots qui te ressemblent, les tiens, ceux que tu laisses aux autres, et une première phrase réécrite.",
  },
  {
    title: "Ton identité visuelle",
    body: "Six images qui te plaisent, trois couleurs, deux polices et une piste pour ton logo, réunies sur une page.",
  },
  {
    title: "Tes sujets",
    body: "De quoi tu vas parler dans tes posts, tes e-mails et sur ton site, avec tes trois premières idées de contenus.",
  },
];

const QUESTIONS = [
  {
    q: "C'est quoi, une plateforme de marque ?",
    r: "Un document qui dit ce que ta marque défend, à qui elle parle et à quoi on la reconnaît. Dans ce modèle, tu l'écris petit bout par petit bout, et tu la résumes à la fin sur une seule page.",
  },
  {
    q: "Est-ce que je repars avec un logo et une charte graphique ?",
    r: "Tu repars avec trois couleurs, deux polices et une piste pour ton logo, réunies sur une page. Le logo lui-même reste à dessiner, par toi ou par quelqu'un dont c'est le métier.",
  },
  {
    q: "Est-ce que je peux l'avoir en PDF ?",
    r: "Tu reçois un modèle Canva. Tu en fais ta copie avec un compte gratuit, tu la remplis, et tu peux ensuite la télécharger en PDF.",
  },
];

const APERCU = [
  {
    nom: "branding-phrase",
    hautMobile: 600,
    alt: "Page du modèle : une phrase à compléter, « je fais, pour, afin de, sans », avec l'exemple de Nina, prof de chant.",
  },
  {
    nom: "branding-valeurs",
    hautMobile: 490,
    alt: "Page du modèle : une vingtaine de valeurs, comme le plaisir, la lenteur ou la franchise, dont trois à choisir.",
  },
  {
    nom: "branding-avant-apres",
    hautMobile: 480,
    alt: "Page du modèle : la première phrase du site de Nina avant et après, puis une case pour réécrire la tienne.",
  },
  {
    nom: "branding-couleurs",
    hautMobile: 475,
    alt: "Page du modèle : trois couleurs, pour le fond, pour le texte et pour qu'on se souvienne de toi.",
  },
  {
    nom: "branding-une-page",
    hautMobile: 522,
    alt: "Page du modèle : ta marque sur une page, six cases où recopier l'essentiel.",
  },
];

function Page() {
  return (
    <Guide
      fond="rose"
      source="template-branding"
      titre={
        <>
          Ton template de branding <em>gratuit</em>
        </>
      }
      chapo="Que dit-on de toi quand on te recommande ? Un modèle à remplir en 7 petites étapes, avec une seule chose à faire par page, pour écrire ta plateforme de marque à ton rythme."
      bouton="Recevoir mon modèle"
      note="Gratuit, à remplir directement dans Canva (un compte gratuit suffit)."
      merci="Merci ! Ton template arrive dans quelques minutes."
      apercu={{
        titre: (
          <>
            Voilà <em>le modèle</em>
          </>
        ),
        texte: "Une seule chose à faire par page, et les cases jaunes sont pour toi.",
        pages: APERCU,
      }}
      fin={{
        titre: (
          <>
            Reçois ton template <em>maintenant</em>
          </>
        ),
        texte:
          "Il arrive dans ta boîte mail. C'est un modèle Canva : tu en fais ta copie avec un compte gratuit, et tu remplis les cases jaunes. À toi de jouer, Laetitia.",
      }}
    >
      <Bande>
        <div className="centre">
          <h2>
            Ta stratégie de marque, <em>en 7 étapes</em>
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
          À toi si tu lances ton projet, ou s’il tourne déjà et que tu n’arrives toujours pas à dire
          simplement ce que tu fais.
        </p>
        <p>À la fin, tu auras&nbsp;:</p>
        <ul className="puces">
          <li>Une phrase pour dire ce que tu fais, et pour qui.</li>
          <li>Ta marque résumée sur une seule page.</li>
          <li>Ton identité visuelle sur une autre, à donner à qui crée un visuel pour toi.</li>
        </ul>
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
