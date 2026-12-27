import { useState } from "react";
import { Reserver } from "@/components/deleguer/Sections";

// moi : ce que je fais ; vous : ce dont j'ai besoin à ce moment-là.
const SITUATIONS = [
  {
    cle: "expo",
    nom: "Une expo à remplir",
    temps: [
      {
        quand: "Deux mois avant",
        moi: "Je cherche qui aurait envie de venir, et ce qu’on va leur raconter.",
        vous: "Un appel, vos dates et vos photos.",
      },
      {
        quand: "Un mois avant",
        moi: "J’écris aux journalistes et aux créateur·ices de contenu, et je prépare les publications.",
        vous: "Vous relisez les messages et vous me dites oui.",
      },
      {
        quand: "Pendant l’expo",
        moi: "Je publie, j’envoie les emails et je relance la presse.",
        vous: "Vous accueillez vos visiteurs et vos visiteuses.",
      },
      {
        quand: "Après",
        moi: "Je regarde ce qui a fait venir les gens, et je vous écris le bilan.",
        vous: "Un appel pour en parler.",
      },
    ],
  },
  {
    cle: "dons",
    nom: "Des dons à réunir",
    temps: [
      {
        quand: "Deux mois avant",
        moi: "Je pars de la somme à réunir et je calcule combien de personnes il faut toucher.",
        vous: "Les chiffres de l’an dernier, si vous en avez.",
      },
      {
        quand: "Un mois avant",
        moi: "J’écris la page de don, les emails et un message que vos bénévoles peuvent transférer.",
        vous: "Vous relisez les messages et vous me dites oui.",
      },
      {
        quand: "Pendant la campagne",
        moi: "J’envoie, je publie, et je change ce qui ne marche pas.",
        vous: "Des nouvelles du terrain, avec deux ou trois photos.",
      },
      {
        quand: "Après",
        moi: "J’écris les remerciements et je vous envoie le bilan.",
        vous: "Un appel pour décider de la suite.",
      },
    ],
  },
  {
    cle: "lancement",
    nom: "Un projet à lancer",
    temps: [
      {
        quand: "Trois mois avant",
        moi: "Je relis tout avec les yeux d’une personne qui ne vous connaît pas.",
        vous: "Vous me racontez le projet, même en désordre.",
      },
      {
        quand: "Deux mois avant",
        moi: "Je réécris la page du site pour qu’on la comprenne, et pour qu’on la trouve sur Google.",
        vous: "Vous vérifiez que tout est juste.",
      },
      {
        quand: "Le mois du lancement",
        moi: "Je publie et j’écris à la presse, à vos partenaires et aux personnes qui vous suivent déjà.",
        vous: "Vous répondez aux interviews.",
      },
      {
        quand: "Après",
        moi: "Je fais le bilan et je range les modèles pour qu’on puisse s’en resservir.",
        vous: "Votre équipe reprend la main, si elle en a envie.",
      },
    ],
  },
];

/** Le déroulé d'une mission, pour la situation qui ressemble le plus à la vôtre. */
export function Deroule() {
  const [choisie, setChoisie] = useState(0);
  const { cle, temps } = SITUATIONS[choisie];

  return (
    <section className="wrap deroule" aria-labelledby="deroule">
      <div className="tete">
        <h2 id="deroule">
          Ce que je fais, <em>et ce que je vous demande.</em>
        </h2>
        <p>
          Choisissez ce qui ressemble le plus à votre projet. C’est un exemple&nbsp;: vos dates à
          vous, on les fixe ensemble et elles sont écrites dans le devis.
        </p>
      </div>
      <div className="situations" role="group" aria-label="Votre projet">
        {SITUATIONS.map(({ nom }, i) => (
          <button
            key={nom}
            type="button"
            aria-pressed={choisie === i}
            onClick={() => setChoisie(i)}
          >
            {nom}
          </button>
        ))}
      </div>
      <ol className={`temps ${cle}`} aria-live="polite">
        {temps.map(({ quand, moi, vous }, i) => (
          <li key={i} className="fibre">
            <div>
              <h3>{quand}</h3>
              <p>{moi}</p>
            </div>
            <p className="besoin">
              <small>Et vous&nbsp;?</small>
              {vous}
            </p>
          </li>
        ))}
      </ol>
      <Reserver note />
    </section>
  );
}
