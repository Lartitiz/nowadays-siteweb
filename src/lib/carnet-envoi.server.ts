import { createHmac, timingSafeEqual } from "node:crypto";

import { BOUTON_MAIL, OBJET_MAIL, TEXTE_MAIL } from "@/lib/carnet-invitation";
import { SITE_ORIGIN } from "@/lib/site";

/*
 * Envoi du lien du petit carnet. Un seul prestataire envoie, jamais les deux :
 *  - case « La Voix Off » cochée : l'adresse rejoint le groupe MailerLite du
 *    carnet, dont l'automatisation envoie le lien puis, 7 jours après, fait
 *    entrer la personne dans la séquence de conseils ;
 *  - sinon, ou si la personne est désinscrite, déjà dans ce groupe, ou si
 *    MailerLite refuse : e-mail de service par Resend.
 *
 * Actif uniquement sur le domaine de production (`SITE_ORIGIN`). Un aperçu, un
 * brouillon ou l'adresse lovable.app restent en simulation, même s'ils
 * partagent les secrets du projet.
 *
 * Pour couper l'envoi, au choix :
 *  - poser la variable serveur CARNET_ENVOI_COUPE à « oui », puis republier ;
 *  - passer ENVOI_EN_PRODUCTION à false, puis republier.
 * La page affiche alors que l'envoi est en pause.
 *
 * Ce module ne journalise jamais une adresse e-mail ni une adresse IP.
 */
const ENVOI_EN_PRODUCTION = true;

/*
 * Plafonds d'envoi. Le compte est tenu en base (`carnet_autoriser_envoi`), donc
 * partagé entre toutes les instances du site. Le plafond quotidien reste sous
 * les 100 e-mails par jour de l'offre gratuite de Resend, pour que les
 * notifications du formulaire de contact puissent toujours partir.
 */
export const PLAFONDS = {
  visiteurHeure: 5,
  visiteurJour: 10,
  globalHeure: 60,
  globalJour: 90,
} as const;

export type EnvServeur = Record<string, string | undefined>;
/** simulation : hors production. pause : production, mais envoi coupé ou réglage manquant. */
export type ModeEnvoi = "simulation" | "actif" | "pause";
/** `demandee` ne dit pas si l'adresse était déjà connue, abonnée ou désinscrite. */
export type EtatNewsletter = "aucune" | "demandee" | "echec";
export type ResultatEnvoi =
  /** incertain : le lien est peut-être parti. Rien d'autre ne part, on peut réessayer. */
  | { etat: "simulation" | "pause" | "expire" | "limite" | "erreur" | "incertain" }
  | { etat: "envoye"; newsletter: EtatNewsletter };

/** Réserve un envoi pour cette empreinte. `false` si un plafond est atteint. */
export type Autoriser = (visiteur: string) => Promise<boolean>;

/** Mémoire courte, partagée entre les instances. Ne reçoit que des empreintes. */
export interface Memoire {
  /** `false` si la clé est déjà notée. */
  noter: (cle: string, dureeMs: number) => Promise<boolean>;
  connait: (cle: string) => Promise<boolean>;
  oublier: (cle: string) => Promise<void>;
}

export interface DemandeCarnet {
  email: string;
  newsletter: boolean;
  jeton: string;
  /** Champ piège : une personne ne le voit pas et le laisse vide. */
  site?: string | undefined;
}

type Fetch = (url: string, init: RequestInit) => Promise<Response>;

const HOTE_PRODUCTION = new URL(SITE_ORIGIN).hostname;
const LIEN_CARNET = `${SITE_ORIGIN}/carnet/invitation?etape=titre`;
const AGE_MIN_MS = 2_000;
const AGE_MAX_MS = 6 * 60 * 60 * 1000;
const DELAI_MAX_MS = 10_000;
const DELAI_MAILERLITE_MS = 8_000;
// Plus long que le pire enchaînement d'appels ci-dessous.
const VERROU_MS = 60_000;
const MEMOIRE_MS = 24 * 60 * 60 * 1000;
const MAILERLITE = "https://connect.mailerlite.com/api";
// Groupe et automatisation « Le petit carnet de com’ ». Le formulaire n'inscrit
// jamais directement au groupe newsletter : c'est l'automatisation qui le fait.
const GROUPE_CARNET = "208024609073661151";
const AUTOMATISATION_CARNET = "208024609203685335";

