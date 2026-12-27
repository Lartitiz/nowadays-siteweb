import { createFileRoute, Link } from "@tanstack/react-router";

import { Bande, Duo, Fin, Foire, Relance, Tete, typo } from "@/components/da-2026/Briques";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { BINOME_PRICING } from "@/lib/binome-pricing";
import { absoluteUrl } from "@/lib/site";

// Refonte du 07/08/2026 : la page absorbe le document de travail « Faire
// mieux, pas plus » et la position IA, et perd les sections influence de
// l'ancien manifeste (l'agence n'est plus spécialisée là-dedans). L'URL ne
// change pas : /manifeste et /communication-ethique redirigent déjà ici.
//
// 🔑 Les fourchettes de prix du bloc IA sont sourcées (baromètres publics
// 2025-2026, liens dans le bloc). Ne jamais y ajouter un chiffre sans
// source : c'est la règle que la page elle-même énonce.
//
// 🔑 La feuille de route ne contient QUE du déjà-commencé ou du non-daté :
// une promesse datée non tenue décrédibiliserait toute la page. Le comptage
// des indicateurs s'appuie sur le registre tenu en interne (MARKCOM).

export const Route = createFileRoute("/demarche-ethique")({
  head: () => ({
    meta: [
      { title: "Faire mieux, pas plus : ma démarche plus éthique | Nowadays" },
      {
        name: "description",
        content:
          "Ma démarche plus éthique : ce que je mets en place, ce que je refuse, mes limites, et ma position sur l'IA. Transparente et vérifiable.",
      },
      { property: "og:title", content: "Faire mieux, pas plus | Ma démarche plus éthique" },
      {
        property: "og:description",
        content:
          "La communication comme outil d'émancipation, pas de manipulation. Ce que je mets en place, ce que je refuse, et mes limites.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/demarche-ethique") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/demarche-ethique") }],
  }),
  component: Page,
});

function Pourquoi() {
  return (
    <>
      <Bande>
        <p className="grande-phrase">
          Une page qui ne parle que de ce qui va bien, ça s’appelle <em>une plaquette.</em>
        </p>
      </Bande>
      <Duo
        titre={
          <>
            Pourquoi je publie <em>ça</em>
          </>
        }
      >
        <p>
          Par besoin de transparence, franchement. Quand vous confiez votre communication à
          quelqu’un, vous avez le droit de savoir comment cette personne travaille, ce qu’elle
          accepte et ce qu’elle refuse. Et moi, j’ai besoin de l’écrire pour m’y tenir.
        </p>
        <p>
          Il ne s’agit pas de me décerner un label maison, encore moins de me peindre en vert. Il
          s’agit de rendre vérifiable ce que j’affirme. Une démarche qui n’écrit rien ne s’engage à
          rien.
        </p>
        <p>
          Il y a une deuxième raison, plus égoïste&nbsp;: j’aimerais que ça donne des idées. On peut
          communiquer autrement que par la peur, la honte et l’urgence fabriquée. On peut même le
          faire joyeusement. (C’est un peu le projet de toute l’agence, en fait.)
        </p>
      </Duo>
    </>
  );
}

function Convictions() {
  return (
    <Bande>
      <div className="centre">
        <h2>
          Trois <em>convictions</em>, et tout le reste en découle
        </h2>
      </div>
      <div className="aplats">
        <article data-fond="lilas">
          <h3>
            Dire vrai, sans <em>manipuler</em>
          </h3>
          <p>
            Je refuse les mécaniques qui poussent à l’achat par la peur, la honte ou la confusion.
            Une communication juste montre ses limites, explique, remet dans le contexte. On promet
            ce qu’on livre, jamais ce que ça produira.
          </p>
        </article>
        <article data-fond="beurre">
          <h3>
            Émanciper, pas rendre <em>dépendante</em>
          </h3>
          <p>
            La bonne communication libère&nbsp;: elle transmet des savoirs, elle rend les équipes
            autonomes, elle éclaire les coulisses d’un métier. Mon objectif, c’est que vous puissiez
            vous passer de moi. (Oui, y compris commercialement.)
          </p>
        </article>
        <article data-fond="prune">
          <h3>
            Rendre visible ce qui <em>mérite</em> de l’être
          </h3>
          <p>
            La visibilité, c’est déjà une forme de liberté. Une créatrice qui vit de son métier,
            c’est une personne de moins qui subit un travail qu’elle n’a pas choisi. Une association
            qu’on entend, c’est une cause qui avance.
          </p>
        </article>
      </div>
    </Bande>
  );
}

function Filtre() {
  return (
    <Bande>
      <div className="centre">
        <h2>
          À qui je dis <em>oui</em>, et à qui je dis <em>non</em>
        </h2>
        <p>
          Je travaille surtout avec des artisanes, des créatrices, des associations, des
          coopératives, des artistes, des petits lieux. Pas par principe esthétique&nbsp;: c’est là
          que je vois le plus souvent le discours et les actes tenir ensemble.
        </p>
      </div>

      {/* Trois sorties possibles pour un projet. Celle du milieu est la plus
          grande parce que c'est la plus fréquente : la taille fait partie du
          message. */}
      <div className="voies">
        <article data-fond="lilas">
          <h3>On y va</h3>
          <div className="texte">
            <ul>
              <li>
                Artisanat et mode éthique&nbsp;: matières responsables, productions maîtrisées,
                transparence des prix, réparabilité, upcycling.
              </li>
              <li>
                Beauté et bien-être naturel&nbsp;: composition claire, filières tracées, engagement
                social réel.
              </li>
              <li>
                Design durable et culture&nbsp;: objets, lieux, programmation avec une démarche
                assumée.
              </li>
              <li>
                Associations, ONG, coopératives, tiers-lieux&nbsp;: éducation, inclusion,
                alimentation, mobilité douce.
              </li>
            </ul>
            <p>
              Ma seule condition&nbsp;: des engagements réels, même imparfaits. Je ne demande pas la
              perfection. Je demande la sincérité et des jalons.
            </p>
          </div>
        </article>
        <article data-fond="beurre" className="grande">
          <div>
            <h3>
              On y va, au rythme des <em>preuves</em>
            </h3>
            <p>La voie la plus fréquente</p>
          </div>
          <p className="texte">
            Vous n’êtes pas encore là où vous voudriez être&nbsp;? Bienvenue, c’est la majorité des
            projets. On pose des jalons honnêtes, on nomme ce qui est déjà vrai aujourd’hui, et on
            communique au rythme des preuves. Ce qui n’est pas encore fait, on ne le raconte pas au
            présent.
          </p>
        </article>
        <article data-fond="brume">
          <h3>Je décline</h3>
          <div className="texte">
            <ul>
              <li>
                Les grandes structures qui veulent redorer une image sans changer leurs pratiques.
              </li>
              <li>La fast fashion.</li>
              <li>
                Le greenwashing et le social washing, y compris involontaires, quand la marque
                refuse d’ajuster son discours une fois le problème posé.
              </li>
              <li>
                Les organisations qui accélèrent le dépassement des limites planétaires&nbsp;:
                énergies fossiles en tête.
              </li>
              <li>Les campagnes construites sur la culpabilisation ou l’angoisse.</li>
            </ul>
            <p>
              Les seules grosses structures avec lesquelles je travaille sont des associations ou
              des coopératives, parce que la mission est dans leurs statuts, pas dans leur plan de
              com’.
            </p>
          </div>
        </article>
      </div>
      <Relance>Vous vous reconnaissez dans la première ou la deuxième voie&nbsp;?</Relance>
    </Bande>
  );
}

const PAIRES = [
  [
    "Le compte à rebours qui redémarre tout seul à minuit",
    "Une date de fin vraie. Quand c’est fini, c’est fini.",
  ],
  ["« Plus que 3 places » quand il en reste trente", "Le nombre réel, ou pas de nombre du tout."],
  [
    "La promesse de résultat : « 10 000 abonnées en trois mois »",
    "Ce que je livre, précisément. Ce que ça produira ne m’appartient pas.",
  ],
  [
    "Le témoignage arrangé, la citation reconstituée",
    "Uniquement des phrases réellement prononcées, relues et validées par la personne.",
  ],
  [
    "Le prix barré qui n’a jamais été pratiqué",
    "Le prix, et sa modalité : un paiement étalé n’est pas un abonnement.",
  ],
  [
    "La culpabilisation : « si vous n’achetez pas, vous… »",
    "Dire clairement à qui ça s’adresse, et à qui ça ne s’adresse pas.",
  ],
  [
    "La peur et la honte comme moteur",
    "L’envie et l’utilité. C’est plus lent au démarrage, ça tient beaucoup plus longtemps.",
  ],
] as const;

function Ficelles() {
  return (
    <Bande fond="rose">
      <div className="centre">
        <h2>
          Les <em>ficelles</em> que je ne tirerai pas
        </h2>
        <p>
          Autant être précise, parce que «&nbsp;communication éthique&nbsp;» ne veut rien dire tant
          qu’on ne dit pas ce qu’on s’interdit. Voilà les mécaniques classiques, et ce que je mets à
          la place.
        </p>
      </div>
      <table className="ficelles">
        <thead>
          <tr>
            <th scope="col">Ce que je ne fais pas</th>
            <th scope="col">
              <em>Ce que je fais à la place</em>
            </th>
          </tr>
        </thead>
        <tbody>
          {PAIRES.map(([non, oui]) => (
            <tr key={non}>
              <td>
                <s>{typo(non)}</s>
              </td>
              <td>{typo(oui)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="apres centre">
        Et si un jour je vous propose quelque chose qui ressemble à une de ces lignes, dites-le-moi.
        Ça arrive de glisser sans s’en rendre compte.
      </p>
    </Bande>
  );
}

function FaconDeFaire() {
  return (
    <Bande>
      <h2>
        Ma façon de faire, en trois <em>points</em>
      </h2>
      <div className="lignes">
        <article>
          <h3>Je transmets, je ne garde pas la main</h3>
          <p>
            Workshops, canevas, checklists, relectures commentées. Je documente ce que je fais pour
            que ce soit réutilisable sans moi. «&nbsp;Je fais pour vous&nbsp;» quand c’est utile,
            mais surtout «&nbsp;on fait ensemble&nbsp;» pour que vous soyez autonome à la fin. C’est
            aussi pour ça que je donne des conférences à l’École des arts décoratifs de Paris et des
            formations au Bureau de la mode et du design.
          </p>
        </article>
        <article>
          <h3>L’accessibilité dès la conception, pas en rattrapage</h3>
          <p>
            Texte alternatif sur les images, sous-titres sur les vidéos, langage clair, contrastes
            vérifiés, checklist anti-stéréotypes sur les représentations. Ce sont des réflexes de
            départ, pas une case cochée à la fin. (Et non, ça ne coûte pas plus cher quand c’est
            prévu au départ.)
          </p>
        </article>
        <article>
          <h3>Des conditions de travail qui tiennent</h3>
          <p>
            Pas d’urgence toxique, pas de réunion en dehors des horaires convenus, du temps pour le
            soin et pour la vie de famille. Ça vaut pour moi comme pour les personnes avec qui je
            collabore.
          </p>
        </article>
      </div>
      <p className="apres">
        Je travaille avec l’écosystème d’ici quand c’est pertinent&nbsp;: j’ai co-fondé{" "}
        <a href="https://laprochaineaire.fr/" target="_blank" rel="noopener">
          La Prochaine Aire
        </a>
        , un tiers-lieu à Joigny dans une maison éclusière sur la véloroute, et je participe à
        «&nbsp;du bio sur nos plateaux&nbsp;», qui relie les acteurs locaux pour améliorer
        l’alimentation dans les écoles et les crèches de la ville. Avec une part de bénévolat quand
        il faut.
      </p>
      <Relance>Si cette façon de faire vous parle, la suite se passe de vive voix.</Relance>
    </Bande>
  );
}

function Limites() {
  return (
    <Bande fond="beurre">
      <div className="centre">
        <h2>
          Ce que je ne sais <em>pas encore</em> faire
        </h2>
        <p>
          Le passage le plus important de cette page, et le seul que vous ne trouverez pas chez la
          plupart de mes consœurs.
        </p>
      </div>
      <div className="lignes">
        <article>
          <h3>La sobriété numérique</h3>
          <p>
            Je ne suis pas une agence d’éco-conception. J’avance, je m’informe, mais je ne suis pas
            encore outillée pour mesurer le poids de ce que je produis, et je ne le vendrai pas
            comme une expertise tant que ce ne sera pas vrai.
          </p>
        </article>
        <article>
          <h3>Mes outils</h3>
          <p>
            J’utilise des outils qui ne sont pas tous alignés avec ce que je raconte&nbsp;: réseaux
            sociaux, suites logicielles, hébergements parfois discutables. J’en change quand une
            alternative tient la route, et pas avant.
          </p>
        </article>
        <article>
          <h3>Le risque de glisser moi-même</h3>
          <p>
            En communication, on peut basculer dans le greenwashing sans s’en apercevoir&nbsp;: une
            formule un peu large, un chiffre arrondi du bon côté. Mon remède&nbsp;: ralentir,
            vérifier, reformuler. Et renoncer quand il le faut.
          </p>
        </article>
      </div>
    </Bande>
  );
}

const ADDITION = [
  ["Stratégie de marque complète (positionnement, ADN, audit)", "à partir de 4 000 €"],
  ["Stratégie et contenus réseaux sociaux, 6 mois", "3 000 à 4 800 €"],
  ["Audit et recommandations SEO", "500 à 3 000 €"],
  ["Rédaction d’articles, un par mois", "900 à 2 100 €"],
  ["Une page de vente", "200 à 600 €"],
  ["Newsletters, une par mois", "360 à 900 €"],
  ["L’Assistant Com’, l’outil qui reste après", "inclus"],
  ["Quelqu’un au bout du fil pendant 6 mois", "ça ne s’achète pas au détail"],
] as const;

const CHAINE = [
  ["Recherche, vérification", "avec l’IA", "beurre"],
  ["Stratégie, angle, décisions", "moi, jamais l’IA", "prune"],
  ["Premières versions", "avec l’IA", "beurre"],
  ["Réécriture, voix, nuance", "moi", "prune"],
  ["Validation finale", "vous, toujours", "lilas"],
] as const;

function PositionIa() {
  return (
    <>
      <Bande>
        <div className="centre">
          <h2>
            Oui, j’utilise l’IA. Voilà <em>où</em>, et où <em>jamais.</em>
          </h2>
          <p>
            Mes clientes sont des créatrices et des artisanes, c’est-à-dire exactement les personnes
            à qui le sujet coûte quelque chose. Ne rien dire, ce serait esquiver. Alors voilà, sans
            emballage&nbsp;: l’IA me permet de tenir des prix accessibles, et d’aller plus vite pour
            des projets qui n’ont pas le temps.
          </p>
          <p>
            Je sais que ce n’est pas propre sur tous les plans. Je le fais quand même, et j’assume
            ce que ça coûte ailleurs. C’est un pari, pas une certitude. Et un pari, ça se discute.
          </p>
        </div>
        <h3 className="soustitre">
          Quand on travaille seule, sans IA, il n’y a que <em>deux portes</em>
        </h3>
        <div className="aplats troisportes">
          <article data-fond="brume">
            <p>Porte 1</p>
            <div>
              <h4>Je facture plus</h4>
              <p>Le même accompagnement, à un prix que mes clientes ne peuvent pas payer.</p>
            </div>
          </article>
          <article data-fond="lilas">
            <p>Porte 2</p>
            <div>
              <h4>Je livre moins</h4>
              <p>
                Le prix tient, mais sans la recherche en amont, sans l’outil, avec moins
                d’allers-retours.
              </p>
            </div>
          </article>
          <article data-fond="prune">
            <p>Porte 3, avec l’IA</p>
            <div>
              <h4>Je tiens les deux</h4>
              <p>
                Elle prend les heures invisibles&nbsp;; le prix reste accessible et tout reste
                dedans.
              </p>
            </div>
          </article>
        </div>
      </Bande>

      <Bande fond="lilas">
        <div className="devis" data-fond="blanc">
          <h3>
            L’addition, si vous achetiez tout <em>au détail</em>
          </h3>
          <dl>
            {ADDITION.map(([poste, prix]) => (
              <div key={poste}>
                <dt>{poste}</dt>
                <dd>{typo(prix)}</dd>
              </div>
            ))}
            <div className="total">
              <dt>Total au détail</dt>
              <dd>≈ 9&nbsp;000 à 15&nbsp;000&nbsp;€</dd>
            </div>
          </dl>
          <div className="binome" data-fond="prune">
            <p>Chez moi, tout ensemble, en binôme</p>
            <p>
              <strong>{BINOME_PRICING.totalTtc}</strong>
              {BINOME_PRICING.monthlyTtc}/mois × 6, soit {BINOME_PRICING.monthlyHt}/mois,{" "}
              {BINOME_PRICING.totalHt} au total
            </p>
          </div>
          <p>
            Fourchettes basses et hautes des baromètres publics 2025-2026, arrondies&nbsp;:{" "}
            <a
              href="https://www.lafabriquedunet.fr/agences/pages/agences-branding/tarifs"
              target="_blank"
              rel="noopener noreferrer"
            >
              La Fabrique du Net
            </a>
            ,{" "}
            <a
              href="https://www.malt.fr/t/barometre-tarifs/communication/community-manager"
              target="_blank"
              rel="noopener noreferrer"
            >
              Malt
            </a>
            ,{" "}
            <a
              href="https://www.referenseo.com/blog/cout-prestation-seo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ReferenSEO
            </a>
            . Et une différence à dire honnêtement&nbsp;: au détail, chaque prestataire fait{" "}
            <em>pour</em> vous&nbsp;; en binôme, on fait <em>ensemble</em>. C’est ça, plus les
            heures invisibles que prend l’IA, qui rend ce prix possible. Le temps gagné ne part pas
            dans ma marge&nbsp;: à prix égal, je livre plus.
          </p>
        </div>
      </Bande>

      <Bande>
        <h3 className="soustitre">
          Sur un contenu, qui fait <em>quoi</em>
        </h3>
        <ol className="aplats chaine">
          {CHAINE.map(([etape, qui, fond]) => (
            <li key={etape} data-fond={fond}>
              <h4>{etape}</h4>
              <p>{qui}</p>
            </li>
          ))}
        </ol>
      </Bande>

      <Duo
        titre={
          <>
            Mes lignes rouges, écrites pour être <em>vérifiables</em>
          </>
        }
      >
        <dl className="rouges">
          <div>
            <dt>Je le dis.</dt>
            <dd>Quand l’IA a servi, vous le savez sans avoir à me le demander.</dd>
          </div>
          <div>
            <dt>Le fond ne se délègue pas.</dt>
            <dd>Ni la stratégie, ni les arbitrages, ni ce qu’on décide de taire.</dd>
          </div>
          <div>
            <dt>Rien ne sort tel quel.</dt>
            <dd>Je ne publie aucun texte que je n’ai pas réécrit.</dd>
          </div>
          <div>
            <dt>Jamais à votre place.</dt>
            <dd>Aucune citation, aucun ressenti, aucun chiffre sans votre accord.</dd>
          </div>
        </dl>
        <p>
          Ça vaut aussi pour{" "}
          <a href="https://nowadays-assistant.fr" target="_blank" rel="noopener noreferrer">
            L’Assistant Com’
          </a>
          , l’outil que j’ai construit&nbsp;: le principe «&nbsp;l’IA propose, vous décidez&nbsp;» y
          est écrit depuis le premier jour, et les données de mes clientes qui y passent ne servent
          pas à entraîner les modèles.
        </p>
      </Duo>

      <Bande>
        <div className="aplats">
          <article data-fond="rose">
            <h3>
              Pas résolu&nbsp;: <em>l’écologie</em>
            </h3>
            <p>
              Ça consomme de l’eau et de l’électricité, je le sais, et je continue. Je ne vais pas
              compenser ça par une formule bien tournée. C’est le point où je suis la plus
              attaquable, et c’est normal qu’on me le dise.
            </p>
          </article>
          <article data-fond="beurre">
            <h3>
              Pas résolu&nbsp;: les données <em>d’entraînement</em>
            </h3>
            <p>
              Ces modèles ont appris sur du travail d’auteur·ices et d’artistes qui n’ont ni été
              prévenu·es ni payé·es, et mon audience est directement concernée. Les premières
              condamnations commencent à faire payer les fabricants&nbsp;; c’est un début, pas une
              réparation.
            </p>
          </article>
        </div>
        <p className="apres centre">
          «&nbsp;IA éthique&nbsp;», ça n’existe pas non plus. Un usage un peu plus responsable
          chaque année, oui. Et je dis honnêtement ce qui n’est pas résolu.
        </p>
      </Bande>
    </>
  );
}

function Mesures() {
  return (
    <Bande fond="brume">
      <div className="centre">
        <h2>
          Ce que je commence à <em>mesurer</em>
        </h2>
        <p>
          Je préfère les courbes aux slogans, mais je n’ai pas encore d’année pleine derrière moi.
          Voici les quatre choses que je compte depuis août 2026, sur tous les projets.
        </p>
      </div>
      <ul className="compteurs">
        <li>
          De projets acceptés et de demandes refusées, avec les motifs de refus rendus anonymes.
        </li>
        <li>
          De contenus livrés réellement accessibles&nbsp;: texte alternatif, sous-titres, langage
          clair.
        </li>
        <li>
          De contenus faits pour durer (articles, e-mails, pages piliers) plutôt que jetables.
        </li>
        <li data-unite="h">
          De transmission par mission&nbsp;: ateliers, canevas remis, relectures commentées.
        </li>
      </ul>
      <p className="apres centre">
        Les cases sont vides exprès&nbsp;: je ne mets pas de faux chiffres en attendant les vrais.
        Premier relevé publié après une année pleine de comptage. Quatre chiffres, ça ne fait pas un
        rapport RSE, mais c’est un début, et c’est vérifiable.
      </p>
    </Bande>
  );
}

function FeuilleDeRoute() {
  return (
    <Bande>
      <h2>
        La suite, sans promesse <em>intenable</em>
      </h2>
      <div className="lignes">
        <article>
          <h3>D’ici la fin 2026</h3>
          <ul>
            <li>Fait&nbsp;: page publiée en août 2026, et tenue à jour.</li>
            <li>
              Compter les quatre indicateurs sur tous les projets&nbsp;: le registre existe et se
              remplit depuis août 2026.
            </li>
          </ul>
        </article>
        <article>
          <h3>Après une année pleine de comptage</h3>
          <p>
            Publier le premier relevé des quatre indicateurs, tels quels, même s’ils ne me flattent
            pas.
          </p>
        </article>
        <article>
          <h3>Ce que je ne date pas encore</h3>
          <ul>
            <li>Mes checklists mises au propre et partagées.</li>
            <li>Deux cas clients détaillés, avec ce que je referais autrement.</li>
            <li>Un ordre de grandeur de l’empreinte numérique de l’agence.</li>
            <li>Une éco-conception que je saurais vendre, mesurer et défendre.</li>
            <li>Ce que je découvrirai en chemin.</li>
          </ul>
        </article>
      </div>
      <p className="apres">Je publierai ce qui est fait, ce qui ne l’est pas, et pourquoi.</p>
      <Relance>Une question sur un point précis de cette page&nbsp;?</Relance>
    </Bande>
  );
}

const QUESTIONS = [
  {
    q: "Vous faites les promos « 48 h, moins 50 %, dernier jour » ?",
    r: "Non. Sauf si c’est vrai, utile, et expliqué sans forcer la main. Une vraie date de fin, un vrai stock, un vrai motif : ça existe, et ça se dit très bien.",
  },
  {
    q: "Vous travaillez avec des grandes entreprises ?",
    r: "Seulement si la mission est dans l’ADN et si les preuves sont là. Sinon je décline. Ça m’est déjà arrivé, et ça m’arrivera encore.",
  },
  {
    q: "Et si mon projet est encore imparfait ?",
    r: "C’est le cas de presque tous. On nomme ce qui est vrai aujourd’hui, on ne raconte pas au présent ce qui est prévu pour l’an prochain, et on communique au rythme des preuves.",
  },
  {
    q: "Pourquoi « plus éthique » et pas « éthique » ?",
    r: "Parce qu’une agence 100 % éthique, ça n’existe pas. Il y a toujours un outil, un déplacement, un compromis. Dire « plus éthique », c’est s’engager à progresser plutôt qu’à avoir déjà fini.",
  },
  {
    q: "Est-ce que ça coûte plus cher ?",
    r: (
      <>
        Non. Les tarifs sont les mêmes pour tout le monde, et ils sont détaillés sur les pages
        d’offres&nbsp;: <Link to="/accompagnement-communication">l’accompagnement en binôme</Link>{" "}
        si vous êtes seule aux commandes,{" "}
        <Link to="/cooperative-asso">la prise en charge complète</Link> si vous êtes une structure.
      </>
    ),
  },
];

function Charte() {
  return (
    <Bande fond="lilas">
      <div className="centre">
        <h2>
          Six phrases, et je m’y <em>tiens</em>
        </h2>
      </div>
      <dl className="lignes charte">
        <div>
          <dt>Dire vrai.</dt>
          <dd>Documenter, sourcer, expliquer les limites.</dd>
        </div>
        <div>
          <dt>Respecter les gens.</dt>
          <dd>Pas de culpabilisation, pas d’urgence toxique.</dd>
        </div>
        <div>
          <dt>Émanciper.</dt>
          <dd>Transmettre la méthode plutôt que créer de la dépendance.</dd>
        </div>
        <div>
          <dt>Inclure.</dt>
          <dd>Représentations non stéréotypées, accessibilité prévue dès le début.</dd>
        </div>
        <div>
          <dt>Choisir.</dt>
          <dd>Le droit de dire non quand ce n’est pas aligné, des deux côtés.</dd>
        </div>
        <div>
          <dt>Progresser.</dt>
          <dd>Publier ce qui avance, pas des promesses.</dd>
        </div>
      </dl>
    </Bande>
  );
}

function Page() {
  return (
    <Da26Layout>
      <Tete
        fond="beurre"
        titre={
          <>
            Faire mieux, <em>pas plus</em>
          </>
        }
        chapo="Je ne me dirai jamais « agence 100 % éthique » : ça n’existe pas. Ce que je peux faire, c’est vous montrer ce que je mets en place, ce que je refuse, et ce que je ne sais pas encore faire. Cette page, c’est ça. Elle sera plus juste l’an prochain qu’aujourd’hui."
      />
      <Pourquoi />
      <Convictions />
      <Filtre />
      <Ficelles />
      <FaconDeFaire />
      <Limites />
      <PositionIa />
      <Mesures />
      <FeuilleDeRoute />
      <Foire
        titre={
          <>
            Les questions qui <em>reviennent</em>
          </>
        }
        questions={QUESTIONS}
      />
      <Duo
        titre={
          <>
            Pourquoi <em>Nowadays&nbsp;?</em>
          </>
        }
      >
        <p>
          Parce que Nowadays signifie «&nbsp;de nos jours&nbsp;». Pas pour coller à une tendance ni
          pour surfer sur un effet de mode, mais pour affirmer ce qui compte vraiment&nbsp;:
          construire des projets engagés avec éthique, qui respectent le vivant et participent à un
          avenir plus juste.
        </p>
      </Duo>
      <Charte />
      <Fin
        long
        titre={
          <>
            Je ne cherche pas la perfection. Je cherche la <em>cohérence.</em>
          </>
        }
      >
        <p>
          Faire de la communication un outil d’émancipation&nbsp;: qui dit vrai, qui transmet, qui
          rend visible, qui fait du bien. Si vous vous reconnaissez là-dedans, on avance ensemble, à
          votre rythme, au rythme de vos preuves.
        </p>
        <p>
          Et si vous voyez sur cette page quelque chose qui cloche, ou une promesse que je ne tiens
          pas&nbsp;: <Link to="/contact">écrivez-moi</Link>. C’est exactement pour ça qu’elle est
          publique.
        </p>
      </Fin>
    </Da26Layout>
  );
}
