import { LienAccueil } from "@/components/da-2026/LienAccueil";
import { Eventail } from "@/components/accueil/Eventail";

export function Ouverture() {
  return (
    <>
      <section className="hero">
        <p className="who">
          Agence de communication indépendante et engagée
          <br />
          Art de vivre &amp; culture
        </p>
        <h1>
          Gagner en visibilité
          <br />
          <em>sans vendre votre âme.</em>
        </h1>
        <p>
          Vous portez un projet plus doux pour le monde&nbsp;? Votre com’ mérite mieux que «&nbsp;je
          posterai lundi&nbsp;» (on est jeudi).
          <br />
          On s’y met ensemble, ou je m’en occupe pour vous&nbsp;?
        </p>
        <LienAccueil ancre="offres" className="small solid pill">
          Trouver mon accompagnement
        </LienAccueil>
        <Eventail />
      </section>

      <section id="constat" aria-labelledby="fatigue">
        <h2 id="fatigue">
          Fatigué·e du marketing agressif
          <br /> et des injonctions&nbsp;? <em>Moi aussi.</em>
        </h2>
        <dl>
          <div>
            <dt>Dans la vraie vie</dt>
            <dd>Vous postez quand vous pouvez, entre deux urgences.</dd>
          </div>
          <div>
            <dt>Dans l’équipe</dt>
            <dd>Personne n’a vraiment le temps de s’occuper de la com’.</dd>
          </div>
          <div>
            <dt>Et le plan de com’&nbsp;?</dt>
            <dd>Il a fini dans un Google Doc que personne n’a rouvert.</dd>
          </div>
        </dl>
      </section>
    </>
  );
}
