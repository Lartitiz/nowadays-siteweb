-- Le formulaire de contact écrit côté serveur (submitContact, en service_role) :
-- la règle « WITH CHECK (true) » ne servait plus qu'à laisser n'importe qui
-- ajouter des lignes sans passer par le formulaire ni ses contrôles.
DROP POLICY IF EXISTS "Anyone can submit a contact message" ON public.contact_messages;
REVOKE INSERT ON public.contact_messages FROM anon, authenticated;
