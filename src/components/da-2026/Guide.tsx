import type { FormEvent, ReactNode } from "react";
import { useSubscribe } from "@/lib/useSubscribe";
import type { SubscribeSource } from "@/lib/mailerlite.functions";
import { Bande, Duo, Tete, typo, type Fond } from "./Briques";
import { Da26Layout } from "./Da26Layout";

// Page d'un guide gratuit : le formulaire est dans le haut de page, une seule
// fois ; le bas de page y ramène (#recevoir, une ancre déjà partagée).

type Benefice = { title: string; body: string };
type Etape = {
  duration?: string;
  title: string;
  goal: string;
  content?: string[];
  activity?: string;
  deliverable?: string;
};

function Formulaire({
  source,
  bouton,
  note,
  merci,
  expediteur,
}: {
  source: SubscribeSource;
  bouton: string;
  note: string;
  merci: string;
  expediteur?: string;
}) {
  const { sent, sending, error, submit } = useSubscribe(source);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    void submit(String(fd.get("firstName") || ""), String(fd.get("email") || ""));
  }

  if (sent) {
    return (
      <div className="recevoir confirme" id="recevoir" role="status">
        <h2>{typo(merci)}</h2>
        <p>
          {expediteur && <>Il vient de «&nbsp;{expediteur}&nbsp;». </>}
          Regarde aussi tes spams et les autres onglets de ta boîte (Notifications, Promotions).
        </p>
      </div>
    );
  }

  return (
    <div className="recevoir" id="recevoir">
      <form className="champs" onSubmit={onSubmit}>
        <label>
          Ton prénom
          <input name="firstName" autoComplete="given-name" required />
        </label>
        <label>
          Ton e-mail
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <button type="submit" className="pill solid" disabled={sending}>
          {sending ? "Envoi…" : bouton}
        </button>
      </form>
      {error && (
        <p className="alerte" role="alert">
          {error}
        </p>
      )}
      <p className="note">{typo(note)}</p>
      <p className="note">
        En envoyant ce formulaire, tu acceptes de recevoir le guide et mes e-mails. Tes données
        restent confidentielles, et tu te désinscris en un clic.
      </p>
    </div>
  );
}

export function Guide({
  fond,
  source,
  titre,
  chapo,
  bouton,
  note,
  merci,
  expediteur,
  children,
  fin,
}: {
  fond: "lilas" | "beurre" | "rose";
  source: SubscribeSource;
  titre: ReactNode;
  chapo: string;
  bouton: string;
  note: string;
  merci: string;
  /** Nom affiché dans la boîte mail, pour retrouver le message. */
  expediteur?: string;
  children: ReactNode;
  fin: { titre: ReactNode; texte: string };
}) {
  return (
    <Da26Layout>
      <Tete fond={fond} titre={titre} chapo={chapo}>
        <Formulaire
          source={source}
          bouton={bouton}
          note={note}
          merci={merci}
          expediteur={expediteur}
        />
      </Tete>
      {children}
      <section className="fin long" data-fond="prune">
        <h2>{fin.titre}</h2>
        <div>
          <p>{typo(fin.texte)}</p>
          <a className="pill small" href="#recevoir">
            {bouton}
          </a>
        </div>
      </section>
    </Da26Layout>
  );
}

export function Pourquoi({
  titre,
  avis,
  signature,
  children,
}: {
  titre: ReactNode;
  avis: string;
  signature: string;
  children: ReactNode;
}) {
  return (
    <>
      <Duo titre={titre}>{children}</Duo>
      <figure className="avis" data-fond="brume">
        <blockquote>{typo(avis)}</blockquote>
        <figcaption>{signature}</figcaption>
      </figure>
    </>
  );
}

export function Benefices({
  titre,
  texte,
  liste,
}: {
  titre: ReactNode;
  texte: string;
  liste: Benefice[];
}) {
  return (
    <Bande>
      <div className="centre">
        <h2>{titre}</h2>
        <p>{typo(texte)}</p>
      </div>
      <div className="lignes">
        {liste.map((b) => (
          <div key={b.title}>
            <h3>{typo(b.title)}</h3>
            <p>{typo(b.body)}</p>
          </div>
        ))}
      </div>
    </Bande>
  );
}

const FONDS: Fond[] = ["beurre", "lilas", "rose"];

export function PourQui({
  titre,
  liste,
}: {
  titre: ReactNode;
  liste: { label: string; body: string }[];
}) {
  return (
    <Bande>
      <div className="centre">
        <h2>{titre}</h2>
      </div>
      <div className="aplats">
        {liste.map((a, i) => (
          <div key={a.label} data-fond={FONDS[i % FONDS.length]}>
            <h3>{typo(a.label)}</h3>
            <p>{typo(a.body)}</p>
          </div>
        ))}
      </div>
    </Bande>
  );
}

/** Les étapes du guide, une par ligne ; le détail s'ouvre. */
export function Programme({ titre, etapes }: { titre: ReactNode; etapes: Etape[] }) {
  return (
    <section className="faq-page programme">
      <h2>{titre}</h2>
      <ol>
        {etapes.map((e, i) => (
          <li key={e.title}>
            <details open={i === 0}>
              <summary>
                <span>
                  <b>{typo(e.title)}</b>
                  {e.duration && <small>{e.duration}</small>}
                </span>
              </summary>
              <div className="detail">
                <p>{typo(e.goal)}</p>
                {e.content && (
                  <ul>
                    {e.content.map((c) => (
                      <li key={c}>{typo(c)}</li>
                    ))}
                  </ul>
                )}
                {e.activity && (
                  <dl>
                    <dt>Tu fais</dt>
                    <dd>{typo(e.activity)}</dd>
                    <dt>Tu repars avec</dt>
                    <dd>{typo(e.deliverable ?? "")}</dd>
                  </dl>
                )}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
