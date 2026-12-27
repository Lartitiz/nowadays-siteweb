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
        <Link to="/demarche-ethique">Découvrir ma démarche éthique</Link>
      </section>

      <section className="fit">
        <h2>
          Avant de travailler ensemble, voilà <em>ce qui compte pour moi.</em>
        </h2>
        <div className="fitgrid">
          <div>
            <h3>Ce que je défends</h3>
            <p>
              Je fais passer l’éthique et l’impact avant le retour sur investissement. Et je vous
              explique ce que je fais au fur et à mesure, pour que vous puissiez continuer sans moi.
            </p>
          </div>
          <div>
            <h3>Ce que je refuse</h3>
            <p>
              Je ne travaillerai jamais avec une entreprise qui veut redorer son image avec des
              actions vertes ou sociales. Je choisis des projets engagés pour de vrai, avant même
              qu’on parle de com’.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
