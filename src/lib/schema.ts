import { BINOME_PRICING } from "@/lib/binome-pricing";
import { absoluteUrl } from "@/lib/site";

/**
 * Qui est Nowadays, où, et ce qu'elle propose : les données lues par Google et
 * les IA, invisibles à l'écran.
 *
 * Une seule fiche par personne, structure ou offre, avec un `@id`. Les autres
 * pages y renvoient au lieu de la recopier : un fait se corrige ici, une fois.
 *
 * 🔑 Rien ici qui ne soit déjà écrit sur une page du site. Le lieu s'arrête à la
 * commune : ni rue, ni téléphone (choix de Laetitia, 29/12/2026).
 */

const SCHEMA = "https://schema.org";

export const AGENCE = { "@id": absoluteUrl("/#organization") };
export const LAETITIA = { "@id": absoluteUrl("/a-propos#laetitia-mattioli") };
const BINOME = { "@id": absoluteUrl("/accompagnement-communication#offre") };
const AGENCY = { "@id": absoluteUrl("/cooperative-asso#offre") };

const FRANCE = { "@type": "Country", name: "France" };

/** « 2 250 € HT » → 2250 */
const montant = (prix: string) => Number(prix.replace(/\D/g, ""));

/** Présente sur toutes les pages. */
export const ficheAgence = {
  "@context": SCHEMA,
  "@type": "ProfessionalService",
  ...AGENCE,
  name: "Nowadays Agency",
  alternateName: "Nowadays",
  description:
    "Agence de communication indépendante et engagée, spécialisée dans l’art de vivre et la culture. Fondée en 2017 par Laetitia Mattioli, elle est basée à Joigny, dans l’Yonne, et travaille à distance partout en France.",
  url: absoluteUrl("/"),
  logo: absoluteUrl("/images/logo-nowadays.png"),
  image: absoluteUrl("/og-image-nowadays.jpg?v=2027"),
  email: "laetitia@nowadaysagency.com",
  foundingDate: "2017",
  founder: { "@type": "Person", ...LAETITIA, name: "Laetitia Mattioli" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Joigny",
    postalCode: "89300",
    addressRegion: "Bourgogne-Franche-Comté",
    addressCountry: "FR",
  },
  areaServed: FRANCE,
  priceRange: "€€",
  knowsAbout: [
    "communication engagée",
    "communication responsable",
    "communication plus éthique",
    "stratégie de communication",
    "identité visuelle",
    "réseaux sociaux",
    "e-mailing",
    "relations presse",
    "référencement naturel",
  ],
  sameAs: [
    "https://www.instagram.com/nowadaysagency/",
    "https://www.linkedin.com/company/nowadays-agency/",
  ],
};

export const ficheLaetitia = {
  "@type": "Person",
  ...LAETITIA,
  name: "Laetitia Mattioli",
  jobTitle: "Fondatrice de Nowadays Agency",
  description:
    "Fondatrice de Nowadays Agency, à Joigny. Plus de dix ans de marketing digital et plus de 150 projets accompagnés. Elle donne des conférences à l’École des arts décoratifs de Paris, des formations au Bureau de la mode et du design, et intervient devant des étudiant·es de l’ENS et des Mines.",
  url: absoluteUrl("/a-propos"),
  image: absoluteUrl("/images/home/laetitia-objections.jpg"),
  worksFor: { "@type": "ProfessionalService", ...AGENCE, name: "Nowadays Agency" },
  memberOf: {
    "@type": "Organization",
    name: "La Prochaine Aire",
    description: "Tiers-lieu associatif à Joigny, co-fondé par Laetitia Mattioli en 2023.",
    url: "https://laprochaineaire.fr/",
  },
};

/** Le montant hors taxes, puis le même toutes taxes comprises. */
const parMois = (prix: string, taxesComprises: boolean) => ({
  "@type": "UnitPriceSpecification",
  price: montant(prix),
  priceCurrency: "EUR",
  valueAddedTaxIncluded: taxesComprises,
  unitCode: "MON",
  unitText: "mois",
  billingDuration: 6,
});

const aPartirDe = (minPrice: number, taxesComprises: boolean) => ({
  "@type": "PriceSpecification",
  minPrice,
  priceCurrency: "EUR",
  valueAddedTaxIncluded: taxesComprises,
});

export const ficheBinome = {
  "@context": SCHEMA,
  "@type": "Service",
  ...BINOME,
  name: "Ta Binôme de Com’",
  serviceType: "Accompagnement en communication sur six mois",
  description:
    "Pour les accompagnantes, les formatrices, les artistes et les créatrices qui gèrent leur activité seules. Six mois à deux, en visio, partout en France, pour tout mettre en place : stratégie, identité visuelle, site, réseaux sociaux, e-mails, prospection et presse.",
  url: absoluteUrl("/accompagnement-communication"),
  provider: AGENCE,
  areaServed: FRANCE,
  offers: {
    "@type": "Offer",
    url: absoluteUrl("/accompagnement-communication#budget"),
    description: `${BINOME_PRICING.monthlyHt} (${BINOME_PRICING.monthlyTtc}) par mois pendant six mois, soit ${BINOME_PRICING.totalHt} (${BINOME_PRICING.totalTtc}) au total.`,
    priceSpecification: [
      parMois(BINOME_PRICING.monthlyHt, false),
      parMois(BINOME_PRICING.monthlyTtc, true),
    ],
  },
};

export const ficheAgency = {
  "@context": SCHEMA,
  "@type": "Service",
  ...AGENCY,
  name: "Ton Agency de Com’",
  serviceType: "Communication déléguée, du premier plan au bilan",
  description:
    "Pour les associations, les coopératives, les structures culturelles et les entreprises dont le projet est utile aux autres. Elles confient une campagne ou toute leur communication, du premier plan au bilan.",
  url: absoluteUrl("/cooperative-asso"),
  provider: AGENCE,
  areaServed: FRANCE,
  offers: {
    "@type": "Offer",
    url: absoluteUrl("/cooperative-asso#budget"),
    description:
      "À partir de 3 500 € HT (4 200 € TTC) pour toute la mission. Le budget est fixé avant de commencer.",
    priceSpecification: [aPartirDe(3500, false), aPartirDe(4200, true)],
  },
};

/** L'accueil : le nom du site, et les offres rattachées à l'agence. */
export const ficheSite = {
  "@context": SCHEMA,
  "@graph": [
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: "Nowadays Agency",
      alternateName: "Nowadays",
      url: absoluteUrl("/"),
      inLanguage: "fr-FR",
      publisher: AGENCE,
    },
    {
      ...AGENCE,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Les offres de Nowadays Agency",
        itemListElement: [ficheBinome, ficheAgency].map(({ offers, name, url, ...s }) => ({
          ...offers,
          itemOffered: { "@type": "Service", "@id": s["@id"], name, url },
        })),
      },
    },
  ],
};

export const fichePageAPropos = {
  "@context": SCHEMA,
  "@type": "AboutPage",
  url: absoluteUrl("/a-propos"),
  name: "À propos de Nowadays Agency",
  about: AGENCE,
  mainEntity: ficheLaetitia,
};

/** Balise à poser dans le `head` d'une route. */
export const jsonLd = (fiche: object) => ({
  type: "application/ld+json",
  children: JSON.stringify(fiche),
});

/** L'autrice d'un article : Laetitia renvoie à sa fiche, les autres gardent leur nom. */
export const auteurice = (name: string) =>
  name === ficheLaetitia.name
    ? { "@type": "Person", ...LAETITIA, name, url: ficheLaetitia.url }
    : { "@type": "Person", name };
