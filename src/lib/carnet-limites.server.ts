import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { PLAFONDS } from "@/lib/carnet-envoi.server";

/*
 * Limite de débit du petit carnet, tenue en base pour être commune à toutes les
 * instances. La table ne contient que des empreintes du jour et des compteurs,
 * effacés au plus tard le lendemain. Toute erreur doit bloquer l'envoi.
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
