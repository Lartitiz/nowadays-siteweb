import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import { Tete } from "@/components/da-2026/Briques";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { enregistrerAppelConfirme } from "@/lib/mesure.functions";
import { absoluteUrl } from "@/lib/site";

/*
 * Page de redirection Calendly après une réservation RÉELLEMENT confirmée
 * (réglage « Page de confirmation → rediriger vers un site externe » sur
 * l'événement Calendly, pas quelque chose que ce site déclenche). Elle sert à
 * une seule chose : dire à la mesure qu'un clic vers Calendly a fini par un
 * vrai créneau, pas juste un onglet ouvert puis abandonné. Hors menu, hors
 * sitemap, comme /coulisses.
 */

export const Route = createFileRoute("/merci-rdv")({
  head: () => ({
    meta: [
      { title: "Rendez-vous confirmé | Nowadays" },
      { name: "robots", content: "noindex, nofollow, noarchive" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/merci-rdv") }],
  }),
  component: Page,
});

function Page() {
  const enregistrer = useServerFn(enregistrerAppelConfirme);
  const dejaEnvoye = useRef(false);

  useEffect(() => {
    if (dejaEnvoye.current) return;
    dejaEnvoye.current = true;

    void enregistrer({
      data: {
        path: "/merci-rdv",
        referent: document.referrer || null,
        utmSource: new URLSearchParams(window.location.search).get("utm_source"),
      },
    }).catch(() => {
      /* la mesure ne doit jamais gêner la confirmation */
    });
  }, [enregistrer]);

  return (
    <Da26Layout>
      <Tete
        fond="lilas"
        titre={
          <>
            Rendez-vous <em>confirmé</em>
          </>
        }
        chapo="L'invitation avec le lien de connexion arrive dans votre boîte mail. À très vite !"
      >
        <Link className="pill solid small" to="/">
          Retourner au site
        </Link>
      </Tete>
    </Da26Layout>
  );
}
