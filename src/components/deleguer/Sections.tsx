import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { CALENDLY_AGENCY_URL } from "@/lib/links";

/** L'action de la page, toujours sous le même nom. */
export function Reserver({ note = false }: { note?: boolean }) {
  return (
    <p className="reserver">
      <a className="pill solid" href={CALENDLY_AGENCY_URL} target="_blank" rel="noopener">
        Réserver un appel découverte
      </a>
      {note && <small>45 minutes, gratuites, sans engagement.</small>}
    </p>
  );
}

export function References() {
  return (
    <section className="wrap references" aria-label="Quelques références">
      {/* Repeint les logos en prune, comme sur l'accueil. */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="deleguer-encre" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 .265 0 0 0 0 .035 0 0 0 0 .135 -.52 -.61 -.23 0 1.34"
            result="encre"
          />
          <feComposite in="encre" in2="SourceGraphic" operator="in" />
        </filter>
      </svg>
      <p>Ils m’ont fait confiance.</p>
      <ul>
        <li>
          <img src="/da-2026/accueil/l214.png" width={351} height={144} alt="L214" />
        </li>
        <li>
          <img
            src="/da-2026/accueil/artsmark.png"
            width={400}
            height={383}
            alt="École des Arts Décoratifs, PSL"
            className="haut"
          />
        </li>
        <li>
          <img
            src="/da-2026/accueil/zywc2.png"
            width={250}
            height={188}
            alt="Yes We Camp"
            className="large"
          />
        </li>
        <li>
          <img
            src="/da-2026/accueil/emmausmark.png"
            width={256}
            height={213}
            alt="Emmaüs Défi"
            className="haut"
          />
        </li>
      </ul>
    </section>
  );
}

export function Budget() {
  return (
    <section className="budget sur-prune" aria-labelledby="budget">
      <div className="wrap">
        <h2 id="budget">
          Un budget fixé <em>avant de commencer.</em>
        </h2>
        <div className="montant">
          <p>
            <small>À partir de</small>
            <strong>3&nbsp;500&nbsp;€&nbsp;HT</strong>
            <small>4&nbsp;200&nbsp;€&nbsp;TTC, pour toute la mission</small>
          </p>
        </div>
        <div className="details">
          <p>
            Le montant dépend de ce que vous me confiez. Une campagne courte démarre à
            3&nbsp;500&nbsp;€&nbsp;HT, une mission de grande ampleur peut aller jusqu’à
            20&nbsp;000&nbsp;€&nbsp;HT.
          </p>
          <p>
            Vous versez 30&nbsp;% à la signature, et le reste suit les dates inscrites dans le
            devis. Si une graphiste intervient sur vos contenus, c’est compris.
          </p>
          <Reserver />
        </div>
      </div>
    </section>
  );
}

const PROJETS = [
  {
    nom: "L214",
    photo: "/da-2026/accueil/zl214.jpeg",
    taille: [1000, 662],
    alt: "Une militante de L214 prend la parole au micro pendant une action",
    quoi: "Un camion immersif et des micro-influenceur·ses pour parler de l’élevage intensif.",
    bilan: "500 000 vues et plus de 10 000 signatures.",
    vers: "/etudes/l214",
  },
  {
    nom: "École des Arts Décoratifs",
    photo: "/da-2026/accueil/zarts.jpeg",
    taille: [768, 511],
    alt: "La façade de l’École nationale supérieure des Arts Décoratifs, à Paris",
    quoi: "Les réseaux sociaux, des emails ciblés et de la micro-influence pour faire venir à une exposition.",
    bilan: "700 visiteurs en une semaine et 5 articles de presse.",
    vers: "/etudes/ensad",
  },
  {
    nom: "Decathlon × Quechua",
    photo: "/da-2026/accueil/zdecathlon.jpeg",
    taille: [1000, 667],
    alt: "Deux personnes en sandales de randonnée sur un sentier de terre",
    quoi: "Une campagne pour expliquer qu’on peut aussi louer, faire réparer ou acheter d’occasion.",
    vers: "/etudes-de-cas-pro",
  },
  {
    nom: "Okahina Wave",
    photo: "/da-2026/accueil/zwave.jpeg",
    taille: [768, 432],
    alt: "Le projet de vague artificielle flottante d’Okahina Wave, vu du ciel",
    quoi: "LinkedIn, un blog et des surfeurs influents pour faire connaître une vague flottante.",
    bilan: "1 500 personnes touchées chaque semaine.",
    vers: "/etudes/okahina-wave",
  },
] as const;

export function Projets() {
  return (
    <section className="wrap projets" aria-labelledby="projets-confies">
      <div className="tete">
        <h2 id="projets-confies">
          Des campagnes <em>qu’on m’a confiées.</em>
        </h2>
      </div>
      <ul>
        {PROJETS.map((p) => (
          <li key={p.nom}>
            <Link to={p.vers}>
              <img
                src={p.photo}
                width={p.taille[0]}
                height={p.taille[1]}
                alt={p.alt}
                loading="lazy"
              />
              <div>
                <h3>{p.nom}</h3>
                <p>{p.quoi}</p>
                {"bilan" in p && <p className="bilan">{p.bilan}</p>}
                <span className="lien">
                  {p.vers === "/etudes-de-cas-pro"
                    ? "Voir tous les projets"
                    : "Lire l’étude de cas"}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <figure className="fibre">
        <blockquote>
          «&nbsp;J’ai découvert leurs qualités de rigueur, de suivi, de propositions créatives et
          pertinentes.&nbsp;»
        </blockquote>
        <figcaption>
          <img src="/da-2026/accueil/laurent.png" width={260} height={260} alt="" loading="lazy" />
          <span>
            Laurent Hequily
            <small>Fondateur d’Okahina Wave</small>
          </span>
        </figcaption>
      </figure>
      <p className="tous">
        <Link to="/etudes-de-cas-pro">Voir toutes les études de cas</Link>
      </p>
    </section>
  );
}

export function Laetitia() {
  return (
    <section className="wrap laetitia" aria-labelledby="laetitia">
      <img
        src="/images/home/laetitia-fauteuil.jpg"
        width={933}
        height={1400}
        loading="lazy"
        alt="Laetitia Mattioli, en pull jaune, assise dans un fauteuil devant une grande fenêtre"
      />
      <div>
        <h2 id="laetitia">
          Du premier appel au bilan, <em>c’est moi.</em>
        </h2>
        <p>
          Je m’appelle Laetitia Mattioli et j’ai fondé Nowadays, une agence de communication
          indépendante et engagée, en 2017. C’est à moi que vous parlez pendant l’appel, c’est moi
          qui écris et c’est encore moi qui fais le bilan avec vous à la fin.{" "}
        </p>
        <p>
          Quand la mission le demande, je travaille avec des freelances de confiance. Vous savez qui
          fait quoi, et vous gardez une seule interlocutrice.
        </p>
        <p>
          À côté, je donne des conférences à l’École des arts décoratifs de Paris, des formations au
          Bureau de la mode et du design, et j’interviens devant des étudiant·es de l’ENS et des
          Mines.
        </p>
        <Link to="/a-propos">En savoir plus sur mon parcours</Link>
        <p className="reperes">
          <span>
            <em>Plus de 10 ans</em> de marketing digital
          </span>
          <span>
            <em>Plus de 150 projets</em> accompagnés
          </span>
        </p>
      </div>
    </section>
  );
}

const OUI = [
  {
    si: "Vous avez une mission à confier, dans une petite association ou une grande maison, et votre projet est utile aux autres.",
    alors: "Avec plaisir.",
  },
  { si: "Vous avez un budget, et une personne qui peut décider.", alors: "Parfait." },
  {
    si: "Vous voulez que ce soit fait, au lieu de recevoir une liste de conseils.",
    alors: "Je m’en occupe.",
  },
];
const NON = [
  { si: "Chaque publication doit être validée par douze personnes.", alors: "Aïe." },
  { si: "Il vous faut un post viral pour jeudi.", alors: "Impossible." },
  {
    si: "La communication doit verdir un projet qui ne l’est pas, même avec un beau budget.",
    alors: "C’est non.",
  },
];

/** Les cartes « oui » hochent la tête au survol, les « non » la secouent. */
export function Accord() {
  return (
    <section className="wrap accord" aria-labelledby="accord">
      <h2 id="accord">
        Autant se le dire <em>avant l’appel.</em>
      </h2>
      {[
        { titre: "On va bien s’entendre si…", cartes: OUI, sens: "oui" },
        { titre: "Ça va coincer si…", cartes: NON, sens: "non" },
      ].map(({ titre, cartes, sens }) => (
        <div key={sens}>
          <h3>{titre}</h3>
          <ul className={sens}>
            {cartes.map(({ si, alors }) => (
              <li key={alors} className="fibre">
                <p>{si}</p>
                <strong>{alors}</strong>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p>
        Vous travaillez en solo et vous voulez garder la main&nbsp;?{" "}
        <Link to="/accompagnement-communication">
          Regardez plutôt comment on peut faire ensemble.
        </Link>
      </p>
    </section>
  );
}

const FAQ: { q: string; r: ReactNode }[] = [
  {
    q: "Vous travaillez avec quelles structures\u00a0?",
    r: (
      <>
        Avec des associations, des coopératives, des structures culturelles, et aussi des
        entreprises quand leur projet est utile aux autres. J’ai par exemple travaillé avec{" "}
        <Link to="/etudes/l214">L214</Link>, <Link to="/etudes/emmaus-defi">Emmaüs Défi</Link> et l’
        <Link to="/etudes/ensad">École des Arts Décoratifs</Link>.
      </>
    ),
  },
  {
    q: "Combien de temps dure une mission\u00a0?",
    r: "Une campagne se joue en quelques semaines, une mission plus large s’étale sur plusieurs mois. Les dates sont dans le devis, avant de commencer.",
  },
  {
    q: "On n’a aucune idée du budget à prévoir. On vous appelle quand même\u00a0?",
    r: "Oui. Racontez-moi ce que vous voulez obtenir et pour quand. Je vous dis ce qui est réaliste, ce que je ferais en premier et ce qui peut attendre.",
  },
  {
    q: "Comment on garde la main sur ce qui sort\u00a0?",
    r: "Vous validez les grandes lignes, c’est-à-dire la stratégie, les messages et les moments clés. Rien ne sort sans votre accord, et vous n’avez pas quinze allers-retours à faire.",
  },
  {
    q: "On a déjà une équipe de communication. Vous travaillez avec elle\u00a0?",
    r: "Oui. Vous me confiez une campagne ou un canal précis, et votre équipe garde le reste. Le devis dit qui écrit, qui relit et qui publie.",
  },
  {
    q: "Qui fait le travail, concrètement\u00a0?",
    r: "Moi, du début à la fin. Selon les missions, une graphiste intervient sur les visuels de vos contenus. Elle est comprise dans le budget global et vous n’avez rien à gérer.",
  },
  {
    q: "On est une association. Il existe des aides\u00a0?",
    r: "Oui. Nowadays est référencée auprès du Dispositif local d’accompagnement (DLA) en Bourgogne-Franche-Comté. Si votre structure en bénéficie, la mission peut s’inscrire dans ce cadre. Parlez-en à votre chargé·e d’accompagnement, et à moi.",
  },
  {
    q: "Et si on préfère apprendre à le faire nous-mêmes\u00a0?",
    r: "Je forme aussi les équipes aux réseaux sociaux, au référencement et à la prospection. On en parle pendant l’appel, et je vous prépare un devis.",
  },
  {
    q: "Une agence de communication «\u00a0engagée\u00a0», ça veut dire quoi\u00a0?",
    r: (
      <>
        Je ne verdis pas un projet qui ne l’est pas, même avec un beau budget, et je n’utilise ni
        fausse urgence ni message qui culpabilise. Une agence 100&nbsp;% éthique, ça n’existe pas.
        J’essaie d’être un peu plus juste chaque année, et je publie{" "}
        <Link to="/demarche-ethique">ma démarche plus éthique, avec ses limites</Link>.
      </>
    ),
  },
];

export function Faq() {
  return (
    <section className="wrap faq" aria-labelledby="faq">
      <h2 id="faq">
        Vous vous demandez <em>peut-être…</em>
      </h2>
      <div>
        {FAQ.map(({ q, r }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{r}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Fin() {
  return (
    <section className="fin sur-prune" id="contact">
      <div className="wrap">
        <h2>
          Vous me confiez <em>quoi&nbsp;?</em>
        </h2>
        <div>
          <p>
            Une expo, une campagne de dons, la newsletter qui attend depuis mars. En 45 minutes, on
            regarde par quoi commencer.
          </p>
          <Reserver note />
        </div>
      </div>
    </section>
  );
}
