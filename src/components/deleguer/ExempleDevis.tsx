import { useRef } from "react";
import { Reserver } from "@/components/deleguer/Sections";

const TVA = 0.2;

// Une vraie proposition, rendue méconnaissable, aux prix validés par Laetitia.
const BLOCS = [
  {
    titre: "Le plan de la campagne",
    gain: "Vous savez quoi dire, à qui et quand.",
    taches: [
      "Votre objectif, traduit en nombre de personnes à toucher",
      "Le nom de la campagne et ce qu’on dit à chaque public",
      "Le calendrier, d’octobre à janvier",
    ],
    prix: 450,
  },
  {
    titre: "La page de don",
    gain: "Les gens comprennent à quoi sert leur don.",
    taches: [
      "Le texte de la collecte et les montants proposés",
      "La page de la campagne, écrite et mise en ligne sur votre site",
    ],
    prix: 450,
  },
  {
    titre: "Les relais",
    gain: "Parler de la campagne autour de soi prend deux minutes.",
    taches: [
      "Le choix des bénévoles à solliciter, et de ce qu’on leur demande",
      "Leurs messages, prêts à transférer",
      "Le choix des associations et des partenaires à contacter",
      "Leur kit, avec un texte, un visuel et un bandeau",
      "Les échanges avec les bénévoles, relances comprises",
      "Les échanges avec les partenaires, relances comprises",
    ],
    prix: 1200,
  },
  {
    titre: "Les emails et les supports",
    gain: "Tout est prêt, et tout dit la même chose.",
    taches: [
      "Trois newsletters de campagne",
      "Un bandeau à glisser dans vos emails",
      "Un flyer avec un QR code",
      "Un visuel à projeter pendant vos événements",
    ],
    prix: 550,
  },
  {
    titre: "Les réseaux sociaux",
    gain: "Vous ne cherchez plus quoi publier.",
    taches: [
      "Vos comptes, prêts pour la campagne",
      "Le calendrier des publications",
      "Dix publications, écrites et mises en page",
    ],
    prix: 1350,
  },
  {
    titre: "Le suivi",
    gain: "Vous savez toujours où on en est.",
    taches: [
      "Un point par semaine avec votre équipe, pendant onze semaines",
      "Le bilan en janvier, offert",
    ],
    prix: 800,
  },
];

const POUR_VOUS = [
  "Choisir une personne qui valide les textes sous 48 heures",
  "Me donner vos chiffres",
  "Transférer mes messages dans vos groupes",
  "Suivre les dons reçus",
  "Être là pendant vos événements",
];

const DATES = [
  {
    quand: "Dès votre accord",
    quoi: "Le bandeau, pour que vos emails parlent déjà de la campagne.",
  },
  { quand: "Début octobre", quoi: "Le plan, la page de don et les messages pour vos relais." },
  { quand: "Mi-octobre à fin novembre", quoi: "Le lancement." },
  {
    quand: "Décembre",
    quoi: "Les relances, et le rappel de la réduction d’impôt la dernière semaine.",
  },
  { quand: "Janvier", quoi: "Le bilan, et ce qu’on garde pour l’année suivante." },
];

const pourMoi = BLOCS.reduce((somme, { taches }) => somme + taches.length, 0);
const enTout = pourMoi + POUR_VOUS.length;
const total = BLOCS.reduce((somme, { prix }) => somme + prix, 0);

/** Un montant à la française, avec des espaces qui ne passent pas à la ligne. */
const euros = (montant: number) =>
  `${String(Math.round(montant)).replace(/\B(?=(\d{3})+$)/g, "\u00a0")}\u00a0€`;
const ttc = (ht: number) => euros(ht * (1 + TVA));

