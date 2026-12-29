import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link, useLocation } from "@tanstack/react-router";
import { LienAccueil } from "@/components/da-2026/LienAccueil";
import { BINOME_PRICING } from "@/lib/binome-pricing";

type Vue = "debut" | "doute" | "ensemble" | "deleguer";

// Adresses qui ouvrent directement une carte : /#ensemble, /#deleguer, /#offres.
const VUE_PAR_ANCRE: Record<string, Vue> = {
  offres: "debut",
  ensemble: "ensemble",
  deleguer: "deleguer",
};

// Le questionnaire « Vous cherchez quoi, au juste ? » : une carte à la fois.
export function Orientation() {
  const [vue, setVue] = useState<Vue>("debut");
  const section = useRef<HTMLElement>(null);
  const jeu = useRef<HTMLDivElement>(null);
  const titre = useRef<HTMLHeadingElement>(null);
  const location = useLocation();

  // `location` change à chaque navigation : recliquer sur « Trouver mon
  // accompagnement » remet donc bien la première question.
  useEffect(() => {
    const cible = VUE_PAR_ANCRE[location.hash];
    if (!cible) return;
    let annule = false;
    // À l'arrivée directe sur /#offres, les polices décalent encore la page : on
    // vise une fois qu'elles sont là. Sur un clic, elles le sont déjà.
    void document.fonts.ready.then(() =>
      requestAnimationFrame(() => {
        if (annule) return;
        flushSync(() => setVue(cible));
        section.current?.scrollIntoView({ block: "start", behavior: "instant" });
        titre.current?.focus({ preventScroll: true });
      }),
    );
    return () => {
      annule = true;
    };
  }, [location]);

  function montrer(suivante: Vue) {
    flushSync(() => setVue(suivante));
    titre.current?.focus({ preventScroll: true });
    const cadre = jeu.current?.getBoundingClientRect();
    if (cadre && (cadre.bottom > window.innerHeight || cadre.top < 0)) {
      jeu.current?.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }

  return (
    <section id="offres" ref={section} aria-label="Choisir son accompagnement">
      <div className="stage">
        <div className="stack" ref={jeu} data-face={vue}>
          {vue === "debut" && (
            <div className="sheet fibre">
              <h2 ref={titre} tabIndex={-1}>
                Vous cherchez quoi,
                <br />
                <em>au juste&nbsp;?</em>
              </h2>
              <div className="answers">
                <button type="button" onClick={() => montrer("ensemble")}>
                  J’ai les idées. J’aimerais qu’on s’y mette à deux.
                </button>
                <button type="button" onClick={() => montrer("deleguer")}>
                  On cherche quelqu’un pour piloter notre campagne.
                </button>
                <button type="button" onClick={() => montrer("doute")}>
                  Franchement, je ne sais pas par où commencer.
                </button>
              </div>
            </div>
          )}

          {vue === "doute" && (
            <div className="sheet fibre">
              <h2 ref={titre} tabIndex={-1}>
                Disons qu’on est lundi. <em>Qui s’y met&nbsp;?</em>
              </h2>
              <div className="answers">
                <button type="button" onClick={() => montrer("ensemble")}>
                  Moi, si quelqu’un m’aide à savoir quoi faire et comment.
                </button>
                <button type="button" onClick={() => montrer("deleguer")}>
                  Vous. De mon côté, je peux valider les grandes étapes.
                </button>
                <LienAccueil ancre="rdv">J’ai besoin d’en parler avant de choisir.</LienAccueil>
              </div>
              <button type="button" className="back" onClick={() => montrer("debut")}>
                Revenir à la question
              </button>
            </div>
          )}

          {vue === "ensemble" && (
            <div className="sheet fibre result">
              <span>On s’y met ensemble.</span>
              <h2 ref={titre} tabIndex={-1}>
                Ta Binôme <em>de Com’</em>
              </h2>
              <p>
                Vous gardez la main. Pendant six mois, je deviens votre bras droit. On met tout en
                place ensemble, en fonction de vos objectifs&nbsp;: votre stratégie, votre site, vos
                posts, vos emails, votre prospection. À la fin, c’est prêt.
              </p>
              <p className="preuve">
                <q>travail exceptionnel et sous-coté</q>
                <small>Laurine, formatrice, après six mois en binôme</small>
              </p>
              <p className="cost">
                {BINOME_PRICING.monthlyTtc} par mois pendant six mois
                <br />
                <small>
                  {BINOME_PRICING.monthlyHt} par mois, soit {BINOME_PRICING.totalTtc} pour six mois
                  de travail à deux.
                </small>
              </p>
              <Link className="pill solid small" to="/accompagnement-communication">
                Découvrir la Binôme
              </Link>
              <div className="alt">
                <button type="button" onClick={() => montrer("deleguer")}>
                  Voir l’autre carte
                </button>
                <button type="button" onClick={() => montrer("debut")}>
                  Recommencer
                </button>
              </div>
            </div>
          )}

          {vue === "deleguer" && (
            <div className="sheet fibre result">
              <span>Je m’en occupe pour vous.</span>
              <h2 ref={titre} tabIndex={-1}>
                Ton Agency <em>de Com’</em>
              </h2>
              <p>
                Un festival à remplir, une campagne à lancer&nbsp;? On fixe les objectifs et le
                budget. Je prépare la campagne et je la lance avec votre feu vert.
              </p>
              <p className="preuve">
                <strong>500&nbsp;000 vues et plus de 10&nbsp;000 signatures pour L214.</strong>
                <small>
                  <Link to="/etudes/l214">Voir la campagne</Link>
                </small>
              </p>
              <p className="cost">
                À partir de 3 500 € HT par mission
                <br />
                <small>
                  Soit 4 200 € TTC. Budget global pour une campagne, sur devis. La durée dépend du
                  projet.
                </small>
              </p>
              <Link className="pill solid small" to="/cooperative-asso">
                Découvrir l’agence
              </Link>
              <div className="alt">
                <button type="button" onClick={() => montrer("ensemble")}>
                  Voir l’autre carte
                </button>
                <button type="button" onClick={() => montrer("debut")}>
                  Recommencer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
