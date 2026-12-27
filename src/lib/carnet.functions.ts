import process from "node:process";

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/*
 * Les deux fonctions appelables par /carnet/invitation. La logique et les
 * garde-fous sont dans `carnet-envoi.server.ts`.
 */

/** Tant que l'envoi est désactivé, la page n'envoie même pas l'adresse au serveur. */
export const lireModeCarnet = createServerFn({ method: "GET" }).handler(async () => {
  const { getRequest } = await import("@tanstack/react-start/server");
  const { creerJeton, envoiActif } = await import("@/lib/carnet-envoi.server");
  if (!envoiActif(process.env, getRequest().url)) return { envoiActif: false, jeton: "" };
  return { envoiActif: true, jeton: creerJeton(process.env) };
});

const DemandeSchema = z.object({
  email: z.string().trim().email().max(254),
  newsletter: z.boolean(),
  jeton: z.string().max(200),
  site: z.string().max(200).optional(),
});

export const demanderCarnet = createServerFn({ method: "POST" })
  .inputValidator((entree: unknown) => DemandeSchema.parse(entree))
  .handler(async ({ data }) => {
    const { getRequest } = await import("@tanstack/react-start/server");
    const { traiterDemande } = await import("@/lib/carnet-envoi.server");
    const requete = getRequest();
    return traiterDemande(
      data,
      { url: requete.url, origine: requete.headers.get("origin") },
      process.env,
    );
  });
