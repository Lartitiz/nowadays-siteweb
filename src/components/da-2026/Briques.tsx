import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { CALENDLY_URL } from "@/lib/links";

// Les briques communes aux pages intérieures. Leurs styles sont dans
// src/styles/da-2026/pages.css, chargée pour tout le site.

export type Fond = "blanc" | "lilas" | "beurre" | "rose" | "brume" | "prune";

const cx = (...c: Array<string | false | undefined>) => c.filter(Boolean).join(" ");

/** Apostrophes courbes, espaces insécables devant la ponctuation double et dans les nombres. */
export const typo = (texte: string) =>
  texte
    .replace(/'/g, "’")
    .replace(/ +(?=[?!:;»€%])/g, "\u00a0")
    .replace(/(?<=«) /g, "\u00a0")
    .replace(/(?<=\d) (?=\d{3})/g, "\u00a0");

/** Le titre, avec ses mots en italique. */
export function avecAccent(titre: string, accent?: string) {
  const [avant, apres] = accent ? titre.split(typo(accent)) : [titre];
  if (!accent || apres === undefined) return titre;
  return (
    <>
      {avant}
      <em>{typo(accent)}</em>
      {apres}
    </>
  );
}

/** Haut de page : grand titre centré sur un aplat, dont l'en-tête du site prend la couleur. */
export function Tete({
  fond = "blanc",
  long = false,
  retour,
  titre,
  chapo,
  children,
}: {
  fond?: "blanc" | "lilas" | "beurre" | "rose";
  /** Pour un titre de plus d'une dizaine de mots. */
  long?: boolean;
  retour?: ReactNode;
  titre: ReactNode;
  chapo?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className={cx("tete", long && "long")} data-fond={fond}>
      {retour}
      <h1>{titre}</h1>
      {chapo && <p className="chapo">{typeof chapo === "string" ? typo(chapo) : chapo}</p>}
      {children}
    </div>
  );
}

/** Section. Avec un `fond`, elle devient un aplat pleine largeur. */
export function Bande({
  fond,
  id,
  className,
  children,
}: {
  fond?: Fond;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={cx("bande", className)}
      {...(id ? { id } : {})}
      {...(fond ? { "data-fond": fond } : {})}
    >
      {children}
    </section>
  );
}

/** Titre à gauche, texte à droite. */
export function Duo({ titre, children }: { titre: ReactNode; children: ReactNode }) {
  return (
    <section className="duo">
      <h2>{titre}</h2>
      <div className="texte">{children}</div>
    </section>
  );
}

export function Foire({
  titre,
  questions,
}: {
  titre: ReactNode;
  questions: ReadonlyArray<{ q: string; r: ReactNode }>;
}) {
  return (
    <section className="faq-page">
      <h2>{titre}</h2>
      <div>
        {questions.map(({ q, r }) => (
          <details key={q}>
            <summary>{typo(q)}</summary>
            <p>{typeof r === "string" ? typo(r) : r}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Trois étapes qui s'enchaînent vraiment, en billets. */
export function Billets({
  etapes,
}: {
  etapes: ReadonlyArray<{ mention?: string; titre: string; texte: string }>;
}) {
  return (
    <ol className="tickets">
      {etapes.map((e, i) => (
        <li key={e.titre}>
          <div>
            <span>{`0${i + 1}`}</span>
            {e.mention && <small>{e.mention}</small>}
          </div>
          <h3>{typo(e.titre)}</h3>
          <p>{typo(e.texte)}</p>
        </li>
      ))}
    </ol>
  );
}

/** Dernière section d'une page : l'invitation à prendre rendez-vous. */
export function Fin({
  href = CALENDLY_URL,
  duree = 30,
  titre,
  bouton = "Réserver un appel découverte",
  note,
  long = false,
  children,
}: {
  href?: string;
  duree?: number;
  titre?: ReactNode;
  bouton?: string;
  /** `null` : pas de mention sous le bouton. */
  note?: string | null;
  long?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={cx("fin", long && "long")} data-fond="prune">
      <h2>
        {titre ?? (
          <>
            On en <em>parle&nbsp;?</em>
          </>
        )}
      </h2>
      <div>
        {children ?? (
          <p>
            On fait le point sur votre projet et vos besoins, et je vous dis honnêtement si je peux
            vous aider, et comment.
          </p>
        )}
        <a className="pill small" href={href} target="_blank" rel="noopener">
          {bouton}
        </a>
        {note !== null && (
          <p className="note">{note ?? `${duree} minutes, gratuites, sans engagement.`}</p>
        )}
      </div>
    </section>
  );
}

/** Les deux offres, pour les pages qui parlent à tout le monde. */
export function DeuxPortes({ titre }: { titre: ReactNode }) {
  return (
    <Bande>
      <div className="centre">
        <h2>{titre}</h2>
        <p>Selon qui vous êtes, ça ne commence pas au même endroit.</p>
      </div>
      <div className="aplats portes">
        <Link to="/accompagnement-communication" data-fond="beurre">
          <h3>
            Faire <em>ensemble</em>
          </h3>
          <div>
            <p>
              Vous êtes seule aux commandes&nbsp;: on construit votre communication à deux, sur six
              mois.
            </p>
            <span className="aller">Découvrir Ta Binôme de Com’</span>
          </div>
        </Link>
        <Link to="/cooperative-asso" data-fond="lilas">
          <h3>
            <em>Déléguer</em>
          </h3>
          <div>
            <p>
              Vous êtes une coopérative, une association ou une PME engagée&nbsp;: je prends votre
              communication en charge.
            </p>
            <span className="aller">Découvrir Ton Agency de Com’</span>
          </div>
        </Link>
      </div>
      <p className="sous-portes centre">
        Ou regardez d’abord <Link to="/etudes-de-cas-pro">les structures</Link> et{" "}
        <Link to="/creatrices-ethiques">les créatrices</Link> que j’ai déjà accompagnées.
      </p>
    </Bande>
  );
}

/** Une phrase et un bouton, au milieu d'une page longue. */
export function Relance({ children }: { children: ReactNode }) {
  return (
    <div className="relance">
      <p>{children}</p>
      <a className="pill solid small" href={CALENDLY_URL} target="_blank" rel="noopener">
        Réserver un appel découverte
      </a>
    </div>
  );
}
