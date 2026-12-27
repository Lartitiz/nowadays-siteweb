// Lancer avec : bun test tests
import { describe, expect, test } from "bun:test";

import { composerInvitation, detecterSujet, ideesPour } from "../src/lib/carnet-invitation";
import {
  creerJeton,
  empreinteVisiteur,
  modeEnvoi,
  traiterDemande,
  type Autoriser,
  type EnvServeur,
  type Memoire,
} from "../src/lib/carnet-envoi.server";

const T = Date.UTC(2026, 11, 27, 12);
const PROD = "https://nowadaysagency.com";
const APERCUS = [
  "https://id-preview--x.lovable.app",
  "https://id-preview-1--x.lovable.app",
  "https://web-move-mentor.lovable.app",
  "https://nowadaysagency.com.exemple.fr",
  "http://localhost:8080",
];
// Aucune variable d'activation : la production est active par le code.
const ENV: EnvServeur = {
  RESEND_API_KEY: "cle-de-test",
  MAILERLITE_API_KEY: "cle-de-test",
  MESURE_SEL: "sel-de-test",
  SUPABASE_URL: "https://base.test",
  SUPABASE_SERVICE_ROLE_KEY: "cle-de-test",
};

const CARNET = "208024609073661151";
const NEWSLETTER = "168045674357589073";

type Abonne = { status: string; groups: string[] };
type Panne = "coupure" | "perdue" | number;

/**
 * Faux Resend et faux MailerLite, sans contacter personne. `ecritures` donne le
 * sort de chaque inscription : un code HTTP, « coupure » (jamais arrivée) ou
 * « perdue » (faite, mais la réponse se perd).
 */
function reseau(
  options: {
    abonne?: Abonne;
    automatisation?: boolean;
    resend?: number | "coupure";
    lecture?: number;
    ecritures?: Panne[];
  } = {},
) {
  const appels: Array<{ url: string; methode: string; corps: Record<string, unknown> }> = [];
  const etat = { abonne: options.abonne ?? null, lecture: options.lecture ?? 200 };
  const ecritures = [...(options.ecritures ?? [])];
  const resend = new Set<string>();
  let automatisation = 0;

  const appeler = async (url: string, init: RequestInit) => {
    const corps = init.body ? JSON.parse(String(init.body)) : {};
    appels.push({ url, methode: init.method ?? "GET", corps });
    if (url.includes("resend")) {
      if (options.resend === "coupure") throw new Error("coupure");
      if (options.resend) return new Response("{}", { status: options.resend });
      resend.add(new Headers(init.headers).get("idempotency-key") ?? "");
      return Response.json({});
    }
    if (url.includes("/automations/")) {
      return Response.json({ data: { enabled: options.automatisation ?? true } });
    }
    if (!init.method) {
      if (etat.lecture !== 200) return new Response("{}", { status: etat.lecture });
      if (!etat.abonne) return new Response("{}", { status: 404 });
      const groups = etat.abonne.groups.map((id) => ({ id }));
      return Response.json({ data: { id: "42", status: etat.abonne.status, groups } });
    }
    const panne = ecritures.shift();
    if (panne === "coupure") throw new Error("coupure");
    if (typeof panne === "number") return new Response("{}", { status: panne });
    etat.abonne ??= { status: "active", groups: [] };
    if (etat.abonne.status !== "active") return new Response("{}", { status: 422 });
    if (!etat.abonne.groups.includes(CARNET)) {
      etat.abonne.groups.push(CARNET);
      automatisation++;
    }
    if (panne === "perdue") throw new Error("coupure");
    return Response.json({ data: {} });
  };
  return {
    appels,
    appeler,
    etat,
    /** E-mails que la personne reçoit, par prestataire. */
    recus: () => ({ resend: resend.size, mailerlite: automatisation }),
    ecrituresMailerLite: () =>
      appels.filter((a) => a.url.includes("mailerlite") && a.methode !== "GET"),
  };
}