/** Le bouton de la section « Un devis que vous pouvez faire circuler », et le devis qu'il ouvre. */
export function ExempleDevis() {
  const dialogue = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="pill solid"
        aria-haspopup="dialog"
        onClick={() => dialogue.current?.showModal()}
      >
        Voir un exemple de devis
      </button>

      <dialog
        ref={dialogue}
        className="exemple-devis"
        aria-labelledby="exemple-devis"
        onClick={(e) => {
          // Seul un clic sur le voile a le dialogue lui-même pour cible.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div>
          <div className="barre">
            <p>Un exemple de devis</p>
            <button type="button" onClick={() => dialogue.current?.close()}>
              Fermer
            </button>
          </div>

          <div className="titre">
            <h2 id="exemple-devis">
              Une campagne de dons <em>de fin d’année.</em>
            </h2>
            <p>
              Pour une association, d’octobre à janvier. Cet exemple vient d’une vraie proposition.
              J’ai retiré ce qui permettrait de reconnaître l’association et mis les prix à jour.
            </p>
          </div>

          <div className="partage">
            <p>
              {enTout} choses à faire. <em>J’en prends {pourMoi}.</em>
            </p>
            <div aria-hidden="true">
              {Array.from({ length: enTout }, (_, i) => (
                <i key={i} className={i < pourMoi ? undefined : "client"} />
              ))}
            </div>
            <p className="legende" aria-hidden="true">
              <span>
                <i /> Moi
              </span>
              <span>
                <i className="client" /> Vous
              </span>
            </p>
          </div>

          <dl className="cadre">
            <div>
              <dt>L’objectif</dt>
              <dd>
                Réunir les dons avant le 31 décembre. Je pars du montant dont vous avez besoin et je
                calcule combien de personnes il faut toucher pour y arriver.
              </dd>
            </div>
            <div>
              <dt>Les priorités</dt>
              <dd>
                D’abord les gens qui vous connaissent déjà et les associations amies&nbsp;: on ouvre
                plus facilement le message d’une personne qu’on connaît. La presse nationale
                attendra l’année prochaine, elle demande plusieurs mois de préparation.
              </dd>
            </div>
          </dl>

          <section>
            <h3>Ce que je prends en charge</h3>
            <ul className="blocs">
              {BLOCS.map(({ titre, gain, taches, prix }) => (
                <li key={titre}>
                  <div>
                    <h4>{titre}</h4>
                    <p>{gain}</p>
                  </div>
                  <ul>
                    {taches.map((tache) => (
                      <li key={tache}>{tache}</li>
                    ))}
                  </ul>
                  <p className="prix">
                    {euros(prix)} HT <small>{ttc(prix)} TTC</small>
                  </p>
                </li>
              ))}
            </ul>
            <p className="total">
              <span>Toute la mission</span>
              <strong>{euros(total)} HT</strong>
              <small>
                {ttc(total)} TTC. 30&nbsp;% à la signature, le reste aux dates inscrites dans le
                devis.
              </small>
            </p>
          </section>

          <section className="reste">
            <h3>Ce qu’il vous reste</h3>
            <ul>
              {POUR_VOUS.map((tache) => (
                <li key={tache}>{tache}</li>
              ))}
            </ul>
          </section>

          <section>
            <h3>Le calendrier</h3>
            <ol className="dates">
              {DATES.map(({ quand, quoi }) => (
                <li key={quand}>
                  <b>{quand}</b>
                  {quoi}
                </li>
              ))}
            </ol>
          </section>

          <dl className="cadre">
            <div>
              <dt>En plus, si vous le souhaitez</dt>
              <dd>
                Une vidéo pour les réseaux&nbsp;: {euros(580)}&nbsp;HT ({ttc(580)}&nbsp;TTC).
                <br />
                La presse locale et spécialisée, du communiqué aux relances&nbsp;: {euros(510)}
                &nbsp;HT ({ttc(510)}&nbsp;TTC).
              </dd>
            </div>
            <div>
              <dt>Ce qui n’est pas compris</dt>
              <dd>L’impression du flyer et la publicité payante.</dd>
            </div>
          </dl>

          <div className="suite">
            <p>
              Votre devis dépendra de votre projet. Vous me dites ce que vous gardez et ce que vous
              retirez, et je le reprends avec vous.
            </p>
            <Reserver note />
          </div>
        </div>
      </dialog>
    </>
  );
}