export function modeEnvoi(env: EnvServeur, urlRequete: string): ModeEnvoi {
  if (new URL(urlRequete).hostname !== HOTE_PRODUCTION) return "simulation";
  const coupe = env["CARNET_ENVOI_COUPE"]?.trim().toLowerCase();
  if (!ENVOI_EN_PRODUCTION || (coupe && coupe !== "non")) return "pause";
  const prerequis = [
    "RESEND_API_KEY",
    "MESURE_SEL",
    "SUPABASE_URL",
    "SUPABASE_SERVICE_ROLE_KEY",
  ] as const;
  const manquants = prerequis.filter((nom) => !env[nom]);
  if (manquants.length === 0) return "actif";
  console.error("[carnet] réglage manquant :", manquants.join(", "));
  return "pause";
}

/** Une box change d'adresse IPv6 à volonté dans son /64 : on compte le réseau. */
function reseauIp(ip: string): string {
  if (!ip.includes(":") || ip.includes(".")) return ip;
  const [debut = "", fin] = ip.toLowerCase().split("::");
  const gauche = debut.split(":").filter(Boolean);
  const droite = (fin ?? "").split(":").filter(Boolean);
  const zeros = fin === undefined ? [] : Array(8 - gauche.length - droite.length).fill("0");
  return [...gauche, ...zeros, ...droite].slice(0, 4).join(":");
}

/** Empreinte du jour, sans retour possible à l'adresse IP. null si l'IP est inconnue. */
export function empreinteVisiteur(env: EnvServeur, entetes: Headers, maintenant: number) {
  const ip =
    entetes.get("cf-connecting-ip") ||
    entetes.get("x-real-ip") ||
    entetes.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!ip) return null;
  const jour = new Date(maintenant).toISOString().slice(0, 10);
  return signer(env, `visiteur|${jour}|${reseauIp(ip)}`);
}

function signer(env: EnvServeur, valeur: string): string {
  return createHmac("sha256", env["MESURE_SEL"] ?? "")
    .update(`carnet-invitation|${valeur}`)
    .digest("hex");
}

export function creerJeton(env: EnvServeur, maintenant = Date.now()): string {
  return `${maintenant}.${signer(env, String(maintenant))}`;
}

function etatJeton(env: EnvServeur, jeton: string, maintenant: number) {
  const [emis = "", signe = ""] = jeton.split(".");
  const attendu = Buffer.from(signer(env, emis));
  const recu = Buffer.from(signe);
  if (attendu.length !== recu.length || !timingSafeEqual(attendu, recu)) return "invalide";
  const age = maintenant - Number(emis);
  if (age < AGE_MIN_MS) return "invalide";
  return age > AGE_MAX_MS ? "expire" : "valide";
}

export function composerMailCarnet() {
  const html = `
    <div style="background:#ffdae8;padding:32px 16px;font-family:Helvetica,Arial,sans-serif;color:#550d2c">
      <div style="max-width:480px;margin:0 auto">
        <p style="font-size:17px;line-height:1.55;margin:0 0 16px">Bonjour,</p>
        <p style="font-size:17px;line-height:1.55;margin:0 0 28px">${TEXTE_MAIL}</p>
        <p style="margin:0 0 28px">
          <a href="${LIEN_CARNET}" style="display:inline-block;background:#550d2c;color:#ffffff;text-decoration:none;font-weight:700;font-size:17px;padding:15px 24px;border-radius:12px">${BOUTON_MAIL}</a>
        </p>
        <p style="font-size:17px;line-height:1.55;margin:0 0 28px">Laetitia</p>
        <p style="font-size:13px;line-height:1.5;margin:0">Vous recevez ce message parce que cette adresse a été saisie sur nowadaysagency.com. Si ce n’est pas vous, ignorez-le. Votre adresse ne rejoint La Voix Off que si la case a été cochée.</p>
      </div>
    </div>`;
  const texte = `Bonjour,\n\n${TEXTE_MAIL}\n\n${BOUTON_MAIL} : ${LIEN_CARNET}\n\nLaetitia\n\nVous recevez ce message parce que cette adresse a été saisie sur nowadaysagency.com. Si ce n’est pas vous, ignorez-le. Votre adresse ne rejoint La Voix Off que si la case a été cochée.`;
  return { html, texte };
}

