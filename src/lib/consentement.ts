/*
 * Google Analytics, chargé seulement après un « oui ».
 *
 * Google Analytics dépose des cookies : la CNIL demande un accord avant. Tant
 * que la personne n'a pas accepté, rien n'est chargé et rien ne part chez
 * Google. La mesure maison (mesure.server.ts) est à part : sans cookie, elle
 * continue de tourner pour tout le monde.
 *
 * Les changements de page sont comptés par Google lui-même (« Mesures
 * améliorées », événements de l'historique, actif dans la propriété). Ne pas
 * envoyer de page_view à la main : chaque page compterait double.
 */

const ID_MESURE = "G-PCNL3HZRQ0";
const CLE = "nowadays-cookies";
const JOUR = 86_400_000;
// On repose la question au bout de six mois, que la réponse soit oui ou non.
const DUREE_CHOIX = 182 * JOUR;
// 13 mois, sans prolongation à chaque visite.
const DUREE_COOKIE_S = 395 * 86_400;
// Seul le vrai site est mesuré, ni les aperçus de Lovable ni le développement.
const DOMAINES = ["nowadaysagency.com", "www.nowadaysagency.com"];

export type Choix = "oui" | "non";

type FenetreGoogle = Window & {
  dataLayer?: unknown[];
  [cle: `ga-disable-${string}`]: boolean | undefined;
};

export function lireChoix(): Choix | null {
  try {
    const lu = JSON.parse(localStorage.getItem(CLE) ?? "null") as {
      choix?: unknown;
      date?: unknown;
    } | null;
    if (!lu || (lu.choix !== "oui" && lu.choix !== "non")) return null;
    if (typeof lu.date !== "number" || Date.now() - lu.date > DUREE_CHOIX) return null;
    return lu.choix;
  } catch {
    return null;
  }
}

export function garderChoix(choix: Choix) {
  try {
    localStorage.setItem(CLE, JSON.stringify({ choix, date: Date.now() }));
  } catch {
    /* stockage bloqué : la question reviendra à la prochaine visite */
  }
}

let charge = false;

export function activerGoogle() {
  if (!DOMAINES.includes(window.location.hostname)) return;
  const w = window as unknown as FenetreGoogle;
  w[`ga-disable-${ID_MESURE}`] = false;
  if (charge) return;
  charge = true;

  const file = (w.dataLayer = w.dataLayer ?? []);
  // gtag.js attend l'objet `arguments` lui-même, pas un tableau.
  function gtag(..._: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    file.push(arguments);
  }
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", ID_MESURE, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: DUREE_COOKIE_S,
    cookie_update: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID_MESURE}`;
  document.head.appendChild(script);
}

/** Coupe l'envoi tout de suite et efface les cookies déjà posés (_ga, _ga_…). */
export function couperGoogle() {
  const w = window as unknown as FenetreGoogle;
  w[`ga-disable-${ID_MESURE}`] = true;
  const domaine = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split(";")) {
    const nom = cookie.split("=")[0].trim();
    if (nom !== "_ga" && !nom.startsWith("_ga_")) continue;
    for (const portee of ["", `; domain=${domaine}`, `; domain=.${domaine}`]) {
      document.cookie = `${nom}=; path=/; max-age=0${portee}`;
    }
  }
}

/* --- Rouvrir la question depuis le pied de page ------------------------- */

const ROUVRIR = "nowadays:cookies";

export function rouvrirQuestion() {
  window.dispatchEvent(new Event(ROUVRIR));
}

export function surReouverture(action: () => void) {
  window.addEventListener(ROUVRIR, action);
  return () => window.removeEventListener(ROUVRIR, action);
}
