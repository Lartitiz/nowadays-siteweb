import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import type { EtatNewsletter, ModeEnvoi, ResultatEnvoi } from "@/lib/carnet-envoi.server";
import { demanderCarnet, lireModeCarnet } from "@/lib/carnet.functions";
import {
  BOUTON_MAIL,
  composerInvitation,
  ETAPES,
  ideesInvitation,
  ideesPour,
  OBJET_MAIL,
  REPONSES_VIDES,
  TEXTE_MAIL,
  type Champ,
  type Etape,
  type Reponses,
} from "@/lib/carnet-invitation";
import pageCss from "../styles/carnet-invitation.css?url";
import carnetsPeints from "@/assets/carnet/carnets-peints.webp.asset.json";
import choixVeste from "@/assets/carnet/choix-veste.webp.asset.json";
import tiragesMode from "@/assets/carnet/tirages-mode.webp.asset.json";
import visiteGalerie from "@/assets/carnet/visite-galerie.webp.asset.json";
import directionArtistique from "@/assets/carnet/direction-artistique.webp.asset.json";

/*
 * Le petit carnet de com' : écrire l'invitation à un atelier ou un événement.
 * Un écran = une valeur de `?etape=`, pour que le bouton retour du téléphone
 * fonctionne. Page partagée par son lien : noindex, absente des menus et du
 * sitemap. L'e-mail ne part qu'en production (voir `carnet-envoi.server.ts`).
 */

const TITRE = "Le petit carnet de com’ · Nowadays Agency";
const DESCRIPTION =
  "Comment donner envie de venir à votre atelier ou à votre événement ? Quatre questions pour écrire votre invitation.";

export const Route = createFileRoute("/carnet/invitation")({
  validateSearch: (brut: Record<string, unknown>): { etape?: Etape } => {
    const etape = ETAPES.find((e) => e === brut["etape"]);
    return etape ? { etape } : {};
  },
  loader: () => lireModeCarnet(),
  staleTime: 5 * 60 * 1000,
  head: () => ({
    meta: [
      { title: TITRE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: pageCss }],
  }),
  component: Page,
  errorComponent: () => (
    <Incident texte="Le carnet ne s’est pas ouvert. Rechargez la page dans un instant." />
  ),
  notFoundComponent: () => <Incident texte="Cette page du carnet n’existe pas." />,
});

function Incident({ texte }: { texte: string }) {
  return (
    <main className="carnet" data-fond="rose">
      <div className="carnet-ecran">
        <h1 className="carnet-question">{texte}</h1>
        <a className="carnet-bouton" href="/carnet/invitation">
          Revenir au carnet
        </a>
      </div>
    </main>
  );
}

/* ------------------------------ brouillon ------------------------------ */

interface Carnet {
  reponses: Reponses;
  /** null tant que la personne n'a pas retouché l'invitation elle-même. */
  invitation: string | null;
  /** Réponses d'où part la version retouchée, pour voir si elles ont changé. */
  base: string;
}

const CARNET_VIDE: Carnet = { reponses: REPONSES_VIDES, invitation: null, base: "" };
const CLE = "nowadays-carnet-invitation";

function relire(): Carnet | null {
  try {
    const lu = JSON.parse(sessionStorage.getItem(CLE) ?? "null") as Partial<Carnet> | null;
    if (!lu) return null;
    return { ...CARNET_VIDE, ...lu, reponses: { ...REPONSES_VIDES, ...lu.reponses } };
  } catch {
    return null;
  }
}

/** Le brouillon vit dans l'onglet (jamais l'e-mail) : il survit à un rechargement. */
function useCarnet() {
  const [carnet, setCarnet] = useState<Carnet>(CARNET_VIDE);
  const [relu, setRelu] = useState(false);
  useEffect(() => {
    const garde = relire();
    if (garde) setCarnet(garde);
    setRelu(true);
  }, []);
  useEffect(() => {
    if (!relu) return;
    try {
      sessionStorage.setItem(CLE, JSON.stringify(carnet));
    } catch {
      /* stockage refusé : le carnet reste en mémoire */
    }
  }, [carnet, relu]);
  return [carnet, setCarnet] as const;
}

/* ------------------------------ parcours ------------------------------ */