function memoireDeTest(): Memoire & { cles: Set<string> } {
  const cles = new Set<string>();
  return {
    cles,
    noter: async (cle) => !cles.has(cle) && Boolean(cles.add(cle)),
    connait: async (cle) => cles.has(cle),
    oublier: async (cle) => void cles.delete(cle),
  };
}

function demander(
  newsletter: boolean,
  appeler: (u: string, i: RequestInit) => Promise<Response>,
  extra: {
    env?: EnvServeur;
    origine?: string;
    site?: string;
    jeton?: string;
    ip?: string;
    autoriser?: Autoriser;
    memoire?: Memoire;
  } = {},
) {
  const env = extra.env ?? ENV;
  const origine = extra.origine ?? PROD;
  return traiterDemande(
    {
      email: "Personne@Example.com",
      newsletter,
      jeton: extra.jeton ?? creerJeton(env, T - 10_000),
      site: extra.site,
    },
    {
      url: `${origine}/_serverFn/x`,
      entetes: new Headers({ origin: origine, "cf-connecting-ip": extra.ip ?? "203.0.113.7" }),
    },
    env,
    extra.autoriser ?? (async () => true),
    extra.memoire ?? memoireDeTest(),
    appeler,
    T,
  );
}

describe("envoi du lien", () => {
  test("actif en production sans variable d'activation, un seul destinataire", async () => {
    const { appels, appeler } = reseau();
    expect(await demander(false, appeler)).toEqual({ etat: "envoye", newsletter: "aucune" });
    expect(appels.map((a) => a.url)).toEqual(["https://api.resend.com/emails"]);
    expect(appels[0]?.corps["to"]).toEqual(["personne@example.com"]);
    expect(appels[0]?.corps["text"]).toContain(`${PROD}/carnet/invitation?etape=titre`);
  });

  test("jamais hors du domaine de production", async () => {
    const { appels, appeler } = reseau();
    for (const origine of APERCUS) {
      expect(await demander(true, appeler, { origine })).toEqual({ etat: "simulation" });
    }
    expect(appels).toEqual([]);
  });

  test("production en http ou page d'un autre site : refusé", async () => {
    const { appels, appeler } = reseau();
    const res = await demander(true, appeler, { origine: "http://nowadaysagency.com" });
    expect(res).toEqual({ etat: "erreur" });
    expect(appels).toEqual([]);
  });

  test("coupure serveur ou réglage manquant : en pause", async () => {
    const { appels, appeler } = reseau();
    const coupe = { ...ENV, CARNET_ENVOI_COUPE: "oui" };
    expect(await demander(true, appeler, { env: coupe })).toEqual({ etat: "pause" });
    expect(modeEnvoi({ ...ENV, RESEND_API_KEY: undefined }, PROD)).toBe("pause");
    expect(modeEnvoi({ ...ENV, SUPABASE_SERVICE_ROLE_KEY: undefined }, PROD)).toBe("pause");
    expect(appels).toEqual([]);
  });

  test("robot, jeton falsifié ou périmé : rien ne part", async () => {
    const { appels, appeler } = reseau();
    await demander(true, appeler, { site: "spam" });
    expect(await demander(true, appeler, { jeton: `${T - 9000}.faux` })).toEqual({
      etat: "erreur",
    });
    const vieux = creerJeton(ENV, T - 24 * 3600 * 1000);
    expect(await demander(true, appeler, { jeton: vieux })).toEqual({ etat: "expire" });
    expect(appels).toEqual([]);
  });

  test("échec de Resend : pas d'envoi annoncé", async () => {
    expect(await demander(false, reseau({ resend: 500 }).appeler)).toEqual({ etat: "erreur" });
    expect(await demander(false, reseau({ resend: "coupure" }).appeler)).toEqual({
      etat: "incertain",
    });
  });

  test("demande répétée sans la case : une seule clé Resend, donc un seul e-mail", async () => {
    const { appeler, recus } = reseau();
    const memoire = memoireDeTest();
    await demander(false, appeler, { memoire });
    await demander(false, appeler, { memoire });
    expect(recus()).toEqual({ resend: 1, mailerlite: 0 });
  });
});

