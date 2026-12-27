import { createHash, createHmac, timingSafeEqual } from "node:crypto";

import { BOUTON_MAIL, OBJET_MAIL, TEXTE_MAIL } from "@/lib/carnet-invitation";
import { SITE_ORIGIN } from "@/lib/site";

/*
 * Envoi du lien du petit carnet par Resend.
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
  | { etat: "simulation" | "pause" | "expire" | "limite" | "erreur" }
  | { etat: "envoye"; newsletter: EtatNewsletter };

/** Réserve un envoi pour cette empreinte. `false` si un plafond est atteint. */
export type Autoriser = (visiteur: string) => Promise<boolean>;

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
// Même groupe que les autres formulaires « newsletter » du site. La Voix Off
// s'appelait Le Mégaphone ; dans MailerLite : « Newsletter sans email de bienvenue ».
const GROUPE_NEWSLETTER = "168045674357589073";
const MAILERLITE = "https://connect.mailerlite.com/api/subscribers";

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

/*
 * Inscription à La Voix Off, seulement si la case a été cochée. On regarde
 * d'abord si la personne existe : quelqu'un qui s'est désinscrit (ou dont
 * l'adresse est en erreur) reste tel quel. Jamais de paramètre `resubscribe`.
 * Les autres groupes de la personne ne changent pas.
 */
async function inscrireNewsletter(
  env: EnvServeur,
  email: string,
  appeler: Fetch,
): Promise<EtatNewsletter> {
  const cle = env["MAILERLITE_API_KEY"];
  if (!cle) {
    console.error("[carnet] réglage manquant : MAILERLITE_API_KEY");
    return "echec";
  }
  const init = {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${cle}`,
    },
    signal: AbortSignal.timeout(DELAI_MAX_MS),
  };

  const recherche = await appeler(`${MAILERLITE}/${encodeURIComponent(email)}`, init);
  let res: Response;
  if (recherche.status === 404) {
    res = await appeler(MAILERLITE, {
      ...init,
      method: "POST",
      body: JSON.stringify({ email, groups: [GROUPE_NEWSLETTER] }),
    });
  } else if (recherche.ok) {
    const { data } = (await recherche.json()) as { data?: { id?: string; status?: string } };
    if (data?.status === "unsubscribed") return "demandee";
    if (data?.status !== "active" || !data.id) return "echec";
    res = await appeler(
      `${MAILERLITE}/${encodeURIComponent(data.id)}/groups/${GROUPE_NEWSLETTER}`,
      { ...init, method: "POST" },
    );
  } else {
    res = recherche;
  }
  if (res.ok) return "demandee";
  console.error("[carnet] MailerLite", res.status);
  return "echec";
}

export async function traiterDemande(
  demande: DemandeCarnet,
  requete: { url: string; entetes: Headers },
  env: EnvServeur,
  autoriser: Autoriser,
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

  const email = demande.email.trim().toLowerCase();
  const jour = new Date(maintenant).toISOString().slice(0, 10);
  // Resend ignore pendant 24 h un second envoi portant la même clé : une
  // adresse reçoit donc au plus un e-mail par jour, sans rien stocker ici.
  // Le contenu doit rester identique d'un envoi à l'autre, sinon Resend refuse.
  const cleUnique = createHash("sha256")
    .update(`${env["MESURE_SEL"]}|${jour}|${email}`)
    .digest("hex");
  const { html, texte } = composerMailCarnet();

  try {
    const res = await appeler("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env["RESEND_API_KEY"]}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `carnet-invitation-${cleUnique}`,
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
    if (!res.ok) {
      console.error("[carnet] Resend", res.status);
      return { etat: res.status === 429 ? "limite" : "erreur" };
    }
  } catch {
    console.error("[carnet] Resend injoignable");
    return { etat: "erreur" };
  }

  if (!demande.newsletter) return { etat: "envoye", newsletter: "aucune" };
  try {
    return { etat: "envoye", newsletter: await inscrireNewsletter(env, email, appeler) };
  } catch {
    // L'e-mail du carnet est parti : on le dit, et on dit aussi l'échec.
    console.error("[carnet] MailerLite injoignable");
    return { etat: "envoye", newsletter: "echec" };
  }
}
