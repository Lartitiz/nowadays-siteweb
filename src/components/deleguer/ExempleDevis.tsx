import { useEffect, useRef, type CSSProperties } from "react";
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
      "La mise en place de votre outil d’emailing",
      "Trois newsletters de campagne",
      "Un bandeau à glisser dans vos emails",
      "Un flyer avec un QR code",
      "Un visuel à projeter pendant vos événements",
    ],
    prix: 550,
  },
  {
    titre: "Les réseaux sociaux",
    gain: "Vous n’avez rien à publier vous-même.",
    taches: [
      "Vos comptes, prêts pour la campagne",
      "Le calendrier des publications",
      "Plusieurs vidéos, du tournage au montage",
      "Leur publication sur vos comptes",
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
  "Demander leur accord aux personnes filmées",
];

// Le calendrier compte seize semaines, d'octobre à janvier. « de » et « a » sont des semaines comprises.
const SEMAINES = 16;
const MOIS = ["Octobre", "Novembre", "Décembre", "Janvier"];
// Au téléphone, la campagne se lit en quatre temps.
const PHASES = [
  {
    nom: "Préparer",
    quand: "Début octobre",
    fais: "Le plan, la page de don, l’outil d’emailing et les messages pour vos relais.",
    sort: "Le bandeau dans vos emails.",
    de: 1,
    a: 2,
  },
  {
    nom: "Lancer",
    quand: "De mi-octobre à fin novembre",
    fais: "J’écris les newsletters, je tourne et je monte les vidéos, je contacte vos relais.",
    sort: "La page de don, la newsletter de lancement et les premières vidéos.",
    de: 3,
    a: 8,
  },
  {
    nom: "Relancer",
    quand: "Décembre",
    fais: "Je relance vos bénévoles et vos partenaires, et je termine les derniers contenus.",
    sort: "Deux newsletters, les dernières vidéos et le rappel de la réduction d’impôt.",
    de: 9,
    a: 12,
  },
  {
    nom: "Faire le bilan",
    quand: "Janvier",
    fais: "Je regarde ce qui a marché et ce qu’on garde pour l’année suivante.",
    sort: "Le bilan, offert.",
    de: 13,
    a: 16,
  },
];
type Barre = { texte: string; de: number; a: number; echange?: boolean };
// barres : ce que je fais. sorties : la semaine où quelque chose est publié ou envoyé.
const LIGNES: { nom: string; barres: Barre[]; sorties?: { texte: string; de: number }[] }[] = [
  { nom: "Le plan", barres: [{ texte: "Je prépare", de: 1, a: 2 }] },
  {
    nom: "La page de don",
    barres: [{ texte: "J’écris", de: 1, a: 2 }],
    sorties: [{ texte: "En ligne", de: 3 }],
  },
  {
    nom: "Les relais",
    barres: [
      { texte: "J’écris", de: 1, a: 2 },
      { texte: "J’échange avec les bénévoles et les partenaires", de: 3, a: 12, echange: true },
    ],
    sorties: [
      { texte: "Kit envoyé", de: 3 },
      { texte: "Relance", de: 9 },
    ],
  },
  {
    nom: "Les emails",
    barres: [
      { texte: "J’installe l’outil", de: 1, a: 2 },
      { texte: "J’écris les trois newsletters", de: 3, a: 11 },
    ],
    sorties: [
      { texte: "Bandeau", de: 1 },
      { texte: "Lancement", de: 4 },
      { texte: "Relance", de: 9 },
      { texte: "Rappel", de: 12 },
    ],
  },
  {
    nom: "Les réseaux",
    barres: [
      { texte: "Je prépare vos comptes", de: 1, a: 2 },
      { texte: "Je tourne et je monte les vidéos", de: 3, a: 10 },
    ],
    sorties: [5, 7, 9, 11].map((de) => ({ texte: "Vidéo", de })),
  },
  {
    nom: "Le suivi",
    barres: [
      { texte: "Un point par semaine avec votre équipe", de: 2, a: 12, echange: true },
      { texte: "Je fais le bilan", de: 13, a: 16 },
    ],
  },
];
const place = (de: number, a: number): CSSProperties => ({ gridColumn: `${de} / ${a + 1}` });

const pourMoi = BLOCS.reduce((somme, { taches }) => somme + taches.length, 0);
const enTout = pourMoi + POUR_VOUS.length;
const total = BLOCS.reduce((somme, { prix }) => somme + prix, 0);

/** Un montant à la française, avec des espaces qui ne passent pas à la ligne. */
const euros = (montant: number) =>
  `${String(Math.round(montant)).replace(/\B(?=(\d{3})+$)/g, "\u00a0")}\u00a0€`;
const ttc = (ht: number) => euros(ht * (1 + TVA));

function Etoile() {
  return (
    <svg className="etoile" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.5l3.1 6.9 7.4.8-5.5 5 1.6 7.4L12 17.8l-6.6 3.8L7 14.2l-5.5-5 7.4-.8z" />
    </svg>
  );
}

/** Le bouton de la section « Un devis que vous pouvez faire circuler », et le devis qu'il ouvre. */
export function ExempleDevis() {
  const dialogue = useRef<HTMLDialogElement>(null);

  // Les articles du blog renvoient vers /cooperative-asso#exemple-de-devis : le devis s'ouvre seul.
  useEffect(() => {
    const ouvrir = () => {
      const d = dialogue.current;
      if (window.location.hash === "#exemple-de-devis" && d && !d.open) d.showModal();
    };
    ouvrir();
    window.addEventListener("hashchange", ouvrir);
    return () => window.removeEventListener("hashchange", ouvrir);
  }, []);

  return (
    <>
      <button
        type="button"
        id="exemple-de-devis"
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
            {/* Sur grand écran, le planning. Au téléphone, les quatre temps l'un sous l'autre. */}
            <div className="planning" aria-hidden="true">
              <div>
                <span />
                <span className="semaines">
                  {MOIS.map((mois, i) => (
                    <b key={mois} style={place(i * 4 + 1, i * 4 + 4)}>
                      {mois}
                    </b>
                  ))}
                </span>
              </div>
              {LIGNES.map(({ nom, barres, sorties = [] }) => (
                <div key={nom}>
                  <span>{nom}</span>
                  <span className="semaines">
                    {barres.map(({ texte, de, a, echange }) => (
                      <i
                        key={texte}
                        className={echange ? "echange" : undefined}
                        style={place(de, a)}
                      >
                        {texte}
                      </i>
                    ))}
                    {sorties.map(({ texte, de }) => (
                      <span key={de} className="sortie" style={place(de, de + 2)}>
                        <Etoile />
                        {texte}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
              <p className="legende">
                <span>
                  <i /> Je prépare, je produis
                </span>
                <span>
                  <i className="echange" /> J’échange avec vous et vos relais
                </span>
                <span>
                  <Etoile /> Je publie ou j’envoie
                </span>
              </p>
            </div>
            <ol className="phases">
              {PHASES.map(({ nom, quand, fais, sort, de, a }, i) => (
                <li key={nom} data-phase={i}>
                  <h4>{nom}</h4>
                  <p>{quand}</p>
                  <span className="semaines" aria-hidden="true">
                    <i style={place(1, SEMAINES)} />
                    <i style={place(de, a)} />
                  </span>
                  <p>{fais}</p>
                  <p className="sortie">
                    <Etoile />
                    <span>{sort}</span>
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <dl className="cadre">
            <div>
              <dt>En plus, si vous le souhaitez</dt>
              <dd>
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