describe("limite anti-abus", () => {
  test("plafond atteint ou limite indisponible : rien ne part", async () => {
    const { appels, appeler } = reseau();
    expect(await demander(true, appeler, { autoriser: async () => false })).toEqual({
      etat: "limite",
    });
    const panne = () => Promise.reject(new Error("base injoignable"));
    expect(await demander(true, appeler, { autoriser: panne })).toEqual({ etat: "pause" });
    expect(await demander(true, appeler, { ip: "" })).toEqual({ etat: "pause" });
    const memoire = { ...memoireDeTest(), noter: panne };
    expect(await demander(true, appeler, { memoire })).toEqual({ etat: "pause" });
    expect(appels).toEqual([]);
  });

  test("l'empreinte cache l'IP, change chaque jour et regroupe un réseau IPv6", () => {
    const de = (ip: string, t = T) =>
      empreinteVisiteur(ENV, new Headers({ "cf-connecting-ip": ip }), t);
    expect(de("203.0.113.7")).toMatch(/^[0-9a-f]{64}$/);
    expect(de("203.0.113.7")).not.toBe(de("203.0.113.8"));
    expect(de("203.0.113.7")).not.toBe(de("203.0.113.7", T + 86_400_000));
    expect(de("2001:db8:0:1::5")).toBe(de("2001:db8:0:1:aaaa:bbbb:cccc:dddd"));
    expect(de("2001:db8:0:1::5")).not.toBe(de("2001:db8:0:2::5"));
  });
});