function clientMailerLite(cle: string, appeler: Fetch) {
  const demander = (chemin: string, init: RequestInit = {}) =>
    appeler(`${MAILERLITE}${chemin}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${cle}`,
      },
      signal: AbortSignal.timeout(DELAI_MAILERLITE_MS),
    });

  return {
    /** Désactivée, elle n'enverrait rien : on ne lui confie personne. */
    async automatisationActive(): Promise<boolean> {
      const res = await demander(`/automations/${AUTOMATISATION_CARNET}`);
      if (!res.ok) throw new Error(`automations ${res.status}`);
      const { data } = (await res.json()) as { data?: { enabled?: boolean } };
      return data?.enabled === true;
    },
    /** null si l'adresse est inconnue. */
    async lire(email: string): Promise<{ statut: string; membre: boolean } | null> {
      const res = await demander(`/subscribers/${encodeURIComponent(email)}`);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`subscribers ${res.status}`);
      const { data } = (await res.json()) as {
        data?: { status?: string; groups?: Array<{ id?: string }> };
      };
      if (!data?.status || !data.groups) throw new Error("subscribers : réponse illisible");
      return { statut: data.status, membre: data.groups.some((g) => g.id === GROUPE_CARNET) };
    },
    /**
     * Ajoute au groupe du carnet sans toucher aux autres. Peut être répété sans
     * risque : on n'entre qu'une fois dans un groupe, et l'automatisation ne se
     * rejoue pas. Sans `resubscribe`, MailerLite refuse une adresse désinscrite.
     */
    rejoindre: (email: string) =>
      demander("/subscribers", {
        method: "POST",
        body: JSON.stringify({ email, groups: [GROUPE_CARNET] }),
      }),
  };
}

/**
 * confie : MailerLite envoie le lien. service : à envoyer par Resend, sans
 * inscription à faire. echec : inscription non faite, à envoyer par Resend.
 * incertain : MailerLite l'a peut-être prise, donc surtout pas de second envoi.
 */
type Issue = "confie" | "service" | "echec" | "incertain";

async function confierAMailerLite(
  client: ReturnType<typeof clientMailerLite>,
  email: string,
  memoire: Memoire,
  trace: string,
): Promise<Issue> {
  let abonne: Awaited<ReturnType<typeof client.lire>>;
  try {
    const [active, lu] = await Promise.all([client.automatisationActive(), client.lire(email)]);
    if (!active) {
      console.error("[carnet] automatisation MailerLite désactivée");
      return "echec";
    }
    abonne = lu;
  } catch {
    // Rien n'a encore été écrit : Resend peut prendre le relais sans doublon.
    console.error("[carnet] MailerLite injoignable");
    return "echec";
  }
  if (abonne?.statut === "unsubscribed") return "service";
  if (abonne && abonne.statut !== "active") return "echec";
  if (abonne?.membre) return "service";

  // Noté avant d'écrire : si tout s'arrête ici, la demande suivante vérifiera.
  await memoire.noter(trace, MEMOIRE_MS);
  let sansReponse = false;
  let relue = false;
  for (let essai = 0; essai < 2; essai++) {
    try {
      const res = await client.rejoindre(email);
      if (res.ok) return "confie";
      console.error("[carnet] MailerLite", res.status);
      if (res.status < 500 && res.status !== 408 && !sansReponse) {
        await memoire.oublier(trace);
        return "echec";
      }
      // Une passerelle a répondu à la place de MailerLite.
      if (res.status !== 500 && res.status !== 503) sansReponse = true;
    } catch {
      sansReponse = true;
    }
    try {
      if ((await client.lire(email))?.membre) return "confie";
      relue = true;
    } catch {
      relue = false;
    }
  }
  if (sansReponse || !relue) {
    console.error("[carnet] MailerLite : inscription incertaine");
    return "incertain";
  }
  await memoire.oublier(trace);
  return "echec";
}

