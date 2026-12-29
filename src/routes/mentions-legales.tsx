import { createFileRoute } from "@tanstack/react-router";
import { PageLegale, PartieLegale } from "@/components/da-2026/Legal";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales | Nowadays Agency" },
      {
        name: "description",
        content:
          "Mentions légales de Nowadays Agency : éditrice, hébergement, propriété intellectuelle, données personnelles, cookies et droit applicable.",
      },
      { property: "og:title", content: "Mentions légales | Nowadays Agency" },
      {
        property: "og:description",
        content:
          "Informations légales de Nowadays Agency : éditrice, hébergement, propriété intellectuelle et données personnelles.",
      },
      { property: "og:url", content: absoluteUrl("/mentions-legales") },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/mentions-legales") }],
  }),
  component: Page,
});

const LAST_UPDATE = "29 décembre 2026";

const SECTIONS = [
  ["editrice", "Éditrice du site"],
  ["publication", "Directrice de la publication"],
  ["hebergeur", "Hébergement"],
  ["pi", "Propriété intellectuelle"],
  ["donnees", "Données personnelles"],
  ["cookies", "Cookies"],
  ["liens", "Liens hypertextes"],
  ["mediation", "Médiation de la consommation"],
  ["droit", "Droit applicable"],
  ["historique", "Historique des mises à jour"],
] as const;

type SectionId = (typeof SECTIONS)[number][0];

const Section = ({ id, children }: { id: SectionId; children: React.ReactNode }) => (
  <PartieLegale id={id} sommaire={SECTIONS}>
    {children}
  </PartieLegale>
);

