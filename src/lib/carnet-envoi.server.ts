import { createHash, createHmac, timingSafeEqual } from "node:crypto";

import { BOUTON_MAIL, OBJET_MAIL, TEXTE_MAIL } from "@/lib/carnet-invitation";
import { SITE_ORIGIN } from "@/lib/site";

/*
 * Envoi du lien du petit carnet par Resend. DÉSACTIVÉ par défaut.
 *
 * Rien ne part tant que ces conditions ne sont pas TOUTES réunies :
 *  - la variable serveur CARNET_ENVOI_ACTIF vaut exactement « oui » ;
 *  - la requête arrive sur le domaine de production (jamais un aperçu ni un
 *    brouillon, même s'ils partagent les secrets du projet) ;
 *  - RESEND_API_KEY et MESURE_SEL (signature du jeton) sont présentes.
 *
 * Ce module ne journalise jamais une adresse e-mail.
 *
 * Limite connue, à traiter avant d'activer : sans base de données, rien ne
 * plafonne le nombre d'adresses DIFFÉRENTES qu'un même robot peut saisir.
 */

export type EnvServeur = Record<string, string | undefined>;
export type ResultatEnvoi = { etat: "simulation" | "envoye" | "expire" | "erreur" };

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
// Même groupe que les autres formulaires « newsletter » du site.
const GROUPE_MEGAPHONE = "168045674357589073";
const MAILERLITE = "https://connect.mailerlite.com/api/subscribers";

export function envoiActif(env: EnvServeur, urlRequete: string): boolean {
  return (
    env["CARNET_ENVOI_ACTIF"] === "oui" &&
    new URL(urlRequete).hostname === HOTE_PRODUCTION &&
    Boolean(env["RESEND_API_KEY"]) &&
    Boolean(env["MESURE_SEL"])
  );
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
        <p style="font-size:13px;line-height:1.5;margin:0">Vous recevez ce message parce que cette adresse a été saisie sur nowadaysagency.com. Si ce n’est pas vous, ignorez-le : vous n’êtes inscrit·e à rien.</p>
      </div>
    </div>`;
  const texte = `Bonjour,\n\n${TEXTE_MAIL}\n\n${BOUTON_MAIL} : ${LIEN_CARNET}\n\nLaetitia\n\nVous recevez ce message parce que cette adresse a été saisie sur nowadaysagency.com. Si ce n’est pas vous, ignorez-le : vous n’êtes inscrit·e à rien.`;
  return { html, texte };
}

/*
 * Inscription au Mégaphone, seulement si la case a été cochée. On regarde
 * d'abord si la personne existe : quelqu'un qui s'est désinscrit (ou dont
 * l'adresse est en erreur) reste tel quel. Jamais de paramètre `resubscribe`.
 */
async function inscrireMegaphone(env: EnvServeur, email: string, appeler: Fetch) {
  const cle = env["MAILERLITE_API_KEY"];
  if (!cle) return;
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: `Bearer ${cle}`,
  };

  const recherche = await appeler(`${MAILERLITE}/${encodeURIComponent(email)}`, { headers });
  let res: Response;
  if (recherche.status === 404) {
    res = await appeler(MAILERLITE, {
      method: "POST",
      headers,
      body: JSON.stringify({ email, groups: [GROUPE_MEGAPHONE] }),
    });
  } else if (recherche.ok) {
    const { data } = (await recherche.json()) as { data?: { id?: string; status?: string } };
    if (data?.status !== "active" || !data.id) return;
    res = await appeler(`${MAILERLITE}/${encodeURIComponent(data.id)}/groups/${GROUPE_MEGAPHONE}`, {
      method: "POST",
      headers,
    });
  } else {
    res = recherche;
  }
  if (!res.ok) console.error("[carnet] MailerLite", res.status);
}

export async function traiterDemande(
  demande: DemandeCarnet,
  requete: { url: string; origine: string | null },
  env: EnvServeur,
  appeler: Fetch = fetch,
  maintenant = Date.now(),
): Promise<ResultatEnvoi> {
  if (!envoiActif(env, requete.url)) return { etat: "simulation" };
  if (requete.origine !== SITE_ORIGIN) return { etat: "erreur" };
  // Robot pris au champ piège : on fait semblant que tout va bien.
  if (demande.site) return { etat: "envoye" };

  const jeton = etatJeton(env, demande.jeton, maintenant);
  if (jeton === "expire") return { etat: "expire" };
  if (jeton === "invalide") return { etat: "erreur" };

  const email = demande.email.trim().toLowerCase();
  const jour = new Date(maintenant).toISOString().slice(0, 10);
  // Resend ignore pendant 24 h un second envoi portant la même clé : une
  // adresse reçoit donc au plus un e-mail par jour, sans rien stocker ici.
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
      return { etat: "erreur" };
    }
  } catch {
    console.error("[carnet] Resend injoignable");
    return { etat: "erreur" };
  }

  if (demande.newsletter) {
    try {
      await inscrireMegaphone(env, email, appeler);
    } catch {
      // L'e-mail du carnet est parti : la newsletter ne doit pas le masquer.
      console.error("[carnet] MailerLite injoignable");
    }
  }
  return { etat: "envoye" };
}
