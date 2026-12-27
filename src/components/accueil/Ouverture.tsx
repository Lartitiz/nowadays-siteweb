import { LienAccueil } from "@/components/da-2026/LienAccueil";
import { Eventail } from "@/components/accueil/Eventail";

export function Ouverture() {
  return (
    <>
      <section className="hero">
        <h1>
          Gagner en visibilité
          <br />
          <em>sans vendre votre âme.</em>
        </h1>
        <p>
          Nowadays est une agence de communication indépendante et engagée, spécialisée dans l’art
          de vivre et la culture. Votre com’ mérite mieux que «&nbsp;je posterai lundi&nbsp;» (on
          est jeudi).
          <br />
          On s’y met ensemble, ou je m’en occupe pour&nbsp;vous&nbsp;?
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
        <p className="conviction">
          On vous conseille de poster tous les jours… Sauf que dans la vraie vie, ça ressemble
          plutôt à&nbsp;ça.
        </p>
        <ul>
          <li>Vous postez quand vous pouvez, entre deux urgences.</li>
          <li>Personne n’a vraiment le temps de s’occuper de la com’.</li>
          <li>Le plan de com’ a fini dans un Google Doc que personne n’a rouvert.</li>
        </ul>
      </section>
    </>
  );
}