describe("La Voix Off", () => {
  const ENVOYE = { etat: "envoye", newsletter: "demandee" } as const;

  test("case cochée : MailerLite envoie seul, uniquement par le groupe du carnet", async () => {
    const { appeler, recus, ecrituresMailerLite } = reseau();
    expect(await demander(true, appeler)).toEqual(ENVOYE);
    expect(recus()).toEqual({ resend: 0, mailerlite: 1 });
    expect(ecrituresMailerLite().map((a) => a.corps)).toEqual([
      { email: "personne@example.com", groups: [CARNET] },
    ]);
  });

  test("déjà abonnée à la newsletter : rejoint aussi le groupe du carnet", async () => {
    const { appeler, recus, etat } = reseau({
      abonne: { status: "active", groups: [NEWSLETTER] },
    });
    expect(await demander(true, appeler)).toEqual(ENVOYE);
    expect(recus()).toEqual({ resend: 0, mailerlite: 1 });
    expect(etat.abonne?.groups).toEqual([NEWSLETTER, CARNET]);
  });

  test("désinscrite ou déjà dans le groupe du carnet : Resend seul, rien n'est écrit", async () => {
    for (const abonne of [
      { status: "unsubscribed", groups: [NEWSLETTER] },
      { status: "active", groups: [CARNET] },
    ]) {
      const { appeler, recus, ecrituresMailerLite } = reseau({ abonne });
      expect(await demander(true, appeler)).toEqual(ENVOYE);
      expect(recus()).toEqual({ resend: 1, mailerlite: 0 });
      expect(ecrituresMailerLite()).toEqual([]);
    }
  });

  test("demande répétée, case cochée ou non : pas de second e-mail", async () => {
    const { appeler, recus } = reseau();
    const memoire = memoireDeTest();
    await demander(true, appeler, { memoire });
    expect(await demander(true, appeler, { memoire })).toEqual(ENVOYE);
    expect(await demander(false, appeler, { memoire })).toEqual({
      etat: "envoye",
      newsletter: "aucune",
    });
    expect(recus()).toEqual({ resend: 0, mailerlite: 1 });
  });

  test("double envoi simultané : une seule demande traitée", async () => {
    const { appeler, recus } = reseau();
    const memoire = memoireDeTest();
    const res = await Promise.all([1, 2, 3].map(() => demander(true, appeler, { memoire })));
    expect(res.map((x) => x.etat).sort()).toEqual(["envoye", "incertain", "incertain"]);
    expect(recus()).toEqual({ resend: 0, mailerlite: 1 });
  });

  test("MailerLite indisponible, refus ou parcours désactivé : Resend, inscription non annoncée", async () => {
    for (const options of [
      { lecture: 500 },
      { ecritures: [422] },
      { ecritures: [429] },
      { ecritures: [500, 503] },
      { automatisation: false },
      { abonne: { status: "bounced", groups: [] } },
    ]) {
      const { appeler, recus } = reseau(options);
      expect(await demander(true, appeler)).toEqual({ etat: "envoye", newsletter: "echec" });
      expect(recus()).toEqual({ resend: 1, mailerlite: 0 });
    }
    const { appeler, recus } = reseau();
    const env = { ...ENV, MAILERLITE_API_KEY: undefined };
    expect(await demander(true, appeler, { env })).toEqual({ etat: "envoye", newsletter: "echec" });
    expect(recus()).toEqual({ resend: 1, mailerlite: 0 });
  });

  test("réponse de MailerLite perdue : relue, pas d'envoi par Resend", async () => {
    const { appeler, recus } = reseau({ ecritures: ["perdue"] });
    expect(await demander(true, appeler)).toEqual(ENVOYE);
    expect(recus()).toEqual({ resend: 0, mailerlite: 1 });
  });

  test("doute persistant : rien d'autre ne part, puis la demande suivante tranche", async () => {
    const { appeler, recus } = reseau({ ecritures: ["coupure", 504] });
    const memoire = memoireDeTest();
    expect(await demander(true, appeler, { memoire })).toEqual({ etat: "incertain" });
    expect(recus()).toEqual({ resend: 0, mailerlite: 0 });
    expect(await demander(true, appeler, { memoire })).toEqual(ENVOYE);
    expect(recus()).toEqual({ resend: 0, mailerlite: 1 });
  });

  test("inscrite puis MailerLite tombe : toujours aucun doublon", async () => {
    const { appeler, recus, etat } = reseau();
    const memoire = memoireDeTest();
    await demander(true, appeler, { memoire });
    etat.lecture = 503;
    expect(await demander(false, appeler, { memoire })).toEqual({ etat: "incertain" });
    expect(recus()).toEqual({ resend: 0, mailerlite: 1 });
  });

  test("la mémoire ne contient jamais l'adresse en clair", async () => {
    const memoire = memoireDeTest();
    await demander(true, reseau().appeler, { memoire });
    expect([...memoire.cles]).toEqual([expect.stringMatching(/^mailerlite:[0-9a-f]{64}$/)]);
  });
});

describe("le carnet", () => {
  test("reconnaît les sujets", () => {
    expect(detecterSujet("Atelier de cuisine végétale")).toBe("cuisine");
    expect(detecterSujet("Vernissage de printemps")).toBe("vernissage");
    expect(detecterSujet("Cours de COUTURE")).toBe("couture");
    expect(detecterSujet("Initiation à la céramique")).toBe("ceramique");
    expect(detecterSujet("Rencontre de quartier")).toBe("autre");
    expect(ideesPour("apres", "Poterie")[0]).toContain("tasse");
  });

  test("le brouillon reprend les réponses et appelle à réserver", () => {
    const texte = composerInvitation({
      titre: "atelier lasagnes",
      apres: "Qui aura la dernière part dimanche ?",
      pourquoi: "",
      surplace: "apportez votre recette",
    });
    expect(texte).toBe(
      "Qui aura la dernière part dimanche ?\n\nApportez votre recette.\n\nAtelier lasagnes.\nÉcrivez-moi pour réserver.",
    );
  });
});
