import { CALENDLY_URL } from "@/components/da/constants";

const ARTICLES = [
  {
    href: "https://www.ladn.eu/adn-business/experts-metiers/marketing/marketing-strategique/future-of-influence/comment-reussir-programme-dambassadeurs-marque/",
    logo: "/da-2026/accueil/media0.jpg",
    media: "L’ADN Business",
    titre: "Les ambassadeurs de marque",
  },
  {
    href: "https://www.e-marketing.fr/Thematique/academie-1078/webreportage-10162/Laetitia-Mattioli-Fondatrice-nowadays-Agency-330712.htm",
    logo: "/da-2026/accueil/media1.jpg",
    media: "e-marketing.fr",
    titre: "Rencontre avec Laetitia",
  },
  {
    href: "https://www.lebonbon.fr/paris/loisirs/marche-ecolo-nowadays-market-jardin-21/",
    logo: "/da-2026/accueil/media2.jpg",
    media: "Le Bonbon",
    titre: "Le Nowadays Market",
  },
];

export function Presse() {
  return (
    <>
      <section className="media">
        <h2>
          Vu dans <em>la presse.</em>
        </h2>
        {ARTICLES.map((a) => (
          <a key={a.href} href={a.href}>
            <img src={a.logo} alt={a.media} loading="lazy" />
            <span>{a.titre}</span>
          </a>
        ))}
      </section>

      <section id="rdv" className="sur-prune">
        <h2>
          On en <em>parle&nbsp;?</em>
        </h2>
        <div>
          <p>
            30 minutes pour faire le point sur votre projet.
            <br />
            C’est gratuit et sans engagement.
          </p>
          <a className="pill small" href={CALENDLY_URL}>
            Réserver un appel découverte
          </a>
        </div>
      </section>
    </>
  );
}
