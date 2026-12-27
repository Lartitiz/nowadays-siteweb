CREATE TABLE public.carnet_limites (
  cle text NOT NULL,
  fenetre timestamptz NOT NULL,
  compte integer NOT NULL DEFAULT 0,
  expire_le timestamptz NOT NULL,
  PRIMARY KEY (cle, fenetre)
);

REVOKE ALL ON public.carnet_limites FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.carnet_limites TO service_role;
-- RLS sans aucune policy : fermé à tout le monde sauf au serveur (service_role).
ALTER TABLE public.carnet_limites ENABLE ROW LEVEL SECURITY;

CREATE INDEX carnet_limites_expire_le_idx ON public.carnet_limites (expire_le);

COMMENT ON TABLE public.carnet_limites IS
  'Petit carnet de com'' : compteurs anti-abus ephemeres. Ni e-mail ni IP en clair. Purge a chaque appel et chaque nuit.';

-- Réserve un envoi si aucun plafond n'est atteint. Renvoie false sinon.
CREATE FUNCTION public.carnet_autoriser_envoi(
  p_visiteur text,
  p_visiteur_heure integer,
  p_visiteur_jour integer,
  p_global_heure integer,
  p_global_jour integer
) RETURNS boolean
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_heure timestamptz := date_trunc('hour', now(), 'UTC');
  v_jour timestamptz := date_trunc('day', now(), 'UTC');
  v_bloque boolean;
BEGIN
  IF p_visiteur IS NULL OR p_visiteur !~ '^[0-9a-f]{64}$'
     OR least(p_visiteur_heure, p_visiteur_jour, p_global_heure, p_global_jour) IS NULL
     OR num_nulls(p_visiteur_heure, p_visiteur_jour, p_global_heure, p_global_jour) > 0 THEN
    RAISE EXCEPTION 'carnet_autoriser_envoi : parametres invalides';
  END IF;

  -- Une seule réservation à la fois : le compte reste exact entre instances.
  PERFORM pg_advisory_xact_lock(hashtext('public.carnet_limites'));

  DELETE FROM public.carnet_limites WHERE expire_le <= now();

  SELECT EXISTS (
    SELECT 1
    FROM (VALUES
      ('visiteur-heure:' || p_visiteur, v_heure, p_visiteur_heure),
      ('visiteur-jour:' || p_visiteur, v_jour, p_visiteur_jour),
      ('global-heure', v_heure, p_global_heure),
      ('global-jour', v_jour, p_global_jour)
    ) AS l(cle, fenetre, plafond)
    LEFT JOIN public.carnet_limites c ON c.cle = l.cle AND c.fenetre = l.fenetre
    WHERE coalesce(c.compte, 0) >= l.plafond
  ) INTO v_bloque;

  IF v_bloque THEN
    RETURN false;
  END IF;

  INSERT INTO public.carnet_limites AS c (cle, fenetre, compte, expire_le)
  VALUES
    ('visiteur-heure:' || p_visiteur, v_heure, 1, v_heure + interval '1 hour'),
    ('visiteur-jour:' || p_visiteur, v_jour, 1, v_jour + interval '1 day'),
    ('global-heure', v_heure, 1, v_heure + interval '1 hour'),
    ('global-jour', v_jour, 1, v_jour + interval '1 day')
  ON CONFLICT (cle, fenetre) DO UPDATE SET compte = c.compte + 1;

  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.carnet_autoriser_envoi(text, integer, integer, integer, integer)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.carnet_autoriser_envoi(text, integer, integer, integer, integer)
  TO service_role;

-- Une purge par jour, pour qu'aucune empreinte ne reste s'il n'y a plus de demande.
SELECT cron.schedule(
  'purge-carnet-limites',
  '5 0 * * *',
  $$DELETE FROM public.carnet_limites WHERE expire_le <= now()$$
);