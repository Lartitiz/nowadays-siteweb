import { useState, type ReactNode } from "react";
import { typo } from "@/components/da-2026/Briques";

// Les schémas qui remplacent les anciennes images des articles « Vocabulaire marketing »,
// « Communication d'influence » et « Relations presse », validés par Laetitia le 29/12/2026.
// Styles : schemas-en-plus.css (base .scp) puis schemas-articles.css (préfixe .sca-).
//
// Tout se lit sans JavaScript : les mots à traduire et la foule sont de vraies cases,
// réglées en CSS. React ne sert qu'aux phrases qui changent avec un compte.

const PRUNE = "var(--prune)";
const LILAS = "var(--lilas)";
const MAUVE = "#b79fe8";

function Schema({ nom, titre, children }: { nom: string; titre: ReactNode; children: ReactNode }) {
  return (
    <figure className={`scp sca--${nom}`}>
      <figcaption className="scp-titre">{titre}</figcaption>
      {children}
    </figure>
  );
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function Rond({ x, y, r, c = PRUNE }: { x: number; y: number; r: number; c?: string }) {
  return <circle cx={r1(x)} cy={r1(y)} r={r} fill={c} />;
}

/** Le second de deux ronds qui se rencontrent : on voit le premier au travers. */
function RondVide({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={LILAS} style={{ mixBlendMode: "multiply" }} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={PRUNE} strokeWidth={2.5} />
    </>
  );
}

function Dessin({ vue = "0 0 200 200", children }: { vue?: string; children: ReactNode }) {
  return (
    <svg viewBox={vue} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const suite = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Des ronds posés sur un cercle. */
function Ronde({
  n,
  rayon,
  r,
  decalage = 0,
  c = MAUVE,
}: {
  n: number;
  rayon: number;
  r: number;
  decalage?: number;
  c?: string;
}) {
  return suite(n).map((i) => {
    const a = (2 * Math.PI * i) / n + decalage;
    return <Rond key={i} x={100 + rayon * Math.cos(a)} y={100 + rayon * Math.sin(a)} r={r} c={c} />;
  });
}

type Case = { dessin: ReactNode; date?: ReactNode; nom: string; texte: string };

function Cases({ cases, classe }: { cases: Case[]; classe: string }) {
  return (
    <ul className={classe}>
      {cases.map((c) => (
        <li key={c.nom}>
          <Dessin>{c.dessin}</Dessin>
          <div>
            {c.date && <p className="scp-petit">{c.date}</p>}
            <p className="scp-nom">{typo(c.nom)}</p>
            <p className="scp-petit">{typo(c.texte)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* --- Vocabulaire marketing : la frise ------------------------------------------ */

const EPOQUES = [
  {
    mot: "commander",
    date: "1920",
    nom: "L’entreprise-soldat",
    texte: "L’univers industriel se structure comme une armée.",
  },
  {
    mot: "conquérir",
    date: "1950-1960",
    nom: "La guerre économique",
    texte: "Le marketing moderne se développe dans le sillage du capitalisme d’après-guerre.",
  },
  {
    mot: "écraser",
    date: "1970",
    nom: "L’essor des stratégies concurrentielles",
    texte:
      "C’est l’âge d’or de la compétition frontale : l’entreprise doit « écraser la concurrence ».",
  },
  {
    mot: "cibler",
    date: "1990-2000",
    nom: "Le ciblage devient une obsession",
    texte:
      "Les CRM, les bases de données et le marketing « one\u2060-\u2060to\u2060-\u2060one » explosent.",
  },
  {
    mot: "douter",
    date: "2010",
    nom: "Les premières remises en question",
    texte:
      "On commence à parler de marketing éthique, de slow marketing, de communication non violente.",
  },
  {
    mot: "cultiver",
    date: "Aujourd’hui",
    nom: "Un marketing vivant et responsable",
    texte:
      "On cultive, on collabore, on co-crée. L’éthique, l’impact et le consentement deviennent des piliers.",
  },
];

export function SchemaFrise() {
  return (
    <Schema
      nom="frise"
      titre={
        <>
          De la guerre <em>au vivant</em>
        </>
      }
    >
      <ol className="sca-frise">
        {EPOQUES.map((e) => (
          <li key={e.mot}>
            <span className="sca-forme">{e.mot}</span>
            <div>
              <p className="scp-petit">{e.date}</p>
              <p className="scp-nom">{typo(e.nom)}</p>
              <p className="scp-petit">{typo(e.texte)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Schema>
  );
}

/* --- Vocabulaire marketing : les quatre familles --------------------------------- */

const FAMILLES = [
  {
    dessin: suite(8).map((k) => (
      <ellipse
        key={k}
        cx={100}
        cy={52}
        rx={19}
        ry={44}
        fill={k % 2 ? PRUNE : MAUVE}
        transform={`rotate(${k * 45} 100 100)`}
      />
    )),
    mots: "Cultiver sa clientèle",
    nom: "Nature et écologie",
    texte: "S’inspirer du vivant pour un monde durable.",
  },
  {
    dessin: (
      <>
        <Rond x={68} y={100} r={60} />
        <RondVide x={132} y={100} r={60} />
      </>
    ),
    mots: "Construire une relation de confiance",
    nom: "Relation et empathie",
    texte: "Privilégier une approche humaniste du marketing.",
  },
  {
    dessin: suite(9).map((k) => {
      const a = (2 * Math.PI * k) / 9 - Math.PI / 2;
      return (
        <Rond
          key={k}
          x={100 + 70 * Math.cos(a)}
          y={100 + 70 * Math.sin(a)}
          r={22}
          c={k % 3 ? PRUNE : MAUVE}
        />
      );
    }),
    mots: "Servir une communauté",
    nom: "Post-capitalisme et coopération",
    texte: "Placer la coopération et le partage au centre.",
  },
  {
    dessin: [
      [8, 5],
      [30, 12],
      [68, 22],
      [140, 46],
    ].map(([x, r]) => <Rond key={x} x={x} y={150 - r} r={r} />),
    mots: "Engagement progressif",
    nom: "Slow marketing",
    texte: "Prendre son temps pour attirer.",
  },
];

export function SchemaFamilles() {
  return (
    <Schema
      nom="familles"
      titre={
        <>
          Quatre familles de mots, <em>quatre façons de voir</em>
        </>
      }
    >
      <ul className="sca-familles">
        {FAMILLES.map((f) => (
          <li key={f.nom}>
            <Dessin>{f.dessin}</Dessin>
            <p className="scp-nom">
              <em>{typo(`« ${f.mots} »`)}</em>
            </p>
            <p className="sca-fort">{f.nom}</p>
            <p>{typo(f.texte)}</p>
          </li>
        ))}
      </ul>
    </Schema>
  );
}

/* --- Vocabulaire marketing : la phrase à traduire ---------------------------------- */

const PHRASE = [
  { avant: "On lance une ", guerre: "campagne", paix: "initiative", apres: "" },
  {
    avant: " pour ",
    guerre: "conquérir un marché",
    paix: "entrer sur un marché",
    apres: ",",
  },
  { avant: " ", guerre: "toucher une cible", paix: "atteindre un public", apres: "" },
  { avant: " et ", guerre: "écraser la concurrence", paix: "se démarquer", apres: "." },
];

export function SchemaPhrase() {
  const [paix, setPaix] = useState(PHRASE.map(() => false));
  const tout = paix.every(Boolean);
  return (
    <Schema
      nom="phrase"
      titre={
        <>
          Une phrase <em>à traduire</em>
        </>
      }
    >
      <div className="sca-jeu">
        <p className="sca-phrase">
          {PHRASE.map((m, i) => (
            <span key={m.guerre}>
              {m.avant}
              <span className="scp-lie">
                <label className="sca-mot">
                  <input
                    type="checkbox"
                    autoComplete="off"
                    checked={paix[i]}
                    onChange={() => setPaix(paix.map((v, j) => (j === i ? !v : v)))}
                  />
                  <span className="sca-guerre">{m.guerre}</span>
                  <em className="sca-paix">{m.paix}</em>
                </label>
                {m.apres}
              </span>
            </span>
          ))}
        </p>
        <p>Touchez un mot souligné pour le traduire.</p>
        <button
          type="button"
          className="sca-bouton"
          onClick={() => setPaix(PHRASE.map(() => !tout))}
        >
          {tout ? "Revenir à la guerre" : "Traduire toute la phrase"}
        </button>
      </div>
    </Schema>
  );
}

/* --- Communication d'influence : quatre mots ------------------------------------------ */

const MOTS: Case[] = [
  {
    dessin: (
      <>
        <Rond x={74} y={100} r={50} />
        <RondVide x={126} y={100} r={50} />
      </>
    ),
    nom: "La communication",
    texte:
      "Transmettre, mettre en commun. Comme elle exerce une action, elle est déjà une influence.",
  },
  {
    dessin: (
      <>
        <Rond x={60} y={100} r={34} />
        {[
          [112, 100],
          [106, 70],
          [106, 130],
          [140, 100],
          [134, 64],
          [134, 136],
          [168, 100],
          [162, 58],
          [162, 142],
        ].map(([x, y]) => (
          <Rond key={`${x}-${y}`} x={x} y={y} r={8} c={MAUVE} />
        ))}
      </>
    ),
    nom: "L’influence",
    texte: "Agir sur des décisions, faire changer des impressions ou des comportements.",
  },
  {
    dessin: (
      <>
        <Rond x={100} y={100} r={20} />
        <Ronde n={8} rayon={48} r={7} />
        <Ronde n={16} rayon={82} r={7} />
      </>
    ),
    nom: "La propagande",
    texte:
      "Propager une idéologie, une religion ou une doctrine. Le mot sert aujourd’hui à critiquer la communication politique.",
  },
  {
    dessin: (
      <>
        <Rond x={118} y={100} r={56} c={MAUVE} />
        <rect x={22} y={40} width={96} height={120} fill={PRUNE} />
      </>
    ),
    nom: "La manipulation",
    texte: "L’objectif est masqué, ou poursuivi à des fins négatives.",
  },
];

export function SchemaMots() {
  return (
    <Schema
      nom="mots"
      titre={
        <>
          Quatre mots <em>qu’on mélange</em>
        </>
      }
    >
      <Cases cases={MOTS} classe="sca-cases sca-deux" />
    </Schema>
  );
}

/* --- Communication d'influence : la foule ------------------------------------------------ */

const AUTRES = [
  {
    nom: "Le lobbying",
    texte:
      "Un groupe défend ses intérêts auprès des décideurs politiques, pour influencer des lois et des normes à son avantage.",
  },
  {
    nom: "Les relations publiques",
    texte: "Une organisation soigne ses liens avec ses publics.",
  },
  {
    nom: "Le ghostwriting",
    texte: "On fait écrire ses contenus par d’autres, sans les citer.",
  },
];

export function SchemaFoule() {
  return (
    <Schema
      nom="foule"
      titre={
        <>
          Combien de personnes <em>dans cette foule&nbsp;?</em>
        </>
      }
    >
      <div className="sca-foule">
        <Dessin vue="0 0 244 148">
          {suite(60).map((k) => (
            <circle
              key={k}
              cx={14 + (k % 10) * 24}
              cy={14 + Math.floor(k / 10) * 24}
              r={9.5}
              className={k === 33 ? "sca-vrai" : "sca-faux"}
            />
          ))}
        </Dessin>
        <label className="sca-bouton">
          <input type="checkbox" autoComplete="off" />
          <span className="scp-aller">Regarder de plus près</span>
          <span className="scp-retour">Revoir la foule</span>
        </label>
        <p className="sca-reponse">
          {typo(
            "Une seule. Les autres sont inventées : c’est l’astroturfing, donner l’impression d’un phénomène de masse créé de toutes pièces.",
          )}
        </p>
      </div>
      <ul className="sca-trio">
        {AUTRES.map((a) => (
          <li key={a.nom}>
            <p className="scp-nom">{a.nom}</p>
            <p className="scp-petit">{typo(a.texte)}</p>
          </li>
        ))}
      </ul>
    </Schema>
  );
}

/* --- Communication d'influence : l'histoire ------------------------------------------------ */

const PERSONNES = [
  [40, 50, 14],
  [100, 30, 9],
  [160, 55, 12],
  [60, 110, 10],
  [120, 95, 16],
  [172, 120, 9],
  [35, 165, 11],
  [95, 165, 9],
  [150, 172, 13],
];
const LIENS = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 4],
  [3, 4],
  [4, 5],
  [2, 5],
  [3, 6],
  [3, 7],
  [4, 7],
  [7, 8],
  [5, 8],
  [6, 7],
  [2, 4],
];

const HISTOIRE: Case[] = [
  {
    dessin: (
      <>
        <Rond x={100} y={158} r={16} />
        {[1, 2, 3, 4, 5].map((k) => {
          const a = (Math.PI * k) / 6;
          return (
            <Rond key={k} x={100 + 72 * Math.cos(a)} y={150 - 72 * Math.sin(a)} r={10} c={MAUVE} />
          );
        })}
      </>
    ),
    date: (
      <>
        IV<sup>e</sup> siècle av. J.-C.
      </>
    ),
    nom: "Une personne parle, on l’écoute",
    texte: "Avec Aristote, la rhétorique devient l’art de persuader.",
  },
  {
    dessin: (
      <>
        <Rond x={100} y={34} r={16} />
        {[2, 3, 4].flatMap((n) =>
          suite(n).map((k) => (
            <Rond
              key={`${n}-${k}`}
              x={100 + (k - (n - 1) / 2) * 30}
              y={28 + 36 * n}
              r={9}
              c={MAUVE}
            />
          )),
        )}
      </>
    ),
    date: (
      <>
        XVII<sup>e</sup> siècle
      </>
    ),
    nom: "Le message se propage",
    texte: "Le Vatican crée une organisation pour propager la foi catholique.",
  },
  {
    dessin: (
      <>
        <Rond x={30} y={100} r={18} />
        {suite(20).map((k) => (
          <Rond key={k} x={74 + (k % 4) * 28} y={44 + Math.floor(k / 4) * 28} r={9} c={MAUVE} />
        ))}
      </>
    ),
    date: "Vers 1900",
    nom: "Un seul message pour la foule",
    texte: "Naissance des sciences sociales et des médias de masse. La propagande est théorisée.",
  },
  {
    dessin: suite(25).map((k) => (
      <rect
        key={k}
        x={28 + (k % 5) * 30}
        y={28 + Math.floor(k / 5) * 30}
        width={20}
        height={20}
        fill={PRUNE}
      />
    )),
    date: "Années 1930 et 1940",
    nom: "Tout le monde au pas",
    texte:
      "Des régimes totalitaires mettent la propagande en pratique. Le mot « influence » en garde un sens négatif.",
  },
  {
    dessin: (
      <>
        {LIENS.map(([a, b]) => (
          <path
            key={`${a}-${b}`}
            d={`M${PERSONNES[a][0]} ${PERSONNES[a][1]}L${PERSONNES[b][0]} ${PERSONNES[b][1]}`}
            stroke={PRUNE}
            strokeWidth={1.5}
          />
        ))}
        {PERSONNES.map(([x, y, r], i) => (
          <Rond key={x} x={x} y={y} r={r} c={i % 2 ? PRUNE : MAUVE} />
        ))}
      </>
    ),
    date: "Depuis 2000",
    nom: "Tout le monde parle",
    texte: "Internet et les réseaux sociaux créent une multitude de petits pouvoirs.",
  },
];

export function SchemaHistoire() {
  return (
    <Schema
      nom="histoire"
      titre={
        <>
          D’une voix <em>à des milliers</em>
        </>
      }
    >
      <Cases cases={HISTOIRE} classe="sca-cases sca-histoire" />
    </Schema>
  );
}

/* --- Communication d'influence : l'intelligence économique ------------------------------------ */

const EPARPILLES = [
  [76, 112],
  [114, 50],
  [67, 29],
  [39, 53],
  [81, 147],
  [182, 25],
  [135, 142],
  [40, 142],
  [34, 116],
  [176, 114],
  [104, 78],
  [150, 71],
  [156, 27],
  [55, 166],
  [131, 91],
  [182, 144],
];

const INTELLIGENCE: Case[] = [
  {
    dessin: EPARPILLES.map(([x, y], k) => (
      <Rond key={`${x}-${y}`} x={x} y={y} r={9} c={k % 3 ? PRUNE : MAUVE} />
    )),
    nom: "Collecter",
    texte: "Repérer l’information stratégique : c’est la veille.",
  },
  {
    dessin: (
      <>
        <rect
          x={30}
          y={30}
          width={140}
          height={140}
          rx={6}
          fill="none"
          stroke={PRUNE}
          strokeWidth={2.5}
        />
        {suite(16).map((k) => {
          const j = Math.floor(k / 4);
          return (
            <Rond key={k} x={58 + (k % 4) * 28} y={58 + j * 28} r={9} c={j % 2 ? PRUNE : MAUVE} />
          );
        })}
      </>
    ),
    nom: "Traiter et protéger",
    texte: "Trier ce qu’on a trouvé, sans laisser voir ses informations sensibles.",
  },
  {
    dessin: (
      <>
        <Rond x={100} y={100} r={26} />
        <Ronde n={12} rayon={54} r={9} />
        <Ronde n={12} rayon={84} r={6} decalage={0.26} />
      </>
    ),
    nom: "Diffuser",
    texte: "Partager une information utile aux acteurs économiques : c’est là qu’on influence.",
  },
];

export function SchemaIntelligence() {
  return (
    <Schema
      nom="intelligence"
      titre={
        <>
          L’intelligence économique, <em>en trois gestes</em>
        </>
      }
    >
      <Cases cases={INTELLIGENCE} classe="sca-cases sca-trois" />
    </Schema>
  );
}

/* --- Relations presse : le communiqué ---------------------------------------------------------- */

const OCCASIONS = [
  "Un lancement de produit",
  "Un événement",
  "Un changement de direction",
  "Une innovation",
  "Une levée de fonds, une fusion ou une acquisition",
  "L’annonce d’un partenariat",
];

export function SchemaCommunique() {
  const [choix, setChoix] = useState<string | null>(null);
  return (
    <Schema
      nom="communique"
      titre={
        <>
          Que raconter dans un <em>communiqué&nbsp;?</em>
        </>
      }
    >
      <div className="sca-communique">
        <ul className={choix ? "sca-choisi" : undefined}>
          {OCCASIONS.map((o) => (
            <li key={o}>
              <button
                type="button"
                aria-pressed={choix === o}
                onClick={() => setChoix(choix === o ? null : o)}
              >
                {o}
              </button>
            </li>
          ))}
        </ul>
        <div className="sca-feuille" aria-live="polite">
          <p>Communiqué de presse</p>
          <p className="sca-une">
            {choix ?? (
              <>
                Une seule information <em>à la fois</em>
              </>
            )}
          </p>
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </Schema>
  );
}

/* --- Relations presse : se rapprocher d'un·e journaliste ------------------------------------------- */

const ETAPES = [
  {
    ecart: 118,
    nom: "Préparez vos outils",
    texte: "Communiqué, dossier de presse, photos et vidéos.",
  },
  {
    ecart: 104,
    nom: "Créez une page « Presse » sur votre site",
    texte: "Avec un lien pour tout télécharger.",
  },
  {
    ecart: 90,
    nom: "Lisez les médias que vous visez",
    texte: "Leurs titres, leurs sujets, leur façon d’en parler.",
  },
  {
    ecart: 76,
    nom: "Listez vos idées d’angles",
    texte: "Partez de leurs sujets, et adaptez-les à votre marque.",
  },
  { ecart: 62, nom: "Ajoutez les journalistes sur LinkedIn" },
  { ecart: 51, nom: "Commentez et partagez leurs publications" },
  { ecart: 42, nom: "Envoyez un message privé", texte: "Pour entrer en contact." },
  { ecart: 28, nom: "Entretenez la relation" },
];

export function SchemaJournaliste() {
  return (
    <Schema
      nom="journaliste"
      titre={
        <>
          Se rapprocher <em>d’un·e journaliste</em>
        </>
      }
    >
      <p className="sca-legende">
        <span>
          <i className="sca-plein" />
          Vous
        </span>
        <span>
          <i className="sca-vide" />
          Le ou la journaliste
        </span>
      </p>
      <ol className="sca-etapes">
        {ETAPES.map((e, i) => (
          <li key={e.nom}>
            <Dessin vue="0 12 200 56">
              <Rond x={100 - e.ecart * 0.62} y={40} r={26} />
              <RondVide x={r1(100 + e.ecart * 0.62)} y={40} r={26} />
            </Dessin>
            <div>
              <p className="scp-nom">
                {i + 1}. {typo(e.nom)}
              </p>
              {e.texte && <p className="scp-petit">{typo(e.texte)}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Schema>
  );
}

/* --- Relations presse : avec qui s'associer ----------------------------------------------------------- */

const PARTENAIRES = [
  ["Journalistes"],
  ["Marques"],
  ["Associations"],
  ["Distributeurs"],
  ["Client·es"],
  ["Leaders", "d’opinion"],
  ["Équipe"],
];

export function SchemaPartenaires() {
  return (
    <Schema
      nom="partenaires"
      titre={
        <>
          Avec qui <em>s’associer</em>
        </>
      }
    >
      <svg
        className="sca-partenaires"
        viewBox="0 0 360 360"
        role="img"
        aria-label={`Autour de vous : ${PARTENAIRES.map((p) => p.join(" ")).join(", ")}`}
      >
        <Rond x={180} y={180} r={58} />
        <text x={180} y={190} fill="var(--blanc)" fontSize={34} fontStyle="italic">
          vous
        </text>
        {PARTENAIRES.map((lignes, k) => {
          const a = (2 * Math.PI * k) / 7 - Math.PI / 2;
          const x = r1(180 + 124 * Math.cos(a));
          const y = r1(180 + 124 * Math.sin(a));
          return (
            <g key={lignes[0]}>
              <circle
                cx={x}
                cy={y}
                r={52}
                fill={k % 2 ? "var(--brume)" : LILAS}
                style={{ mixBlendMode: "multiply" }}
              />
              {lignes.map((l, j) => (
                <text
                  key={l}
                  x={x}
                  y={r1(y + 6 + (j - (lignes.length - 1) / 2) * 19)}
                  fill={PRUNE}
                  fontSize={19}
                >
                  {l}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    </Schema>
  );
}

/* --- Relations presse : avant d'écrire à une personne influente -------------------------------------------- */

const CRITERES = [
  "La qualité de ses contenus",
  "Son audience",
  "Son taux d’engagement",
  "Votre budget",
  "Ses autres collaborations",
  "Sa localisation",
  "Son nombre d’abonné·es et sa portée",
  "Sa ligne éditoriale",
];
const NOMBRES = ["Zéro", "Une", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit"];

export function SchemaCriteres() {
  const [vus, setVus] = useState<string[]>([]);
  const reste = CRITERES.length - vus.length;
  return (
    <Schema
      nom="criteres"
      titre={
        <>
          Avant d’écrire à <em>une personne influente</em>
        </>
      }
    >
      <div className="sca-criteres">
        <fieldset>
          <legend>{typo("Qu’avez-vous déjà regardé ?")}</legend>
          {CRITERES.map((c) => (
            <label key={c}>
              <input
                type="checkbox"
                autoComplete="off"
                checked={vus.includes(c)}
                onChange={() => setVus(vus.includes(c) ? vus.filter((v) => v !== c) : [...vus, c])}
              />
              {c}
            </label>
          ))}
        </fieldset>
        <p className="sca-compte" aria-live="polite">
          {reste === 0
            ? typo("Vous savez à qui vous parlez : vous pouvez lui écrire.")
            : reste === 1
              ? "Encore une chose à regarder avant d’écrire."
              : `${NOMBRES[reste]} choses à regarder avant d’écrire.`}
        </p>
      </div>
    </Schema>
  );
}

/** Identifiant court (celui des fichiers de src/content/articles) → composant. */
export const SCHEMAS_ARTICLES = {
  frise: SchemaFrise,
  familles: SchemaFamilles,
  phrase: SchemaPhrase,
  mots: SchemaMots,
  foule: SchemaFoule,
  histoire: SchemaHistoire,
  intelligence: SchemaIntelligence,
  communique: SchemaCommunique,
  journaliste: SchemaJournaliste,
  partenaires: SchemaPartenaires,
  criteres: SchemaCriteres,
};

export type SchemaArticleId = keyof typeof SCHEMAS_ARTICLES;