const FONDS: Record<Etape | "couverture", "rose" | "beurre" | "lilas"> = {
  couverture: "rose",
  exemple: "beurre",
  mail: "lilas",
  titre: "rose",
  apres: "beurre",
  pourquoi: "lilas",
  surplace: "rose",
  invitation: "beurre",
  suite: "lilas",
  confidentialite: "beurre",
};

interface Question {
  champ: Champ;
  question: string;
  aide: string;
  precedent: Etape | undefined;
  suivant: Etape;
  numero: number;
}

const QUESTIONS: Record<Champ, Question> = {
  titre: {
    champ: "titre",
    question: "Vous organisez quoi ?",
    aide: "Quelques mots suffisent.",
    precedent: undefined,
    suivant: "apres",
    numero: 0,
  },
  apres: {
    champ: "apres",
    question: "Quelques jours après, que se passe-t-il ?",
    aide: "Racontez une petite scène à la personne que vous invitez.",
    precedent: "titre",
    suivant: "pourquoi",
    numero: 1,
  },
  pourquoi: {
    champ: "pourquoi",
    question: "Pourquoi ce moment compte autant ?",
    aide: "Dites ce que ça change pour elle.",
    precedent: "apres",
    suivant: "surplace",
    numero: 2,
  },
  surplace: {
    champ: "surplace",
    question: "Et sur place, vous proposez quoi ?",
    aide: "Ce qu’on apporte, ce qu’on fait ensemble.",
    precedent: "pourquoi",
    suivant: "invitation",
    numero: 3,
  },
};

