import { Link } from "@tanstack/react-router";

export function Manifeste() {
  return (
    <>
      <section id="manifeste" className="sur-prune">
        <h2>
          Si la communication est capable de nous donner envie de choses dont on n’a absolument pas
          besoin,{" "}
          <em>qu’est-ce qu’elle pourrait faire pour des choses dont le monde a besoin&nbsp;?</em>
        </h2>
        <Link to="/demarche-ethique">Découvrir une démarche qui se veut plus éthique</Link>
      </section>

      <section className="fit">
        <h2>
          Est-ce qu’on est fait·es pour <em>travailler ensemble&nbsp;?</em>
        </h2>
        <div className="fitgrid">
          <div>
            <h3>Oui, si…</h3>
            <p>
              Votre projet touche à l’art de vivre, à la culture ou à une cause qui compte pour
              vous, et vous y croyez à fond. On partage les mêmes valeurs, et vous avez envie de
              changer un peu le monde avec du&nbsp;beau.
            </p>
          </div>
          <div>
            <h3>Non, si…</h3>
            <p>
              Vous voulez vendre à tout prix, quitte à mettre la pression aux gens. Ou devenir
              viral·e d’ici&nbsp;mardi.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
