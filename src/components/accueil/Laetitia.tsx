import { Link } from "@tanstack/react-router";

export function Laetitia() {
  return (
    <section id="laetitia" className="bio">
      <img
        src="/da-2026/accueil/zaccueil.jpeg"
        width={512}
        height={768}
        loading="lazy"
        alt="Laetitia Mattioli à son bureau, entourée de livres et de fleurs"
      />
      <div>
        <h2>
          Enchantée,
          <br />
          moi c’est <em>Laetitia.</em>
        </h2>
        <p>
          J’ai créé Nowadays après avoir vu trop de marques éthiques et engagées s’épuiser à vouloir
          «&nbsp;faire comme les autres&nbsp;». Courir après les algorithmes, sacrifier leurs
          valeurs pour vendre, ou se taire par peur de passer pour trop commerciales.
        </p>
        <p>
          Aujourd’hui, j’accompagne les projets engagés qui veulent plus qu’un simple plan
          marketing. Fédérer une communauté, inspirer des changements concrets et bâtir un impact
          durable.
        </p>
        <p>
          Et c’est moi qui m’occupe de votre projet, de notre premier appel jusqu’au bilan. Quand la
          mission le demande, je fais appel à des indépendant·es de confiance.
        </p>
        <Link className="small" to="/a-propos">
          En savoir plus sur mon parcours
        </Link>
        <div className="facts">
          <span>
            <em>10 ans et plus</em> de marketing digital
          </span>
          <span>
            <em>150 projets et plus</em> accompagnés
          </span>
        </div>
      </div>
    </section>
  );
}
