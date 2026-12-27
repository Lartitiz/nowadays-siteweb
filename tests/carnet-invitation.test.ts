// Lancer avec : bun test tests
import { describe, expect, test } from "bun:test";

import { composerInvitation, detecterSujet, ideesPour } from "../src/lib/carnet-invitation";
import { creerJeton, traiterDemande, type EnvServeur } from "../src/lib/carnet-envoi.server";

const T = Date.UTC(2026, 11, 27, 12);
const ACTIF: EnvServeur = {
  CARNET_ENVOI_ACTIF: "oui",
  RESEND_API_KEY: "cle-de-test",
  MAILERLITE_API_KEY: "cle-de-test",
  MESURE_SEL: "sel-de-test",
};
const PROD = "https://nowadaysagency.com";

function reseau(abonne?: { status: string }) {
  const appels: Array<{ url: string; methode: string; corps: Record<string, unknown> }> = [];
  const appeler = async (url: string, init: RequestInit) => {
    appels.push({
      url,
      methode: init.method ?? "GET",
      corps: init.body ? JSON.parse(String(init.body)) : {},
    });
    if (url.includes("mailerlite") && !init.method) {
      return abonne
        ? Response.json({ data: { id: "42", ...abonne } })
        : new Response("{}", { status: 404 });
    }
    return Response.json({ id: "1" });
  };
  return { appels, appeler };
}

function demander(
  env: EnvServeur,
  newsletter: boolean,
  appeler: (u: string, i: RequestInit) => Promise<Response>,
  origine = PROD,
  extra: { site?: string; jeton?: string } = {},
) {
  return traiterDemande(
    {
      email: "Personne@Example.com",
      newsletter,
      jeton: extra.jeton ?? creerJeton(env, T - 10_000),
      site: extra.site,
    },
    { url: `${origine}/_serverFn/x`, origine },
    env,
    appeler,
    T,
  );
}

describe("envoi du lien", () => {
  test("désactivé par défaut : aucun appel extérieur", async () => {
    const { appels, appeler } = reseau();
    const env = { ...ACTIF, CARNET_ENVOI_ACTIF: undefined };
    expect(await demander(env, true, appeler)).toEqual({ etat: "simulation" });
    expect(appels).toEqual([]);
  });

  test("jamais depuis un aperçu, même variable activée", async () => {
    const { appels, appeler } = reseau();
    const res = await demander(ACTIF, true, appeler, "https://id-preview--x.lovable.app");
    expect(res).toEqual({ etat: "simulation" });
    expect(appels).toEqual([]);
  });

  test("activé : un seul destinataire, lien de production", async () => {
    const { appels, appeler } = reseau();
    expect(await demander(ACTIF, false, appeler)).toEqual({ etat: "envoye" });
    expect(appels.map((a) => a.url)).toEqual(["https://api.resend.com/emails"]);
    expect(appels[0]?.corps["to"]).toEqual(["personne@example.com"]);
    expect(appels[0]?.corps["text"]).toContain(`${PROD}/carnet/invitation?etape=titre`);
  });

  test("robot, jeton falsifié ou périmé : rien ne part", async () => {
    const { appels, appeler } = reseau();
    await demander(ACTIF, true, appeler, PROD, { site: "spam" });
    expect(await demander(ACTIF, true, appeler, PROD, { jeton: `${T - 9000}.faux` })).toEqual({
      etat: "erreur",
    });
    const vieux = creerJeton(ACTIF, T - 24 * 3600 * 1000);
    expect(await demander(ACTIF, true, appeler, PROD, { jeton: vieux })).toEqual({
      etat: "expire",
    });
    expect(appels).toEqual([]);
  });
});

describe("Le Mégaphone", () => {
  test("une personne désinscrite n'est jamais réinscrite", async () => {
    const { appels, appeler } = reseau({ status: "unsubscribed" });
    await demander(ACTIF, true, appeler);
    const mailerlite = appels.filter((a) => a.url.includes("mailerlite"));
    expect(mailerlite.map((a) => a.methode)).toEqual(["GET"]);
  });

  test("nouvelle personne consentante : inscrite sans resubscribe", async () => {
    const { appels, appeler } = reseau();
    await demander(ACTIF, true, appeler);
    const ajout = appels.find((a) => a.url.includes("mailerlite") && a.methode === "POST");
    expect(ajout?.corps).toEqual({
      email: "personne@example.com",
      groups: ["168045674357589073"],
    });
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