function Page() {
  return (
    <PageLegale
      titre={
        <>
          Mentions <em>légales</em>
        </>
      }
      chapo="Tout ce qu'il faut savoir sur l'éditrice de ce site, le traitement de vos données et vos droits."
      miseAJour={LAST_UPDATE}
      sommaire={SECTIONS}
    >
      <Section id="editrice">
        <p>
          Le site nowadaysagency.com est édité par Laetitia Mattioli, entrepreneur individuel (EI),
          exerçant sous le nom commercial Nowadays Agency.
        </p>
        <dl>
          <dt>Adresse</dt>
          <dd>6 rue Saint-Jacques, 89300 Joigny, France</dd>

          <dt>SIREN</dt>
          <dd>832 189 070</dd>

          <dt>SIRET du siège</dt>
          <dd>832 189 070 00028</dd>

          <dt>Code APE</dt>
          <dd>70.21Z, conseil en relations publiques et communication</dd>

          <dt>Immatriculation</dt>
          <dd>
            Immatriculée au Registre National des Entreprises (RNE) tenu par l’INPI depuis le 10
            septembre 2025.
          </dd>

          <dt>TVA</dt>
          <dd>
            Assujettie à la TVA depuis le 6 novembre 2026. N° de TVA intracommunautaire&nbsp;: FR
            40832189070.
          </dd>

          <dt>Téléphone</dt>
          <dd>
            <a href="tel:+33614133921">06 14 13 39 21</a>
          </dd>

          <dt>E-mail</dt>
          <dd>
            <a href="mailto:laetitia@nowadaysagency.com">laetitia@nowadaysagency.com</a>
          </dd>
        </dl>
      </Section>

      <Section id="publication">
        <p>Laetitia Mattioli.</p>
      </Section>

      <Section id="hebergeur">
        <p>
          Le site est hébergé par Lovable Labs Sweden AB, Regeringsgatan 25, 111 53 Stockholm,
          Suède. Lovable ne publie pas de numéro de téléphone&nbsp;; contact&nbsp;:
          support@lovable.dev. Site &nbsp;:{" "}
          <a href="https://lovable.dev" target="_blank" rel="noopener noreferrer">
            lovable.dev
          </a>
          .
        </p>
      </Section>

      <Section id="pi">
        <p>
          L’ensemble des contenus de ce site (textes, images, illustrations, graphismes, logos,
          éléments d’identité visuelle, structure et code) est protégé par le droit de la propriété
          intellectuelle. Sauf mention contraire, ces contenus sont la propriété de Laetitia
          Mattioli ou font l’objet d’une autorisation d’usage.
        </p>
        <p>
          Toute reproduction, représentation, adaptation ou exploitation, totale ou partielle, sur
          quelque support que ce soit, est interdite sans autorisation écrite préalable.
        </p>
        <p>
          Les marques, noms et logos des structures citées à titre de références appartiennent à
          leurs titulaires respectifs et sont reproduits avec leur accord ou dans le cadre du droit
          de citation.
        </p>
      </Section>

      <Section id="donnees">
        <p>
          Les données personnelles collectées sur ce site sont celles que vous transmettez&nbsp;:
          formulaire de contact, prise de rendez-vous, demande d’un guide gratuit, inscription à la
          newsletter <em>La Voix Off</em>. Elles servent à répondre à votre demande, à organiser un
          échange, à vous envoyer le guide demandé ou la newsletter à laquelle vous vous êtes
          inscrit·e. Elles ne sont ni vendues, ni cédées, ni transmises à des tiers à des fins
          commerciales.
        </p>
        <p>
          Conformément au règlement général sur la protection des données (RGPD) et à la loi
          Informatique et Libertés, vous disposez d’un droit d’accès, de rectification,
          d’effacement, de limitation, d’opposition et de portabilité sur vos données. Pour
          l’exercer, écrivez à{" "}
          <a href="mailto:laetitia@nowadaysagency.com">laetitia@nowadaysagency.com</a>. Vous pouvez
          également introduire une réclamation auprès de la CNIL&nbsp;:{" "}
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
            cnil.fr
          </a>
          .
        </p>
        <p>La mesure de fréquentation du site est décrite dans la section 6 ci-dessous.</p>
      </Section>

      <Section id="cookies">
        <p>
          Ce site ne dépose aucun cookie publicitaire. Un seul cookie est déposé sans vous demander
          votre accord&nbsp;: «&nbsp;__cf_bm&nbsp;», posé par Cloudflare, le service qui protège le
          site contre les robots. Il est nécessaire à sa sécurité et expire au bout de 30 minutes.
        </p>
        <p>
          <strong>Google Analytics, seulement si vous acceptez.</strong> Ce service me dit quelles
          pages sont lues, d’où viennent les visites et sur quel type d’appareil. Il dépose des
          cookies de mesure («&nbsp;_ga&nbsp;» et «&nbsp;_ga_&nbsp;» suivi d’un identifiant), qui
          expirent au bout de 13 mois. Les données sont traitées pour mon compte par Google Ireland
          Limited et peuvent être transférées aux États-Unis, dans le cadre de protection des
          données entre l’Union européenne et les États-Unis. Les données liées à ces cookies sont
          conservées 14 mois au plus après votre dernière visite. Les fonctions publicitaires de
          Google sont désactivées sur ce site. En savoir plus&nbsp;:{" "}
          <a
            href="https://policies.google.com/privacy?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            règles de confidentialité de Google
          </a>
          .
        </p>
        <p>
          Si vous refusez, rien n’est envoyé à Google et le site fonctionne de la même façon. Votre
          réponse est gardée six mois sur votre appareil. Vous pouvez changer d’avis à tout moment
          avec «&nbsp;Gérer mes cookies&nbsp;», en bas de chaque page&nbsp;: un refus efface les
          cookies de Google Analytics.
        </p>
        <p>
          Le site utilise aussi deux outils de mesure sans cookie, pour toutes les visites. Le
          premier est interne&nbsp;: il compte les pages vues, la provenance des visites et le type
          d’appareil, sans enregistrer votre adresse IP. Le second est le service de statistiques de
          Lovable, l’hébergeur du site&nbsp;: il relève les pages consultées et les clics au cours
          d’une visite, avec un identifiant de visite qui n’est pas enregistré sur votre
          appareil&nbsp;; ces données sont traitées par Lovable. Les polices de caractères sont
          hébergées sur le site lui-même&nbsp;: aucune connexion à un service extérieur.
        </p>
      </Section>

      <Section id="liens">
        <p>
          Le site peut contenir des liens vers des sites tiers. Nowadays Agency n’exerce aucun
          contrôle sur leur contenu et ne saurait être tenue responsable de ce qui y est publié.
        </p>
      </Section>

      <Section id="mediation">
        <p>
          Les prestations proposées par Nowadays Agency s’adressent exclusivement à des
          professionnel·les&nbsp;: micro-entrepreneur·es et indépendant·es, associations,
          entreprises, établissements et collectivités. Aucun contrat n’étant conclu avec des
          consommateurs au sens du Code de la consommation, le dispositif de médiation de la
          consommation prévu à l’article L.612-1 ne s’applique pas.
        </p>
      </Section>

      <Section id="droit">
        <p>
          Les présentes mentions légales sont soumises au droit français. En cas de litige, les
          tribunaux français sont compétents dans les conditions prévues par les règles de droit
          commun.
        </p>
      </Section>

      <Section id="historique">
        <p>
          Dernière mise à jour&nbsp;: {LAST_UPDATE}. Cette version ajoute Google Analytics, qui
          n’est utilisé qu’avec votre accord. Elle remplace la version du 27 décembre 2026.
        </p>
      </Section>
    </PageLegale>
  );
}
