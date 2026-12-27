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

/** Faux réseau : note les appels, ne contacte personne. */
function reseau(
  options: { abonne?: { status: string }; resend?: number; mailerlite?: number } = {},
) {
  const appels: Array<{ url: string; methode: string; corps: Record<string, unknown> }> = [];
  const appeler = async (url: string, init: RequestInit) => {
    appels.push({
      url,
      methode: init.method ?? "GET",
      corps: init.body ? JSON.parse(String(init.body)) : {},
    });
    if (url.includes("resend")) return Response.json({}, { status: options.resend ?? 200 });
    if (!init.method) {
      return options.abonne
        ? Response.json({ data: { id: "42", ...options.abonne } })
        : new Response("{}", { status: 404 });
    }
    return Response.json({}, { status: options.mailerlite ?? 200 });
  };
  return { appels, appeler };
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

  test("échec de Resend : pas d'envoi annoncé, pas d'inscription", async () => {
    const { appels, appeler } = reseau({ resend: 500 });
    expect(await demander(true, appeler)).toEqual({ etat: "erreur" });
    expect(appels).toHaveLength(1);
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
  test("une personne désinscrite n'est jamais réinscrite", async () => {
    const { appels, appeler } = reseau({ abonne: { status: "unsubscribed" } });
    await demander(true, appeler);
    const mailerlite = appels.filter((a) => a.url.includes("mailerlite"));
    expect(mailerlite.map((a) => a.methode)).toEqual(["GET"]);
  });

  test("nouvelle personne consentante : seul groupe newsletter, sans resubscribe", async () => {
    const { appels, appeler } = reseau();
    expect(await demander(true, appeler)).toEqual({ etat: "envoye", newsletter: "demandee" });
    const ajout = appels.find((a) => a.url.includes("mailerlite") && a.methode === "POST");
    expect(ajout?.corps).toEqual({
      email: "personne@example.com",
      groups: ["168045674357589073"],
    });
  });

  test("personne déjà active : ajoutée au groupe sans toucher aux autres", async () => {
    const { appels, appeler } = reseau({ abonne: { status: "active" } });
    await demander(true, appeler);
    expect(appels.at(-1)?.url).toEndWith("/subscribers/42/groups/168045674357589073");
    expect(appels.at(-1)?.corps).toEqual({});
  });

  test("échec de MailerLite : signalé, pas annoncé comme une inscription", async () => {
    const { appeler } = reseau({ mailerlite: 500 });
    expect(await demander(true, appeler)).toEqual({ etat: "envoye", newsletter: "echec" });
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
