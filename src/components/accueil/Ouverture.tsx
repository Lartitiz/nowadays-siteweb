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
          Pour moi, la communication, ce&nbsp;n’est qu’une histoire d’empathie.
        </p>
        <dl>
          <div>
            <dt>Je ne manipule pas</dt>
            <dd>
              Manipuler, c’est faire arriver quelqu’un à une fin dont il n’a pas conscience. Donc
              pas de fausse urgence, ni de «&nbsp;dernières places&nbsp;» quand il en reste vingt.
            </dd>
          </div>
          <div>
            <dt>Je demande avant</dt>
            <dd>
              Quand on écrit à quelqu’un pour lui proposer votre projet, on lui demande d’abord si
              ça l’intéresse. Et on s’arrête à trois relances.
            </dd>
          </div>
          <div>
            <dt>Je crois à la beauté</dt>
            <dd>
              C’est elle qui donne envie de changer. Je refuse de choisir entre l’esthétique et
              l’éthique.
            </dd>
          </div>
        </dl>
      </section>
    </>
  );
}
