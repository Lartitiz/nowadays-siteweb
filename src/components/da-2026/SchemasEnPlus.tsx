import type { CSSProperties } from "react";
import { useState, type ChangeEvent, type ComponentType, type ReactNode } from "react";
import { typo } from "@/components/da-2026/Briques";

// Dix schémas à glisser dans les articles du blog, validés par Laetitia le 29/12/2026.
// Styles : schemas-en-plus.css (préfixe .scp-). Emplacements : emplacements.json.
//
// Rien ne dépend de JavaScript pour se lire : les deux jeux qui montrent ou cachent un
// texte sont de vrais champs (case, boutons radio) réglés en CSS. Seule la phrase qui
// compte les perles a besoin de React.

const PRUNE = "var(--prune)";
const LILAS = "var(--lilas)";
const BEURRE = "var(--beurre)";
const BRUME = "var(--brume)";
const MAUVE = "#b79fe8";

function Schema({
  nom,
  titre,
  intro,
  children,
}: {
  nom: string;
  titre: ReactNode;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <figure className={`scp scp--${nom}`}>
      <figcaption className="scp-titre">{titre}</figcaption>
      {intro && <p className="scp-intro">{typo(intro)}</p>}
      {children}
    </figure>
  );
}

/** Dessin décoratif : ce qu'il montre est toujours écrit à côté. */
function Dessin({ l, h, children }: { l: number; h: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${l} ${h}`} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/** Trois dessins côte à côte, chacun avec son nom et une phrase. */
function Trio({ cases }: { cases: Array<{ dessin: ReactNode; nom: string; texte: ReactNode }> }) {
  return (
    <ul className="scp-trio">
      {cases.map((c) => (
        <li key={c.nom}>
          {c.dessin}
          <div>
            <p className="scp-nom">{typo(c.nom)}</p>
            <p className="scp-petit">{c.texte}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* --- Prospection éthique : le message --------------------------------------- */

const PROFONDEURS = [
  "La preuve d'immersion",
  "Le pont de valeur",
  "La demande calibrée",
  "La porte ouverte",
];
const COMPLET = [
  "J'ai écouté votre intervention aux Rencontres du graphisme sur le design génératif appliqué à la signalétique. Votre réflexion sur « la typographie comme matière vivante » m'a beaucoup parlé.",
  "C'est exactement le sujet sur lequel je travaille : j'explore comment les systèmes typographiques peuvent évoluer selon leur contexte spatial.",
  "J'aurais une question sur votre process : comment décidez-vous du degré d'aléatoire dans vos systèmes ?",
  "Aucune pression, je sais que le temps est précieux. Même une réponse en deux lignes me ferait avancer.",
];
const COPIE = [
  "J'ai regardé votre site et j'aime beaucoup ce que vous faites.",
  null,
  "Je serais ravie de travailler avec vous.",
  null,
];

function Lettre({ version, lignes }: { version: string; lignes: Array<string | null> }) {
  return (
    <ul className={`scp-lettre scp-${version}`}>
      {lignes.map((texte, i) => (
        <li key={PROFONDEURS[i]}>
          <p className="scp-nom">{typo(PROFONDEURS[i])}</p>
          <p className={texte ? undefined : "scp-rien"}>{texte ? typo(texte) : "(rien)"}</p>
        </li>
      ))}
    </ul>
  );
}

export function SchemaMessage() {
  return (
    <Schema
      nom="message"
      titre={
        <>
          Le même message, <em>avec et sans le travail d’avant</em>
        </>
      }
      intro="Un bon message a quatre profondeurs. Voyez ce qu'il en reste quand on l'envoie à tout le monde."
    >
      <Lettre version="complet" lignes={COMPLET} />
      <Lettre version="copie" lignes={COPIE} />
      <p className="scp-action">
        <label className="scp-bouton">
          <input type="checkbox" autoComplete="off" />
          <span className="scp-aller">Voir la version copier-coller</span>
          <span className="scp-retour">Revenir au message complet</span>
        </label>
      </p>
    </Schema>
  );
}

/* --- Prospection éthique : les jours ------------------------------------------ */

const JOURS = [
  { jour: 0, rond: "plein", nom: "J+0, vous envoyez", texte: "Le plus dur est fait." },
  {
    jour: 3,
    rond: "vide",
    nom: "J+3, silence",
    texte: "Les gens sont occupés. Le silence n’est pas un rejet.",
  },
  {
    jour: 10,
    rond: "moitie",
    nom: "J+10, vous relancez",
    texte: "En douceur, une fois. Deux au maximum.",
  },
  { jour: 30, rond: "plein", nom: "J+30, on recommence", texte: "Avec une autre personne." },
];

export function SchemaJours() {
  return (
    <Schema
      nom="jours"
      titre={
        <>
          Après l’envoi, <em>jour après jour</em>
        </>
      }
    >
      <div className="scp-mois" aria-hidden="true">
        {Array.from({ length: 31 }, (_, j) => {
          const etape = JOURS.find((e) => e.jour === j);
          return (
            <i key={j} className={etape && `scp-rond scp-${etape.rond}`}>
              {etape && <span>J+{j}</span>}
            </i>
          );
        })}
      </div>
      <ul className="scp-etapes">
        {JOURS.map((e) => (
          <li key={e.jour}>
            <i className={`scp-rond scp-${e.rond}`} aria-hidden="true" />
            <p className="scp-nom">{e.nom}</p>
            <p className="scp-petit">{e.texte}</p>
          </li>
        ))}
      </ul>
    </Schema>
  );
}

/* --- Alternative aux formations Instagram : la question --------------------- */

export function SchemaQuestion() {
  return (
    <Schema
      nom="question"
      titre={
        <>
          Ce qui vous manque, <em>c’est quoi&nbsp;?</em>
        </>
      }
    >
      <fieldset className="scp-question">
        <legend>
          Si quelqu’un vous donnait aujourd’hui votre plan de communication des six prochains mois,{" "}
          <span className="scp-lie">sauriez-vous</span> quoi publier lundi&nbsp;?
        </legend>
        <div>
          <label className="scp-bouton">
            <input type="radio" name="scp-lundi" value="oui" autoComplete="off" />
            Oui
          </label>
          <label className="scp-bouton">
            <input type="radio" name="scp-lundi" value="non" autoComplete="off" />
            Non
          </label>
        </div>
      </fieldset>
      <div className="scp-reponses">
        <div className="scp-oui">
          <Dessin l={120} h={120}>
            <circle cx={60} cy={60} r={58} fill={PRUNE} />
            <path d="M60 24V60L86 76" fill="none" stroke={LILAS} strokeWidth={6} />
          </Dessin>
          <p className="scp-nom">{typo("Oui : il vous manque le temps")}</p>
          <p>
            Une formation de plus n’y changera rien. Regardez du côté du faire-avec ou de la
            délégation.
          </p>
        </div>
        <div className="scp-non">
          <Dessin l={120} h={120}>
            <path d="M4 22L57 36V110L4 96Z" fill={PRUNE} />
            <path d="M116 22L63 36V110L116 96Z" fill={MAUVE} />
          </Dessin>
          <p className="scp-nom">{typo("Non : il vous manque le savoir")}</p>
          <p>
            Une formation est encore utile. Commencez par une gratuite si votre budget est serré.
          </p>
        </div>
      </div>
    </Schema>
  );
}

/* --- Créatrice éthique : les perles ------------------------------------------ */

const PERLES = [
  ["Son audience", "Votre cliente fait-elle partie de ses abonné·es ?"],
  ["Ses engagements", "Vos valeurs sont-elles aussi les siennes ?"],
  ["Sa personnalité", "Ses sujets et sa façon de parler vous ressemblent-ils ?"],
  ["Ses collaborations", "Ses derniers partenariats évitent-ils vos concurrents ?"],
  ["Sa communauté", "Les questions des abonné·es reçoivent-elles une réponse ?"],
];

export function SchemaPerles() {
  const [oui, setOui] = useState(0);
  // On recompte dans la page : une perle touchée avant l'arrivée de React compte aussi.
  const compter = (e: ChangeEvent<HTMLUListElement>) =>
    setOui(e.currentTarget.querySelectorAll("input:checked").length);
  const reste = PERLES.length - oui;

  return (
    <Schema
      nom="perles"
      titre={
        <>
          Cinq perles <em>à enfiler</em>
        </>
      }
      intro="Vous pensez à quelqu'un ? Touchez une perle à chaque oui."
    >
      <ul className="scp-fil" onChange={compter}>
        {PERLES.map(([nom, question]) => (
          <li key={nom}>
            <label>
              <input type="checkbox" autoComplete="off" />
              <span>
                <span className="scp-nom">{nom}</span>
                <span className="scp-petit">{typo(question)}</span>
              </span>
            </label>
          </li>
        ))}
        <li className="scp-rare">
          <i aria-hidden="true" />
          <div>
            <p className="scp-nom">La perle rare</p>
            <p className="scp-petit" aria-live="polite">
              {oui === 0
                ? "Cinq oui, et vous l’avez trouvée."
                : reste === 0
                  ? "Bravo, vous l’avez trouvée."
                  : `Encore ${reste} oui, et vous l’avez trouvée.`}
            </p>
          </div>
        </li>
      </ul>
    </Schema>
  );
}

/* --- La communication éthique : le flacon ------------------------------------ */

export function SchemaFlacon() {
  return (
    <Schema
      nom="flacon"
      titre={
        <>
          Remède ou poison, <em>c’est le même flacon</em>
        </>
      }
      intro="Tout dépend de notre intention."
    >
      <div className="scp-flacons">
        <div>
          <p>Le remède</p>
          <ul>
            <li>éclairer</li>
            <li>inspirer</li>
            <li>libérer</li>
          </ul>
        </div>
        <Dessin l={224} h={300}>
          <g transform="translate(12 0)">
            <path d="M100 8H72V104A96 96 0 0 0 100 292Z" fill={LILAS} />
            <path d="M100 8H128V104A96 96 0 0 1 100 292Z" fill={PRUNE} />
            <rect x={60} width={40} height={18} fill={LILAS} />
            <rect x={100} width={40} height={18} fill={PRUNE} />
          </g>
        </Dessin>
        <div>
          <p>Le poison</p>
          <ul>
            <li>manipuler</li>
            <li>aliéner</li>
            <li>asservir</li>
          </ul>
        </div>
      </div>
    </Schema>
  );
}

/* --- Influencer sans manipuler : les portes ----------------------------------- */

/** `ouverture` : la moitié du passage, de 0 (porte fermée) à 100. */
function Porte({ ouverture }: { ouverture: number }) {
  return (
    <Dessin l={200} h={200}>
      <rect width={200} height={200} fill={LILAS} />
      <rect width={100 - ouverture} height={200} fill={PRUNE} />
      <rect x={100 + ouverture} width={100 - ouverture} height={200} fill={PRUNE} />
      {ouverture === 0 && <rect x={99.2} width={1.6} height={200} fill={LILAS} />}
    </Dessin>
  );
}

export function SchemaPortes() {
  return (
    <Schema
      nom="portes"
      titre={
        <>
          Jusqu’où aider les gens <em>à bien choisir&nbsp;?</em>
        </>
      }
      intro="Prenons le sucre. À partir de quelle porte ça vous gêne ?"
    >
      <Trio
        cases={[
          {
            dessin: <Porte ouverture={68} />,
            nom: "On change les produits de place",
            texte: "Vous passez comme vous voulez.",
          },
          {
            dessin: <Porte ouverture={20} />,
            nom: "On ajoute une taxe",
            texte: "Vous passez encore, mais ça vous coûte.",
          },
          {
            dessin: <Porte ouverture={0} />,
            nom: "On interdit",
            texte: "Vous ne passez plus.",
          },
        ]}
      />
    </Schema>
  );
}

/* --- Le pouvoir des récits : ce qui manque ------------------------------------- */

/** Un carré dont un coin s'est détaché. `x` et `y` valent 0 ou 1. */
function CoinManquant({ x, y }: { x: 0 | 1; y: 0 | 1 }) {
  return (
    <Dessin l={210} h={210}>
      <rect x={22} y={22} width={168} height={168} fill={PRUNE} />
      <rect x={20 + x * 86} y={20 + y * 86} width={86} height={86} fill="var(--blanc)" />
      <rect x={x ? 122 : 6} y={y ? 122 : 6} width={84} height={84} fill={LILAS} />
    </Dessin>
  );
}

export function SchemaRecits() {
  return (
    <Schema
      nom="recits"
      titre={
        <>
          Trois récits, <em>et ce qui leur manque</em>
        </>
      }
    >
      <Trio
        cases={[
          {
            dessin: <CoinManquant x={1} y={0} />,
            nom: "Préserver la planète",
            texte: (
              <>
                On y voit une contrainte, un sacrifice. <b>Il manque</b> l’occasion de mieux vivre.
              </>
            ),
          },
          {
            dessin: <CoinManquant x={1} y={1} />,
            nom: "La technologie comme solution miracle",
            texte: (
              <>
                C’est naïf et peu réaliste. <b>Il manque</b> les solutions sociales et politiques.
              </>
            ),
          },
          {
            dessin: <CoinManquant x={0} y={1} />,
            nom: "La responsabilité individuelle",
            texte: (
              <>
                On culpabilise, on montre du doigt. <b>Il manque</b> la coopération et la
                solidarité.
              </>
            ),
          },
        ]}
      />
    </Schema>
  );
}

/* --- 5 exemples dans la mode : l'ordre ------------------------------------------ */

const ORDRES = [
  {
    qui: "Beaucoup de marques",
    etapes: [
      ["On produit", "douze collections par an"],
      ["On stocke", "en espérant que ça parte"],
      ["On pousse à acheter", "avec des soldes"],
    ],
  },
  {
    qui: "Asphalte",
    etapes: [
      ["On demande", "un questionnaire en ligne"],
      ["On vend", "des commandes ouvertes quelques jours"],
      ["On produit", "seulement ce qui a été acheté"],
    ],
  },
];

export function SchemaOrdre() {
  return (
    <Schema
      nom="ordre"
      titre={
        <>
          Produire en dernier, <em>ça change tout</em>
        </>
      }
    >
      {ORDRES.map(({ qui, etapes }) => (
        <div key={qui} className="scp-suite">
          <p className="scp-nom">{qui}</p>
          <ol>
            {etapes.map(([quoi, detail]) => (
              <li key={quoi} className={quoi === "On produit" ? "scp-produit" : undefined}>
                <p className="scp-nom">{quoi}</p>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </Schema>
  );
}

/* --- Choisir une agence engagée : les réponses ------------------------------------ */

const REPONSES = [
  [
    "« Quels sont vos engagements en interne ? »",
    "Un bilan carbone, des actions au bureau, une politique de diversité.",
    "« On trie le papier. »",
  ],
  [
    "« Comment réduisez-vous l'impact d'une campagne ? »",
    "Un exemple précis : moins d'impressions, un hébergeur vert.",
    "Une réponse évasive, sans exemple.",
  ],
  [
    "« Et votre propre impact ? »",
    "Ce qui reste à améliorer, avec des chiffres.",
    "« Chez nous, c'est 100 % green. »",
  ],
];

export function SchemaReponses() {
  return (
    <Schema
      nom="reponses"
      titre={
        <>
          Écoutez <em>ce qu’on vous répond</em>
        </>
      }
    >
      <div className="scp-entete">
        <p className="scp-nom">Une réponse pleine</p>
        <p className="scp-nom">Une réponse creuse</p>
      </div>
      <ul className="scp-echanges">
        {REPONSES.map(([question, pleine, creuse]) => (
          <li key={question}>
            <p>{typo(question)}</p>
            <div>
              <p className="scp-pleine">{typo(pleine)}</p>
              <p className="scp-creuse">{typo(creuse)}</p>
            </div>
          </li>
        ))}
      </ul>
    </Schema>
  );
}

/* --- 30 idées de brand content : une idée, trois formats --------------------------- */

/** Des lignes de texte, la dernière plus courte. */
function Lignes({ x, y, l, n }: { x: number; y: number; l: number; n: number }) {
  return Array.from({ length: n }, (_, i) => (
    <rect key={i} x={x} y={y + i * 13} width={i < n - 1 ? l : l * 0.6} height={4} fill={PRUNE} />
  ));
}

export function SchemaIdee() {
  return (
    <Schema
      nom="idee"
      titre={
        <>
          Une idée, <em>trois formats</em>
        </>
      }
    >
      <ul className="scp-formats">
        <li>
          <Dessin l={200} h={200}>
            <circle cx={100} cy={100} r={98} fill={PRUNE} />
          </Dessin>
          <div>
            <p className="scp-nom">Une idée</p>
            <p>Entretenir ses vêtements en fibres naturelles</p>
          </div>
        </li>
        <li>
          <Dessin l={240} h={190}>
            <rect width={240} height={190} fill={BRUME} />
            <circle cx={66} cy={92} r={46} fill={PRUNE} />
            <Lignes x={132} y={58} l={84} n={6} />
          </Dessin>
          <p>Un article de blog</p>
        </li>
        <li>
          <Dessin l={160} h={240}>
            <rect width={160} height={240} fill={LILAS} />
            <circle cx={80} cy={152} r={64} fill={PRUNE} />
            <Lignes x={24} y={28} l={112} n={3} />
          </Dessin>
          <p>Un visuel Pinterest</p>
        </li>
        <li>
          <Dessin l={135} h={240}>
            <rect width={135} height={240} fill={BEURRE} />
            <circle cx={68} cy={232} r={96} fill={PRUNE} />
            <Lignes x={20} y={40} l={95} n={3} />
            <rect x={20} y={92} width={44} height={24} rx={6} fill="var(--blanc)" />
            <rect x={71} y={92} width={44} height={24} rx={6} fill="var(--blanc)" />
          </Dessin>
          <p>Une story à laquelle on répond</p>
        </li>
      </ul>
    </Schema>
  );
}

/* --- Prix d'une campagne : qui fait quoi --------------------------------------- */

const PARTAGE_ETAPES = ["Plan", "Supports", "Relances", "Validation"];
const PARTAGE = [
  { nom: "Votre équipe seule", vous: [1, 1, 1, 1], prix: "Pas de prestation à payer" },
  { nom: "Des freelances", vous: [1, 0, 1, 1], prix: "Environ 400 € par jour" },
  { nom: "Une seule personne", vous: [0, 0, 0, 1], prix: "Dès 3 500 € HT chez moi" },
  { nom: "Une agence", vous: [0, 0, 0, 1], prix: "15 000 € de budget médian" },
];

export function SchemaPartage() {
  return (
    <Schema
      nom="partage"
      titre={
        <>
          Qui fait quoi, <em>et pour combien&nbsp;?</em>
        </>
      }
      intro="Plus il y a de ronds « vous », plus il vous faut du temps."
    >
      <ul className="scp-partage">
        {PARTAGE.map((l) => (
          <li key={l.nom}>
            <div>
              <p className="scp-nom">{l.nom}</p>
              <p className="scp-petit">{typo(l.prix)}</p>
            </div>
            <ul>
              {PARTAGE_ETAPES.map((e, i) => (
                <li key={e}>
                  <span className={l.vous[i] ? "scp-vous" : "scp-paye"}>
                    {l.vous[i] ? "vous" : "payé"}
                  </span>
                  <p>{e}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Schema>
  );
}

/* --- Prix d'une campagne : le calcul --------------------------------------------- */

export function SchemaCalcul() {
  return (
    <Schema
      nom="calcul"
      titre={
        <>
          De votre objectif <em>aux personnes à toucher</em>
        </>
      }
    >
      <ol className="scp-calcul">
        <li>
          <p>{typo("6 000 €")}</p>
          <p className="scp-petit">l’objectif de la campagne</p>
        </li>
        <li>
          <p>{typo("150 dons")}</p>
          <p className="scp-petit">{typo("si chaque don fait 40 €")}</p>
        </li>
        <li>
          <p>{typo("15 000 visites")}</p>
          <p className="scp-petit">si une visite sur cent donne</p>
        </li>
      </ol>
      <Dessin l={1000} h={196}>
        {Array.from({ length: 100 }, (_, i) => (
          <circle
            key={i}
            cx={20 + (i % 25) * 40}
            cy={20 + Math.floor(i / 25) * 52}
            r={15}
            fill={i === 62 ? PRUNE : LILAS}
          />
        ))}
      </Dessin>
      <p className="scp-condition">
        {typo(
          "Cent visites, un don. C’est un exemple inventé : remplacez ces chiffres par les vôtres.",
        )}
      </p>
    </Schema>
  );
}

/* --- Choisir une agence : les étapes ------------------------------------------------ */

const PARCOURS = [
  { nom: "Se mettre d’accord", texte: "Un objectif, un budget, une personne qui décide" },
  { nom: "Contacter trois à cinq agences", texte: "Le même message pour toutes" },
  { nom: "Les rencontrer", texte: "Les mêmes six questions à chaque rendez-vous" },
  { nom: "Faire voter", texte: "Un devis que tout le bureau comprend" },
  {
    nom: "Signer",
    texte: "Un contrat relu : droits, accès, données, attestation, fin de mission",
  },
];

export function SchemaParcours() {
  return (
    <Schema
      nom="parcours"
      titre={
        <>
          Choisir une agence, <em>étape par étape</em>
        </>
      }
    >
      <ol className="scp-parcours">
        {PARCOURS.map((e, i) => (
          <li key={e.nom}>
            <span aria-hidden="true">{i + 1}</span>
            <div>
              <p className="scp-nom">{e.nom}</p>
              <p className="scp-petit">{typo(e.texte)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Schema>
  );
}

/* --- Choisir une agence : qui répond ------------------------------------------------- */

const VOIX = ["bureau", "trésorerie", "bénévole", "équipe"];

function Rond({
  x,
  y,
  r,
  fond,
  encre = PRUNE,
  children,
}: {
  x: number;
  y: number;
  r: number;
  fond: string;
  encre?: string;
  children: string;
}) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={fond} />
      <text x={x} y={y + 5} textAnchor="middle" fill={encre}>
        {children}
      </text>
    </>
  );
}

function Voix({ relais = false }: { relais?: boolean }) {
  const arrivee = relais ? 184 : 314;
  return (
    <Dessin l={360} h={326}>
      {VOIX.map((v, i) => (
        <line
          key={v}
          x1={40}
          y1={40 + i * 82}
          x2={arrivee}
          y2={163}
          stroke={MAUVE}
          strokeWidth={2}
        />
      ))}
      {relais && <line x1={184} y1={163} x2={314} y2={163} stroke={PRUNE} strokeWidth={4} />}
      {VOIX.map((v, i) => (
        <Rond key={v} x={40} y={40 + i * 82} r={38} fond={LILAS}>
          {v}
        </Rond>
      ))}
      {relais && (
        <Rond x={184} y={163} r={49} fond={PRUNE} encre="var(--blanc)">
          une personne
        </Rond>
      )}
      <Rond x={314} y={163} r={44} fond={BEURRE}>
        l’agence
      </Rond>
    </Dessin>
  );
}

export function SchemaInterlocuteur() {
  return (
    <Schema
      nom="interlocuteur"
      titre={
        <>
          Qui répond <em>à l’agence&nbsp;?</em>
        </>
      }
    >
      <ul className="scp-voix">
        <li>
          <p className="scp-nom">Quand tout le monde répond</p>
          <p className="scp-petit">
            L’agence reçoit quatre avis, et parfois quatre avis différents.
          </p>
          <Voix />
        </li>
        <li>
          <p className="scp-nom">Quand une personne répond</p>
          <p className="scp-petit">Vous en parlez entre vous, puis elle donne une seule réponse.</p>
          <Voix relais />
        </li>
      </ul>
    </Schema>
  );
}

/* --- Choisir une agence : les exemples d'une même association inventée ----------------- */

const MAIL = [
  [
    "Nous sommes ",
    "Deux Roues et Demie",
    ", à ",
    "Sainte-Rustine",
    ". Nous ",
    "réparons des vélos avec leurs propriétaires",
    ".",
  ],
  [
    "Nous cherchons une agence pour ",
    "trouver 80 nouvelles adhésions",
    ", avant le ",
    "1er\u00a0septembre",
    ".",
  ],
  ["Nous voulons toucher ", "les gens du coin qui ont un vélo cassé au garage", "."],
  ["Nous avons déjà ", "300 adresses email, des photos et quatre bénévoles le mercredi", "."],
  ["Notre budget est de ", "4 500 à 5 500 €", ", TTC."],
  [
    "",
    "Camille Petit",
    " suit le projet. Le conseil d’administration décide le ",
    "12\u00a0mars",
    ".",
  ],
  ["Est-ce que cette mission est pour vous ? Si oui, comment vous y prendriez-vous ?"],
];

export function SchemaBrief() {
  return (
    <Schema
      nom="brief"
      titre={
        <>
          Le même message, <em>une fois rempli</em>
        </>
      }
      intro="L’association est inventée. En jaune, ce qu’elle a complété."
    >
      <div className="scp-mail">
        <p>{typo("Objet : 80 adhésions avant septembre")}</p>
        <div>
          <p>Bonjour,</p>
          {MAIL.map((ligne) => (
            <p key={ligne.join("")}>
              {ligne.map((t, i) => (i % 2 ? <mark key={t}>{typo(t)}</mark> : typo(t)))}
            </p>
          ))}
        </div>
      </div>
    </Schema>
  );
}

const CANAUX = [
  { nom: "Ses emails", combien: 300 },
  { nom: "Le marché du samedi", combien: 400 },
  { nom: "Les associations amies", combien: 500 },
  { nom: "Il manque", combien: 400 },
];

export function SchemaManque() {
  return (
    <Schema
      nom="manque"
      titre={
        <>
          Est-ce qu’il manque <em>du monde&nbsp;?</em>
        </>
      }
      intro="Notre association inventée veut 80 adhésions. Si une personne sur vingt adhère, elle doit en toucher 1 600."
    >
      <ul className="scp-canaux">
        {CANAUX.map((c) => (
          <li
            key={c.nom}
            style={{ flexGrow: c.combien, "--part": `${c.combien / 5}%` } as CSSProperties}
          >
            <span aria-hidden="true" />
            <p className="scp-nom">{c.combien}</p>
            <p className="scp-petit">{c.nom}</p>
          </li>
        ))}
      </ul>
      <p className="scp-condition">
        {typo(
          "Il manque 400 personnes : on ajoute un canal, ou on baisse l’objectif. Ces chiffres sont inventés, mettez les vôtres.",
        )}
      </p>
    </Schema>
  );
}

export function SchemaAffiches() {
  return (
    <Schema
      nom="affiches"
      titre={
        <>
          La même affiche, <em>avec un autre message</em>
        </>
      }
      intro="Deux affiches inventées, pour la même association de réparation de vélos."
    >
      <ul className="scp-affiches">
        <li>
          <div>
            <p>Nous avons besoin de vous&nbsp;!</p>
            <p>Adhérez à l’association.</p>
          </div>
          <p className="scp-petit">Elle parle de ce qui manque à l’association.</p>
        </li>
        <li>
          <div>
            <p>
              Votre vélo dort au garage&nbsp;? <em>On le répare avec vous.</em>
            </p>
            <Dessin l={300} h={170}>
              <g
                fill="none"
                stroke={PRUNE}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx={68} cy={112} r={50} />
                <circle cx={232} cy={112} r={50} />
                <path d="M68 112 L112 48 L202 48 L142 112 Z M142 112 L104 30 M232 112 L196 22 L222 18 M88 28 H120" />
              </g>
            </Dessin>
            <p>Adhérez, et venez mercredi après-midi.</p>
          </div>
          <p className="scp-petit">Elle dit ce que la personne va pouvoir faire.</p>
        </li>
      </ul>
    </Schema>
  );
}

export function SchemaLigneDevis() {
  return (
    <Schema
      nom="ligne-devis"
      titre={
        <>
          Une ligne de devis, <em>floue ou claire</em>
        </>
      }
      intro="La première est inventée. La deuxième vient de mon exemple de devis."
    >
      <ul className="scp-devis">
        <li>
          <div>
            <p className="scp-nom">Communication digitale</p>
            <p>Forfait</p>
            <p>{typo("1 500 €")}</p>
          </div>
          <p className="scp-petit">
            {typo("Combien de supports ? Qui les écrit ? Le prix est-il HT ou TTC ?")}
          </p>
        </li>
        <li>
          <div>
            <p className="scp-nom">Les emails et les supports</p>
            <ul>
              <li>La mise en place de votre outil d’emailing</li>
              <li>Trois newsletters de campagne</li>
              <li>Un bandeau à glisser dans vos emails</li>
              <li>Un flyer avec un QR code</li>
              <li>Un visuel à projeter pendant vos événements</li>
            </ul>
            <p>{typo("550 € HT, soit 660 € TTC")}</p>
          </div>
          <p className="scp-petit">Tout le bureau peut dire ce que l’agence va faire.</p>
        </li>
      </ul>
    </Schema>
  );
}

/** Identifiant court (celui d'emplacements.json) → composant. */
export const SCHEMAS_EN_PLUS = {
  message: SchemaMessage,
  jours: SchemaJours,
  question: SchemaQuestion,
  perles: SchemaPerles,
  flacon: SchemaFlacon,
  portes: SchemaPortes,
  recits: SchemaRecits,
  ordre: SchemaOrdre,
  reponses: SchemaReponses,
  idee: SchemaIdee,
  partage: SchemaPartage,
  calcul: SchemaCalcul,
  parcours: SchemaParcours,
  interlocuteur: SchemaInterlocuteur,
  brief: SchemaBrief,
  manque: SchemaManque,
  affiches: SchemaAffiches,
  "ligne-devis": SchemaLigneDevis,
} satisfies Record<string, ComponentType>;

export type SchemaEnPlusId = keyof typeof SCHEMAS_EN_PLUS;
