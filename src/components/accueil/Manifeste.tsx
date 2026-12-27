import { Link } from "@tanstack/react-router";

export function Manifeste() {
  return (
    <>
      <section id="manifeste" className="sur-prune">
        <h2>
          Pas votre agence de communication <em>classique.</em>
        </h2>
        <div className="editorial">
          <p className="quote">
            Si la communication est capable de nous donner envie de choses dont on n’a absolument
            pas besoin,{" "}
            <em>qu’est-ce qu’elle pourrait faire pour des choses dont le monde a besoin&nbsp;?</em>
          </p>
          <div>
            <h3>Qui a dit qu’une com’ engagée devait être en vert sapin&nbsp;?</h3>
            <p>
              Ce qui m’intéresse, c’est le moment où quelqu’un tombe sur votre projet et se dit
              «&nbsp;Tiens, j’aimerais bien faire partie de ça.&nbsp;»
            </p>
            <h3>Et qui s’en occupe&nbsp;?</h3>
            <p>
              C’est moi, de notre premier appel jusqu’au bilan. Quand la mission le demande, je fais
              appel à des indépendant·es de confiance.
            </p>
            <Link to="/demarche-ethique">Découvrir ma démarche éthique</Link>
          </div>
        </div>
      </section>

      <section className="fit">
        <h2>
          La bonne collaboration, c’est aussi savoir <em>où on met les pieds.</em>
        </h2>
        <div className="fitgrid">
          <div>
            <h3>C’est pour vous si…</h3>
            <p>
              Vous voulez qu’on comprenne ce qui rend votre projet différent. Vous avez envie de
              poser les bases et de passer à l’action, avec moi ou en me passant la main.
            </p>
          </div>
          <div>
            <h3>Ce n’est pas pour vous si…</h3>
            <p>
              Vous voulez le même compte que la concurrence, devenir viral·e d’ici mardi ou valider
              les contenus une fois par trimestre, entre deux avions.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
