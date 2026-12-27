import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";

import { Bande, Billets, Foire, Tete } from "@/components/da-2026/Briques";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { submitContact } from "@/lib/contact.functions";
import { BINOME_PRICING } from "@/lib/binome-pricing";
import { CALENDLY_URL } from "@/lib/links";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Discutons de votre projet | Nowadays" },
      {
        name: "description",
        content:
          "Solopreneur·e, asso, coopérative ou PME engagée ? Écrivez-moi, je reviens vers vous sous 24 h ouvrées avec une vraie réponse, sans script de vente.",
      },
      { property: "og:title", content: "Contact · Nowadays Agency" },
      {
        property: "og:description",
        content: "Réponse sous 24 h ouvrées. Pour les projets qui ont du sens.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/contact") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/contact") }],
  }),
  component: ContactPage,
});

type Status = "idle" | "sending" | "success" | "error";

function ContactPage() {
  const submit = useServerFn(submitContact);
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    const fd = new FormData(e.currentTarget);
    try {
      await submit({
        data: {
          name: String(fd.get("name") || ""),
          email: String(fd.get("email") || ""),
          organization: String(fd.get("organization") || ""),
          needType: String(fd.get("needType") || "autre") as
            "accompagnement" | "cooperative-asso" | "formation" | "autre",
          message: String(fd.get("message") || ""),
          consent: fd.get("consent") === "on",
          website: String(fd.get("website") || ""),
        },
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      console.error(err);
    }
  }

  return (
    <Da26Layout>
      <Tete
        fond="lilas"
        titre={
          <>
            Discutons de <em>votre projet</em>
          </>
        }
        chapo="Réponse sous 24 h ouvrées (normalement si tout se passe bien, on reste humaine)."
      />

      <Bande className="contact">
        {status === "success" ? (
          <div className="confirme" role="status">
            <h2>
              Message <em>bien reçu</em>
            </h2>
            <p>
              Je reviens vers vous sous 24 h ouvrées. En attendant, vous pouvez aussi réserver un
              créneau directement.
            </p>
            <a className="pill solid small" href={CALENDLY_URL} target="_blank" rel="noopener">
              Réserver un appel
            </a>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="champs">
            {/* Piège à robots : invisible pour les personnes. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hors-champ"
              aria-hidden
            />
            <label>
              Nom et prénom
              <input
                name="name"
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
              />
            </label>
            <label>
              E-mail
              <input name="email" type="email" autoComplete="email" required maxLength={255} />
            </label>
            <label>
              Structure ou projet (optionnel)
              <input name="organization" type="text" autoComplete="organization" maxLength={200} />
            </label>
            <label>
              Type de besoin
              <select name="needType" required defaultValue="">
                <option value="" disabled>
                  Choisissez une option…
                </option>
                <option value="accompagnement">Accompagnement communication</option>
                <option value="cooperative-asso">Coopérative, asso ou ONG</option>
                <option value="formation">Formation ou atelier</option>
                <option value="autre">Autre, ou je ne sais pas encore</option>
              </select>
            </label>
            <label>
              Votre message
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={4000}
                rows={6}
                placeholder="Racontez-moi votre projet, vos défis, vos délais…"
              />
            </label>
            <label className="case">
              <input type="checkbox" name="consent" required />
              <span>
                J’accepte que mes informations soient utilisées pour répondre à ma demande. Aucune
                revente, aucune newsletter sans accord explicite.
              </span>
            </label>

            {status === "error" && (
              <p role="alert" className="alerte">
                Le message n’est pas parti. Réessayez dans un instant, ou écrivez-moi directement à{" "}
                laetitia@nowadaysagency.com.
              </p>
            )}

            <button type="submit" className="pill solid small" disabled={status === "sending"}>
              {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
            </button>
          </form>
        )}

        <div>
          <div className="visio" data-fond="prune">
            <h2>
              Plutôt en <em>visio&nbsp;?</em>
            </h2>
            <p>
              Réservez un appel de 30 min, gratuit. Pour voir si on est alignés, sans engagement.
            </p>
            <a className="pill small" href={CALENDLY_URL} target="_blank" rel="noopener">
              Choisir un créneau
            </a>
          </div>
          <dl className="canaux">
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href="mailto:laetitia@nowadaysagency.com">laetitia@nowadaysagency.com</a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href="https://www.instagram.com/nowadaysagency/" target="_blank" rel="noopener">
                  @nowadaysagency
                </a>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a
                  href="https://www.linkedin.com/company/nowadays-agency/"
                  target="_blank"
                  rel="noopener"
                >
                  Nowadays Agency
                </a>
              </dd>
            </div>
          </dl>
          <p>
            Solopreneur·es, créateur·ices, artisan·es, assos, coopératives et PME à impact&nbsp;: si
            votre projet a du sens, on a sans doute quelque chose à se dire.
          </p>
        </div>
      </Bande>

      <Bande>
        <div className="centre">
          <h2>
            Ce qui se passe <em>ensuite</em>
          </h2>
        </div>
        <Billets
          etapes={[
            {
              titre: "Vous écrivez",
              texte: "Quelques lignes suffisent : qui vous êtes, votre projet, ce qui vous bloque.",
            },
            {
              titre: "On échange 30 min",
              texte:
                "Visio sans pression. On clarifie l’enjeu et je vous dis franchement si je peux vous aider.",
            },
            {
              titre: "Devis sur-mesure",
              texte: "Sous 5 jours ouvrés. Pas de copier-coller, pas de couverture marketing.",
            },
          ]}
        />
      </Bande>

      <Foire
        titre={
          <>
            Questions <em>fréquentes</em>
          </>
        }
        questions={[
          {
            q: "Quels types de structures accompagnez-vous ?",
            r: "Des solopreneur·es jusqu’aux PME, en passant par les assos, ONG et coopératives. Le point commun : un projet engagé, plus éthique ou à impact.",
          },
          {
            q: "Sous quel délai démarrons-nous ?",
            r: "Premier échange sous une semaine, démarrage opérationnel généralement 2 à 4 semaines après signature, selon le périmètre.",
          },
          {
            q: "Travaillez-vous à distance ou en présentiel ?",
            r: "Les deux. Je suis basée à Joigny et j’accompagne partout en France (et au-delà) en visio.",
          },
          {
            q: "Donnez-vous une fourchette tarifaire ?",
            r: (
              <>
                Oui. <Link to="/accompagnement-communication">Ta Binôme de Com’</Link>, c’est{" "}
                {BINOME_PRICING.monthlyTtc} par mois pendant six mois ({BINOME_PRICING.monthlyHt}{" "}
                par mois), soit {BINOME_PRICING.totalTtc} au total, en paiement étalé, pas un
                abonnement. Pour les structures,{" "}
                <Link to="/cooperative-asso">Ton Agency de Com’</Link> démarre à 2&nbsp;500&nbsp;€
                HT (3&nbsp;000&nbsp;€ TTC), en budget de mission fixé avant de commencer. On ajuste
                ensemble au premier appel.
              </>
            ),
          },
        ]}
      />
    </Da26Layout>
  );
}
