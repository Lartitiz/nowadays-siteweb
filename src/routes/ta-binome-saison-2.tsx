import { createFileRoute, Link } from "@tanstack/react-router";
import { Bande, Billets, Duo, Fin, Foire, Tete, typo } from "@/components/da-2026/Briques";
import { Da26Layout } from "@/components/da-2026/Da26Layout";

/*
 * Page cachée « Ta Binôme, saison 2 », pour les clientes qui finissent la
 * saison 1. Aucun lien vers elle sur le site, noindex, absente du sitemap
 * (src/lib/sitemap.ts liste ses pages à la main). Le texte reprend mot pour
 * mot celui validé dans docs/maquettes/ta-binome-saison-2-maquette.html ; la
 * mise en page, elle, suit la direction artistique 2026.
 */

const TITRE = "Ta Binôme, saison 2 · Nowadays Agency";
const DESCRIPTION = "Ta com' est lancée. En saison 2, on continue à deux.";
const WHATSAPP = "https://wa.me/33614133921?text=Je%20veux%20ma%20saison%202";
const LIBELLE_CTA = "Je veux ma saison 2";
const NOTE_CTA = "Tu me le dis, et je t'envoie une proposition de plan.";

export const Route = createFileRoute("/ta-binome-saison-2")({
  head: () => ({
    meta: [
      { title: TITRE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: Page,
});

const Cta = () => (
  <a className="pill solid small" href={WHATSAPP} target="_blank" rel="noopener">
    {LIBELLE_CTA}
  </a>
);

/** Seule, une pente douce ; à deux, un bond à chaque séance. */
function Courbe() {
  return (
    <svg
      className="courbe"
      viewBox="0 0 360 210"
      role="img"
      aria-label="Seule, une pente douce. À deux, un bond à chaque séance."
    >
      <path className="seule" d="M4 200 L300 172" />
      <path
        className="deux"
        d="M4 200 L72 192 L80 156 L148 148 L156 108 L224 100 L232 56 L300 46"
      />
      <text x="308" y="177">
        seule
      </text>
      <text x="308" y="51">
        à deux
      </text>
    </svg>
  );
}

const ETAPES = [
  { nom: "Saison 1", duree: "6 mois", fin: "tu t'arrêtes là", fond: "beurre" },
  { nom: "Saison 2, cycle 1", duree: "3 mois", fin: "tu t'arrêtes là", fond: "lilas" },
  { nom: "Saison 2, cycle 2", duree: "3 mois", fin: "un an", fond: "prune" },
];

const ENTRE_DEUX = [
  ["Relecture & retours", "Ta page de vente ou ton article, relus avant publication."],
  ["Déblocage express", "Le petit réglage qui coince dans ta newsletter ou ton outil."],
  ["Aide à la décision", "Valider un choix avant de partir dans la mauvaise direction."],
];

const CAFE = [
  [
    "Tous les 3 mois, en groupe",
    "1 h en visio toutes ensemble, un thé ou un café à la main, pour lever la tête du guidon et faire le point.",
  ],
  [
    "Le partage sans filtre",
    "Ce qui a cartonné, les flops, les astuces d'or, les outils testés… On se dit tout sans langue de bois.",
  ],
  [
    "Le réseau qui perdure",
    "Accessible que tu continues en saison 2 ou que tu aies déjà pris ton envol.",
  ],
];

const FAQS = [
  {
    q: "Je peux t'envoyer une petite question de temps en temps sans prendre la saison 2 ?",
    r: "Oui. Après la saison 1, tu peux toujours m'écrire de temps en temps sur WhatsApp, tant que ça reste léger. En saison 2, tu m'écris quand tu en as besoin, et on avance vraiment ensemble.",
  },
  {
    q: "Ton travail entre deux séances, ça représente combien de temps ?",
    r: "Trois heures de mon côté sur chaque cycle, en plus des séances, soit une heure par mois en moyenne. Tu me proposes le sujet à la fin d'une séance, et je te dis ce qui tient dans ce temps-là.",
  },
  {
    q: "Qu'est-ce qui n'est pas compris ?",
    r: "La production lourde : un site, des visuels, une vidéo, une série d'e-mails entière. Si tu en as besoin, je te fais un devis à part.",
  },
  {
    q: "Je paie comment ?",
    r: "Chaque mois, 225 € HT (270 € TTC). Un cycle, c'est trois mensualités.",
  },
  {
    q: "Je dois commencer juste après la saison 1 ?",
    r: "Quand tu veux : juste après la saison 1, ou plus tard, quand tu sens que tu en as besoin.",
  },
  {
    q: "Et si je rate une séance ?",
    r: "Elle n'est pas perdue : tu la places quand tu veux avant la fin du cycle. Elle ne se reporte pas sur le cycle suivant.",
  },
  {
    q: "Comment j'arrête ?",
    r: "À la fin de chaque cycle, je te demande si tu continues. Si tu ne renouvelles pas, ça s'arrête là. Un cycle commencé reste dû.",
  },
];

function Page() {
  return (
    <Da26Layout>
      <Tete
        fond="beurre"
        titre={
          <>
            Ta Binôme, <em>saison&nbsp;2</em>
          </>
        }
        chapo="Ta com' est lancée. En saison 2, on continue à deux : on pousse plus loin ce qui marche déjà, et on ouvre ce qui attendait son tour."
      >
        <Cta />
        <p className="note">{typo(NOTE_CTA)}</p>
      </Tete>

      <Duo
        titre={
          <>
            Là où <em>tu en es</em>
          </>
        }
      >
        <p>
          En saison 1, on n’a pas seulement posé tes bases&nbsp;: on est vraiment passées à l’action
          ensemble.
        </p>
        <p>
          Aujourd’hui, ta com’ tient debout, elle a ses outils, son plan, et tu sais décider seule
          de ce qui compte.
        </p>
        <p>Tu peux prendre ton envol. Et si tu en as besoin, je reste là.</p>
      </Duo>

      <Bande fond="lilas">
        <p className="grande-phrase">
          Parce que ce que je vois avec mes binômes, c’est qu’au moment où tout commence enfin à
          tourner, personne n’a très envie de se retrouver seule.
        </p>
      </Bande>

      <Bande>
        <Duo
          titre={
            <>
              Ce qu’on fait dans la <em>saison&nbsp;2</em>
            </>
          }
        >
          <p>
            On continue sur la lancée de la saison 1, et on va plus loin sur la visibilité qu’on a
            commencé à construire.
          </p>
          <p>
            On reprend ce qui a démarré, et on ouvre ce qu’on avait laissé de côté faute de temps,
            comme lancer ton podcast, contacter la presse ou préparer ta prochaine campagne.
          </p>
        </Duo>
        <div className="bonds" data-fond="brume">
          <div>
            <h3>
              Je reste <em>ta binôme.</em>
            </h3>
            <p>
              Tu n’avances pas seule, et tu avances plus vite, parce qu’à chaque séance on fait un
              vrai bond, et que c’est plus facile de tenir le rythme quand quelqu’un t’attend au
              tournant (gentiment, hein).
            </p>
          </div>
          <Courbe />
        </div>
      </Bande>

      <Bande>
        <div className="centre">
          <h2>
            Combien <em>de temps</em>
          </h2>
          <p>
            Ça marche par cycles de trois mois&nbsp;: à chaque étape, tu décides si on continue ou
            si tu t’arrêtes là.
          </p>
        </div>
        <ol className="aplats cycles">
          {ETAPES.map((e) => (
            <li key={e.nom} data-fond={e.fond}>
              <h3>{typo(e.nom)}</h3>
              <p>
                <span>{e.duree}</span>
                <small>{typo(e.fin)}</small>
              </p>
            </li>
          ))}
        </ol>
      </Bande>

      <Bande>
        <div className="centre">
          <h2>
            Sur chaque cycle de trois mois, <em>concrètement</em>
          </h2>
          <p>Trois séances d’une heure en visio</p>
        </div>
        <ul className="trimestre" aria-hidden="true">
          <li>
            <span>Mois 1</span>
            <b>1 h</b>
            <b>1 h</b>
          </li>
          <li>
            <span>Mois 2</span>
            <i>la tête ailleurs</i>
          </li>
          <li>
            <span>Mois 3</span>
            <b>1 h</b>
          </li>
        </ul>
        <p className="apres centre">
          Tu les places quand tu veux dans les trois mois&nbsp;: deux le même mois si tu lances
          quelque chose, aucune le mois où tu as la tête ailleurs. À chaque séance, on regarde ce
          qui a marché, ce qui coince, et on décide de la suite.
        </p>
      </Bande>

      <Bande fond="beurre">
        <div className="centre">
          <h2>
            Et entre deux séances&nbsp;? <em>Tu n’es jamais lâchée dans la nature.</em>
          </h2>
        </div>
        <div className="entre-deux">
          <div>
            <h3>Je travaille sur ton projet</h3>
            <dl>
              {ENTRE_DEUX.map(([t, d]) => (
                <div key={t}>
                  <dt>{typo(t)}</dt>
                  <dd>{typo(d)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3>WhatsApp quand tu en as besoin</h3>
            <div className="messages" role="group" aria-label="Exemple d’échange WhatsApp">
              <p>Laetitia, j’hésite entre ces deux accroches pour mon lancement de jeudi…</p>
              <p data-fond="prune">
                La deuxième, sans hésiter&nbsp;! Elle va droit au but. Je t’ai peaufiné deux
                phrases.
              </p>
            </div>
            <p>Du lundi au jeudi · réponse sous 48&nbsp;h</p>
          </div>
        </div>
        <div className="relance">
          <Cta />
        </div>
      </Bande>

      <Bande className="cafe">
        <img
          src="/images/saison2/laetitia-visio.jpg"
          alt="Laetitia anime une visio de groupe devant sa grande fenêtre"
          width="720"
          height="960"
          loading="lazy"
        />
        <div>
          <h2>
            Et aussi&nbsp;: le <em>Café de Com’</em> (en projet)
          </h2>
          <p>
            Un rendez-vous collectif entre créatrices, mes binômes d’hier et d’aujourd’hui&nbsp;: on
            se rencontre, on échange, et on n’entreprend plus jamais seule.
          </p>
          <dl>
            {CAFE.map(([t, d]) => (
              <div key={t}>
                <dt>{typo(t)}</dt>
                <dd>{typo(d)}</dd>
              </div>
            ))}
          </dl>
          <p>
            «&nbsp;Je l’avais déjà testé avec mes anciennes clientes&nbsp;: c’était magique de voir
            des collaborations et de vraies amitiés naître entre créatrices.&nbsp;» Laetitia
          </p>
        </div>
      </Bande>

      <Bande fond="prune" className="dispensable">
        <div className="centre">
          <h2>
            Mon but, c’est que tu n’aies <em>plus besoin de moi.</em>
          </h2>
          <p>Au bout d’un an ensemble, ta communication roule et tu as toutes les clés en main.</p>
          <p>
            Oui, je te vends une offre en t’expliquant que mon objectif est de devenir dispensable.
            Côté business classique, on a vu plus malin… mais c’est exactement ça, une communication
            saine.
          </p>
          <a className="pill small" href={WHATSAPP} target="_blank" rel="noopener">
            {LIBELLE_CTA}
          </a>
        </div>
      </Bande>

      <Bande>
        <div className="centre">
          <h2>
            Avant de commencer&nbsp;: <em>ta feuille de route sur mesure</em>
          </h2>
        </div>
        <Billets
          etapes={[
            {
              titre: "On fait le point",
              texte:
                "Où en est ton activité aujourd'hui, et quelles sont tes priorités pour les mois à venir.",
            },
            {
              titre: "Je prépare ton plan",
              texte:
                "Je t'envoie une proposition personnalisée pour tes six prochains mois, calibrée pour toi.",
            },
            {
              titre: "Tu valides",
              texte: "Si le cap te plaît, on lance le premier cycle de trois mois.",
            },
          ]}
        />
      </Bande>

      <Bande>
        <div className="tarif" data-fond="beurre">
          <h2>Le prix</h2>
          <p className="montant">225&nbsp;€ HT par mois</p>
          <p>
            270&nbsp;€ TTC par mois, par cycles de trois mois (675&nbsp;€ HT le cycle, soit
            810&nbsp;€ TTC)
          </p>
          <Cta />
        </div>
      </Bande>

      <Bande>
        <div className="aplats">
          <div data-fond="lilas">
            <h3>C’est pour toi si…</h3>
            <p>
              tu as envie d’aller plus loin maintenant que ta com’ est lancée, si tu as un chantier
              en tête que tu n’oses pas ouvrir seule, ou si tu sens que tu avances mieux quand on
              avance à deux.
            </p>
          </div>
          <div data-fond="brume">
            <h3>Ce n’est pas le moment si…</h3>
            <p>
              tu as envie de souffler et de voler de tes propres ailes. Et c’est très bien comme
              ça&nbsp;: c’est pour ça qu’on a fait la saison 1. Si ce qu’il te faut, c’est un site,
              une identité ou une campagne faits pour toi, regarde plutôt du côté de{" "}
              <Link to="/cooperative-asso">Ton Agency de Com’</Link>.
            </p>
          </div>
        </div>
      </Bande>

      <Foire
        titre={
          <>
            Tes <em>questions</em>
          </>
        }
        questions={FAQS}
      />

      <Fin
        href={WHATSAPP}
        bouton={LIBELLE_CTA}
        note={null}
        titre={
          <>
            On <em>continue&nbsp;?</em>
          </>
        }
      >
        <p>{typo(NOTE_CTA)}</p>
      </Fin>
    </Da26Layout>
  );
}
