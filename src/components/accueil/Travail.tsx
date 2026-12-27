import { Link } from "@tanstack/react-router";

export function Travail() {
  return (
    <section id="travail" aria-labelledby="commun">
      <h2 id="commun">
        Concrètement, on fait quoi <em>ensemble&nbsp;?</em>
      </h2>
      <p className="geme">
        Que vous gardiez la main ou que vous me confiiez votre communication, on commence au même
        endroit.
      </p>
      <div className="spread">
        <article>
          <h3>
            Et si on commençait
            <br />
            <em>par le début&nbsp;?</em>
          </h3>
          <p>
            Que proposez-vous, à qui et pourquoi vous choisir&nbsp;? On cherche ce qui rend votre
            projet désirable, les mots pour le raconter et les personnes à qui en parler.
          </p>
          <p>On en fait un plan de com’. Vous savez quoi dire, où et à quel moment.</p>
        </article>
        <article>
          <h3>
            Ensuite, on passe
            <br />
            <em>à l’action.</em>
          </h3>
          <p>
            On refait votre page de vente, on prépare vos publications, on écrit aux journalistes ou
            on cherche les bons partenaires. On choisit ce qui sert votre projet.
          </p>
          <p>En binôme, on le fait à deux. Avec l’agence, je m’en occupe et vous validez.</p>
        </article>
      </div>
      <div className="proof">
        <p>
          L214 a installé un camion en plein Paris. Comment toucher aussi les gens qui ne passaient
          pas par cette rue&nbsp;?
        </p>
        <Link className="pill small" to="/etudes/l214" aria-label="Voir l’étude de cas L214">
          Voir l’étude de cas
        </Link>
      </div>
    </section>
  );
}
