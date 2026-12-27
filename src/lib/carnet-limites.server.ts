import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { PLAFONDS, type Memoire } from "@/lib/carnet-envoi.server";

/*
 * Limite de débit du petit carnet, tenue en base pour être commune à toutes les
 * instances. La table ne contient que des empreintes et des compteurs, effacés
 * après expiration (à chaque demande et chaque nuit). Toute erreur doit bloquer
 * l'envoi.
 */
export async function autoriserEnvoi(visiteur: string): Promise<boolean> {
  const { data, error } = await supabaseAdmin.rpc("carnet_autoriser_envoi", {
    p_visiteur: visiteur,
    p_visiteur_heure: PLAFONDS.visiteurHeure,
    p_visiteur_jour: PLAFONDS.visiteurJour,
    p_global_heure: PLAFONDS.globalHeure,
    p_global_jour: PLAFONDS.globalJour,
  });
  if (error) throw new Error(`carnet_autoriser_envoi ${error.code}`);
  return data === true;
}

// La mémoire anti-doublon partage la table des compteurs. `carnet_autoriser_envoi`
// y efface les lignes expirées au début de chaque demande, donc avant ces lectures.
const FENETRE = new Date(0).toISOString();
const DEJA_NOTEE = "23505";

export const memoire: Memoire = {
  async noter(cle, dureeMs) {
    const { error } = await supabaseAdmin.from("carnet_limites").insert({
      cle,
      fenetre: FENETRE,
      expire_le: new Date(Date.now() + dureeMs).toISOString(),
    });
    if (error?.code === DEJA_NOTEE) return false;
    if (error) throw new Error(`carnet_limites ${error.code}`);
    return true;
  },
  async connait(cle) {
    const { data, error } = await supabaseAdmin
      .from("carnet_limites")
      .select("cle")
      .eq("cle", cle)
      .eq("fenetre", FENETRE)
      .maybeSingle();
    if (error) throw new Error(`carnet_limites ${error.code}`);
    return data !== null;
  },
  async oublier(cle) {
    const { error } = await supabaseAdmin
      .from("carnet_limites")
      .delete()
      .eq("cle", cle)
      .eq("fenetre", FENETRE);
    if (error) throw new Error(`carnet_limites ${error.code}`);
  },
};