async function envoyerParResend(
  env: EnvServeur,
  email: string,
  empreinte: string,
  newsletter: EtatNewsletter,
  appeler: Fetch,
): Promise<ResultatEnvoi> {
  const { html, texte } = composerMailCarnet();
  try {
    const res = await appeler("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env["RESEND_API_KEY"]}`,
        "Content-Type": "application/json",
        // Resend ignore pendant 24 h un second envoi portant la même clé. Le
        // contenu doit rester identique d'un envoi à l'autre, sinon il refuse.
        "Idempotency-Key": `carnet-invitation-${empreinte}`,
      },
      signal: AbortSignal.timeout(DELAI_MAX_MS),
      body: JSON.stringify({
        from: "Laetitia de Nowadays <notifications@nowadaysagency.com>",
        to: [email],
        reply_to: "laetitia@nowadaysagency.com",
        subject: OBJET_MAIL,
        html,
        text: texte,
      }),
    });
    if (res.ok) return { etat: "envoye", newsletter };
    console.error("[carnet] Resend", res.status);
    return { etat: res.status === 429 ? "limite" : "erreur" };
  } catch {
    // Peut-être parti. Réessayer est sans risque grâce à la clé ci-dessus.
    console.error("[carnet] Resend sans réponse");
    return { etat: "incertain" };
  }
}

async function envoyerLeLien(
  demande: DemandeCarnet,
  env: EnvServeur,
  memoire: Memoire,
  appeler: Fetch,
): Promise<ResultatEnvoi> {
  const email = demande.email.trim().toLowerCase();
  const empreinte = signer(env, `adresse|${email}`);
  const verrou = `verrou:${empreinte}`;
  const trace = `mailerlite:${empreinte}`;
  const cle = env["MAILERLITE_API_KEY"];
  const client = cle ? clientMailerLite(cle, appeler) : null;
  if (!client) console.error("[carnet] réglage manquant : MAILERLITE_API_KEY");

  // Deux demandes au même instant pour la même adresse : une seule est traitée.
  if (!(await memoire.noter(verrou, VERROU_MS))) return { etat: "incertain" };
  try {
    // Confiée à MailerLite depuis moins de 24 h : on vérifie avant tout envoi.
    if (await memoire.connait(trace)) {
      try {
        if (!client) return { etat: "incertain" };
        if ((await client.lire(email))?.membre) {
          return { etat: "envoye", newsletter: demande.newsletter ? "demandee" : "aucune" };
        }
      } catch {
        return { etat: "incertain" };
      }
      await memoire.oublier(trace);
    }

    let newsletter: EtatNewsletter = "aucune";
    if (demande.newsletter) {
      const issue = client ? await confierAMailerLite(client, email, memoire, trace) : "echec";
      if (issue === "confie") return { etat: "envoye", newsletter: "demandee" };
      if (issue === "incertain") return { etat: "incertain" };
      newsletter = issue === "service" ? "demandee" : "echec";
    }
    return await envoyerParResend(env, email, empreinte, newsletter, appeler);
  } finally {
    // S'il ne s'efface pas, le verrou expire de lui-même.
    await memoire.oublier(verrou).catch(() => {});
  }
}

export async function traiterDemande(
  demande: DemandeCarnet,
  requete: { url: string; entetes: Headers },
  env: EnvServeur,
  autoriser: Autoriser,
  memoire: Memoire,
  appeler: Fetch = fetch,
  maintenant = Date.now(),
): Promise<ResultatEnvoi> {
  const mode = modeEnvoi(env, requete.url);
  if (mode !== "actif") return { etat: mode };
  // Exige https://nowadaysagency.com, protocole compris.
  if (requete.entetes.get("origin") !== SITE_ORIGIN) return { etat: "erreur" };
  // Robot pris au champ piège : on fait semblant que tout va bien.
  if (demande.site) return { etat: "envoye", newsletter: "aucune" };

  const jeton = etatJeton(env, demande.jeton, maintenant);
  if (jeton === "expire") return { etat: "expire" };
  if (jeton === "invalide") return { etat: "erreur" };

  // Sans limite vérifiable, rien ne part.
  const visiteur = empreinteVisiteur(env, requete.entetes, maintenant);
  if (!visiteur) {
    console.error("[carnet] visiteur non identifiable : envoi refusé");
    return { etat: "pause" };
  }
  try {
    if (!(await autoriser(visiteur))) return { etat: "limite" };
  } catch {
    console.error("[carnet] limite anti-abus indisponible : envoi refusé");
    return { etat: "pause" };
  }

  try {
    return await envoyerLeLien(demande, env, memoire, appeler);
  } catch {
    console.error("[carnet] mémoire anti-doublon indisponible : envoi refusé");
    return { etat: "pause" };
  }
}