function Page() {
  const { mode, jeton } = Route.useLoaderData();
  const recherche = Route.useSearch();
  const [carnet, setCarnet] = useCarnet();
  // L'e-mail ne vit qu'en mémoire, le temps de regarder l'exemple et revenir.
  const [email, setEmail] = useState("");
  const [newsletter, setNewsletter] = useState(false);
  // Réponse du serveur, gardée en mémoire : sans elle, on n'annonce pas d'envoi.
  const [envoye, setEnvoye] = useState<EtatNewsletter | null>(null);
  const etape =
    recherche.etape === "mail" && mode !== "simulation" && !envoye ? undefined : recherche.etape;
  const ecran = useRef<HTMLDivElement>(null);
  const precedente = useRef(etape);

  // Au changement d'écran, on remonte et on donne la main au nouveau titre.
  useEffect(() => {
    if (precedente.current === etape) return;
    precedente.current = etape;
    window.scrollTo(0, 0);
    ecran.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, [etape]);

  let contenu: ReactNode;
  switch (etape) {
    case "exemple":
      contenu = <Exemple />;
      break;
    case "mail":
      contenu = envoye ? (
        <MailEnvoye newsletter={envoye} />
      ) : (
        <ApercuMail newsletter={newsletter} />
      );
      break;
    case "confidentialite":
      contenu = <Confidentialite />;
      break;
    case "titre":
    case "apres":
    case "pourquoi":
    case "surplace":
      contenu = (
        <EcranQuestion
          {...QUESTIONS[etape]}
          reponses={carnet.reponses}
          changer={(valeur) =>
            setCarnet((c) => ({ ...c, reponses: { ...c.reponses, [etape]: valeur } }))
          }
        />
      );
      break;
    case "invitation":
      contenu = <Invitation carnet={carnet} setCarnet={setCarnet} />;
      break;
    case "suite":
      contenu = <Suite />;
      break;
    default:
      contenu = (
        <Couverture
          mode={mode}
          jeton={jeton}
          setEnvoye={setEnvoye}
          email={email}
          setEmail={setEmail}
          newsletter={newsletter}
          setNewsletter={setNewsletter}
        />
      );
  }

  return (
    <main className="carnet" data-fond={FONDS[etape ?? "couverture"]}>
      <header className="carnet-haut">
        <Link to="/" className="carnet-logo">
          <img src="/images/logo-nowadays.png" width={900} height={295} alt="Nowadays Agency" />
        </Link>
        {!etape && (
          <Link to="/carnet/invitation" search={{ etape: "exemple" }} className="carnet-lien">
            Voir un exemple
          </Link>
        )}
        {etape && mode === "simulation" && <span className="carnet-mode">Mode brouillon</span>}
      </header>
      <div className="carnet-ecran" ref={ecran} key={etape ?? "couverture"}>
        {contenu}
      </div>
    </main>
  );
}

function Retour({ vers, children }: { vers: Etape | undefined; children: ReactNode }) {
  return (
    <Link to="/carnet/invitation" search={vers ? { etape: vers } : {}} className="carnet-lien">
      {children}
    </Link>
  );
}

/* ------------------------------ couverture ------------------------------ */

const PHOTOS = [
  { src: carnetsPeints.url, alt: "Carnets peints roses et bleus avec un ruban orange" },
  {
    src: choixVeste.url,
    alt: "Femme de profil en chemise bleue choisissant une veste bordeaux sur un portant",
  },
  {
    src: tiragesMode.url,
    alt: "Main sur des tirages de mode avec une tenue rouge et une règle jaune",
  },
  {
    src: visiteGalerie.url,
    alt: "Deux visiteuses dans une galerie devant un tableau bleu et rose",
  },
  {
    src: directionArtistique.url,
    alt: "Planche de direction artistique avec ordinateur, nuancier mauve et portrait",
  },
];

/** Ce qu'on dit quand le lien n'est pas parti. */
const ERREURS: Record<Exclude<ResultatEnvoi["etat"], "envoye">, string> = {
  simulation: "Le lien n’est pas parti. Rechargez la page, puis réessayez.",
  pause: "L’envoi est en pause pour le moment. Réessayez un peu plus tard.",
  limite: "Il y a eu trop de demandes. Réessayez un peu plus tard.",
  expire: "Cette page est ouverte depuis longtemps. Rechargez-la, puis réessayez.",
  erreur: "Le lien n’est pas parti. Réessayez dans un instant.",
  incertain:
    "Je n’ai pas pu vérifier l’envoi. Regardez votre boîte mail dans quelques minutes. S’il n’y a rien, réessayez.",
};

function Couverture({
  mode,
  jeton,
  setEnvoye,
  email,
  setEmail,
  newsletter,
  setNewsletter,
}: {
  mode: ModeEnvoi;
  jeton: string;
  setEnvoye: (v: EtatNewsletter) => void;
  email: string;
  setEmail: (v: string) => void;
  newsletter: boolean;
  setNewsletter: (v: boolean) => void;
}) {
  const pret = useHydrated();
  const demander = useServerFn(demanderCarnet);
  const naviguer = Route.useNavigate();
  const piege = useRef<HTMLInputElement>(null);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");

  async function valider(e: FormEvent) {
    e.preventDefault();
    if (envoi) return;
    setErreur("");
    if (mode === "pause") {
      setErreur(ERREURS.pause);
      return;
    }
    if (mode === "actif") {
      setEnvoi(true);
      try {
        const site = piege.current?.value ?? "";
        const res = await demander({ data: { email, newsletter, jeton, site } });
        if (res.etat !== "envoye") {
          setErreur(ERREURS[res.etat]);
          return;
        }
        setEnvoye(res.newsletter);
      } catch {
        // Connexion coupée : la demande a pu arriver jusqu'au serveur.
        setErreur(ERREURS.incertain);
        return;
      } finally {
        setEnvoi(false);
      }
    }
    // En simulation, l'adresse est effacée ici sans avoir quitté cette page.
    setEmail("");
    void naviguer({ to: "/carnet/invitation", search: { etape: "mail" } });
  }

  return (
    <div className="carnet-couverture">
      <h1 tabIndex={-1}>
        Le petit carnet <em>de com’</em>
      </h1>
      <div className="carnet-frise">
        {PHOTOS.map((p, i) => (
          <img
            key={p.src}
            src={p.src}
            alt={p.alt}
            width={556}
            height={696}
            fetchPriority={i === 2 ? "high" : "auto"}
          />
        ))}
      </div>
      <p className="carnet-promesse">
        Comment donner envie de venir à votre atelier ou à votre événement ?
      </p>

      {/* Pas d'attribut `name` sur l'e-mail : même sans JavaScript, l'adresse
          ne peut pas finir dans l'URL. */}
      <form className="carnet-form" onSubmit={(e) => void valider(e)}>
        <div className="carnet-ligne">
          <input
            type="email"
            aria-label="Votre e-mail"
            placeholder="Votre e-mail"
            autoComplete="email"
            maxLength={254}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="carnet-bouton" type="submit" disabled={!pret || envoi}>
            {envoi ? "Envoi…" : "Recevoir le carnet"}
          </button>
        </div>
        <input
          ref={piege}
          className="carnet-piege"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <p className="carnet-note">Je vous envoie le lien par e-mail.</p>
        <div className="carnet-newsletter">
          <label className="carnet-case">
            <input
              type="checkbox"
              aria-labelledby="carnet-newsletter-libelle"
              aria-describedby="carnet-newsletter-description"
              checked={newsletter}
              onChange={(e) => setNewsletter(e.target.checked)}
            />
            <span>
              <span id="carnet-newsletter-libelle">
                Je m’abonne à <strong>La Voix Off</strong>
              </span>
              <span className="carnet-newsletter-promesse" id="carnet-newsletter-description">
                Un conseil facile à appliquer pour votre com’ par semaine.
              </span>
            </span>
          </label>
        </div>
        {erreur && (
          <p className="carnet-erreur" role="alert">
            {erreur}
          </p>
        )}
      </form>
      <p className="carnet-pied">
        {mode === "simulation" && (
          <>
            <strong>Mode brouillon :</strong> aucun e-mail ne part, votre adresse n’est pas
            conservée.{" "}
          </>
        )}
        <Link to="/carnet/invitation" search={{ etape: "confidentialite" }}>
          Confidentialité
        </Link>
      </p>
    </div>
  );
}

/* ------------------------------ exemple ------------------------------ */

function Exemple() {
  return (
    <>
      <h1 className="sr-only" tabIndex={-1}>
        Un exemple, avant et après
      </h1>
      <div className="carnet-avant">
        <h2>Avant</h2>
        <p>Atelier de cuisine végétale. Apprenez à remplacer la viande dans les lasagnes.</p>
      </div>
      <div className="carnet-apres">
        <h2>Après</h2>
        <p>
          Qui aura la dernière part dimanche ? Apportez votre recette de lasagnes. On la végétalise
          ensemble. Écrivez-moi pour réserver.
        </p>
      </div>
      <Link to="/carnet/invitation" search={{}} className="carnet-bouton">
        Retour au carnet
      </Link>
    </>
  );
}

/* ------------------------------ e-mail ------------------------------ */

function ApercuMail({ newsletter }: { newsletter: boolean }) {
  return (
    <>
      <p className="carnet-note">
        Voici l’e-mail que vous recevriez. En mode brouillon, rien n’est parti.
      </p>
      <article className="carnet-mail">
        <p className="carnet-expediteur">Laetitia de Nowadays</p>
        <h1 tabIndex={-1}>{OBJET_MAIL}</h1>
        <p>Bonjour,</p>
        <p>{TEXTE_MAIL}</p>
        <Link to="/carnet/invitation" search={{ etape: "titre" }} className="carnet-bouton">
          {BOUTON_MAIL}
        </Link>
        <p>Laetitia</p>
      </article>
      {newsletter && (
        <p className="carnet-note">
          Vous avez choisi La Voix Off. En mode brouillon, aucune inscription n’est enregistrée.
        </p>
      )}
    </>
  );
}

function MailEnvoye({ newsletter }: { newsletter: EtatNewsletter }) {
  return (
    <>
      <h1 className="carnet-question" tabIndex={-1}>
        Le lien arrive dans votre boîte mail.
      </h1>
      <p className="carnet-aide">
        Cherchez « {OBJET_MAIL} ». S’il n’arrive pas, regardez dans les indésirables.
      </p>
      {newsletter !== "aucune" && (
        <p className="carnet-note">
          {newsletter === "demandee"
            ? "C’est noté pour La Voix Off. Si vous vous étiez désinscrit·e de La Voix Off, je ne vous réinscris pas automatiquement. "
            : "L’inscription à La Voix Off n’a pas abouti. Vous pouvez réessayer plus tard. "}
          <a className="carnet-contact" href="mailto:laetitia@nowadaysagency.com">
            Écrivez-moi
          </a>
          .
        </p>
      )}
      <Retour vers={undefined}>Retour</Retour>
    </>
  );
}

/* ------------------------------ confidentialité ------------------------------ */

function Confidentialite() {
  return (
    <>
      <h1 className="carnet-question" tabIndex={-1}>
        Vos données
      </h1>
      <dl className="carnet-donnees">
        <dt>Votre e-mail</dt>
        <dd>
          Il sert à vous envoyer le lien du carnet. L’envoi passe par Resend, aux États-Unis, qui en
          garde la trace 30 jours, ou par MailerLite si vous cochez La Voix Off. Ce site ne conserve
          pas votre adresse.
        </dd>
        <dt>La Voix Off</dt>
        <dd>
          Si vous cochez la case, votre adresse rejoint ma newsletter, gérée avec MailerLite. Sinon,
          elle n’y va pas. Vous recevez le carnet tout de suite, puis les conseils à partir de la
          semaine suivante. MailerLite mesure les ouvertures et les clics. Vous pouvez vous
          désinscrire depuis chaque envoi.
        </dd>
        <dt>Contre les abus</dt>
        <dd>
          Pour limiter les envois et éviter les doublons, le site garde une empreinte de votre
          adresse IP et de votre e-mail, jamais les adresses elles-mêmes. Ces empreintes sont
          effacées en moins de 48 heures.
        </dd>
        <dt>Vos réponses</dt>
        <dd>
          Elles restent dans cet onglet de votre navigateur. Elles ne me sont pas envoyées et
          disparaissent quand vous le fermez.
        </dd>
        <dt>Vos droits</dt>
        <dd>
          Pour consulter, corriger ou effacer vos données,{" "}
          <a className="carnet-contact" href="mailto:laetitia@nowadaysagency.com">
            écrivez-moi
          </a>
          . Le détail est dans les{" "}
          <Link className="carnet-contact" to="/mentions-legales" hash="donnees">
            mentions légales
          </Link>
          .
        </dd>
      </dl>
      <Link to="/carnet/invitation" search={{}} className="carnet-bouton">
        Retour au carnet
      </Link>
    </>
  );
}

/* ------------------------------ questions ------------------------------ */

function Progression({ numero }: { numero: number }) {
  if (numero === 0) return <p className="carnet-etape">Pour commencer</p>;
  return (
    <div
      className="carnet-progression"
      role="progressbar"
      aria-label="Progression"
      aria-valuemin={1}
      aria-valuemax={4}
      aria-valuenow={numero}
    >
      <span className="carnet-etape">{numero} sur 4</span>
      {[1, 2, 3, 4].map((n) => (
        <i key={n} data-fait={n <= numero} />
      ))}
    </div>
  );
}

/** Une suggestion à la fois. La prendre n'efface jamais le texte sans retour possible. */
function UneIdee({
  idees,
  valeur,
  changer,
}: {
  idees: string[];
  valeur: string;
  changer: (v: string) => void;
}) {
  const [rang, setRang] = useState<number | null>(null);
  const [ancien, setAncien] = useState<string | null>(null);

  if (rang === null) {
    return (
      <div className="carnet-idee">
        <button type="button" className="carnet-lien" onClick={() => setRang(0)}>
          Une idée ?
        </button>
        {ancien !== null && (
          <button
            type="button"
            className="carnet-lien"
            onClick={() => {
              changer(ancien);
              setAncien(null);
            }}
          >
            Reprendre mon texte
          </button>
        )}
      </div>
    );
  }

  const idee = idees[rang % idees.length] ?? "";
  return (
    <div className="carnet-idee carnet-idee-ouverte">
      <p aria-live="polite">{idee}</p>
      <button
        type="button"
        className="carnet-lien"
        onClick={() => {
          setAncien(valeur.trim() && valeur !== idee ? valeur : null);
          changer(idee);
          setRang(null);
        }}
      >
        Prendre cette idée
      </button>
      <button type="button" className="carnet-lien" onClick={() => setRang(rang + 1)}>
        Une autre
      </button>
    </div>
  );
}

function EcranQuestion({
  champ,
  question,
  aide,
  precedent,
  suivant,
  numero,
  reponses,
  changer,
}: Question & { reponses: Reponses; changer: (v: string) => void }) {
  const naviguer = Route.useNavigate();
  const pret = useHydrated();
  const valeur = reponses[champ];

  function continuer(e: FormEvent) {
    e.preventDefault();
    void naviguer({ to: "/carnet/invitation", search: { etape: suivant } });
  }

  return (
    <form className="carnet-etape-form" onSubmit={continuer}>
      <Progression numero={numero} />
      <h1 className="carnet-question" id="question" tabIndex={-1}>
        {question}
      </h1>
      <p className="carnet-aide" id="aide">
        {aide}
      </p>
      {champ === "titre" ? (
        <input
          className="carnet-champ"
          type="text"
          aria-labelledby="question"
          aria-describedby="aide"
          maxLength={120}
          required
          disabled={!pret}
          value={valeur}
          onChange={(e) => changer(e.target.value)}
        />
      ) : (
        <textarea
          className="carnet-champ"
          aria-labelledby="question"
          aria-describedby="aide"
          rows={4}
          maxLength={600}
          disabled={!pret}
          value={valeur}
          onChange={(e) => changer(e.target.value)}
        />
      )}
      <UneIdee idees={ideesPour(champ, reponses.titre)} valeur={valeur} changer={changer} />
      <div className="carnet-bas">
        <Retour vers={precedent}>Retour</Retour>
        <button className="carnet-bouton" type="submit" disabled={!pret}>
          Continuer
        </button>
      </div>
    </form>
  );
}

/* ------------------------------ invitation ------------------------------ */

function Invitation({
  carnet,
  setCarnet,
}: {
  carnet: Carnet;
  setCarnet: (maj: (c: Carnet) => Carnet) => void;
}) {
  const pret = useHydrated();
  const champ = useRef<HTMLTextAreaElement>(null);
  const [message, setMessage] = useState("");
  const composee = composerInvitation(carnet.reponses);
  const texte = carnet.invitation ?? composee;
  const reponsesChangees = carnet.invitation !== null && carnet.base !== composee;

  function changer(valeur: string) {
    setMessage("");
    setCarnet((c) => ({ ...c, invitation: valeur, base: composee }));
  }

  async function copier() {
    try {
      await navigator.clipboard.writeText(texte);
      setMessage("Invitation copiée.");
    } catch {
      champ.current?.select();
      setMessage("Le texte est sélectionné : copiez-le depuis votre clavier.");
    }
  }

  function telecharger() {
    // Le BOM évite les accents abîmés dans certains lecteurs de texte.
    const url = URL.createObjectURL(
      new Blob(["\ufeff", texte], { type: "text/plain;charset=utf-8" }),
    );
    const lien = document.createElement("a");
    lien.href = url;
    lien.download = "mon-invitation.txt";
    document.body.appendChild(lien);
    lien.click();
    lien.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
    setMessage("Invitation téléchargée.");
  }

  return (
    <div className="carnet-etape-form">
      <Progression numero={4} />
      <h1 className="carnet-question" id="question" tabIndex={-1}>
        On leur écrit quoi ?
      </h1>
      <textarea
        ref={champ}
        className="carnet-champ carnet-champ-long"
        aria-labelledby="question"
        rows={9}
        disabled={!pret}
        value={texte}
        onChange={(e) => changer(e.target.value)}
      />
      {reponsesChangees && (
        <button
          type="button"
          className="carnet-lien"
          onClick={() => setCarnet((c) => ({ ...c, invitation: null, base: "" }))}
        >
          Refaire avec mes nouvelles réponses
        </button>
      )}
      <UneIdee idees={ideesInvitation(carnet.reponses)} valeur={texte} changer={changer} />
      <div className="carnet-actions">
        <button className="carnet-bouton" type="button" onClick={() => void copier()}>
          Copier
        </button>
        <button className="carnet-bouton carnet-bouton-clair" type="button" onClick={telecharger}>
          Télécharger
        </button>
      </div>
      <p className="carnet-note" role="status">
        {message}
      </p>
      <div className="carnet-bas">
        <Retour vers="surplace">Retour</Retour>
        <Link
          to="/carnet/invitation"
          search={{ etape: "suite" }}
          className="carnet-bouton carnet-bouton-clair"
        >
          Et pour la suite ?
        </Link>
      </div>
    </div>
  );
}

/* ------------------------------ suite ------------------------------ */

function Suite() {
  return (
    <>
      <h1 className="carnet-question" tabIndex={-1}>
        Votre invitation est prête. Vous l’envoyez à qui ?
      </h1>
      <div className="carnet-texte">
        <p>
          Vous avez peut-être déjà une newsletter, un compte Instagram et trois idées de
          partenariats. Et vous vous demandez par quoi commencer.
        </p>
        <p>
          Avec Ta Binôme de Com’, je travaille avec vous pendant six mois. On choisit les personnes
          à qui parler, on écrit vos premiers contenus et on organise la suite ensemble.
        </p>
      </div>
      <Link to="/accompagnement-communication" className="carnet-bouton">
        Découvrir Ta Binôme de Com’
      </Link>
      <Retour vers="invitation">Revenir à mon invitation</Retour>
    </>
  );
}
