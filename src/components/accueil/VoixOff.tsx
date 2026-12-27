import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { useSubscribe } from "@/lib/useSubscribe";

export function VoixOff() {
  // Même branchement MailerLite que les autres formulaires du site
  // (groupe « newsletter »).
  const { sent, sending, error, submit } = useSubscribe("newsletter");
  const [ouvert, setOuvert] = useState(false);
  const prenom = useRef<HTMLInputElement>(null);

  // La newsletter s'appelait Le Mégaphone : /#megaphone circule encore, dans le
  // pied de page des autres pages comme dans d'anciens liens.
  const hash = useLocation({ select: (l) => l.hash });
  const navigate = useNavigate();
  useEffect(() => {
    if (hash === "megaphone") void navigate({ to: "/", hash: "voix-off", replace: true });
  }, [hash, navigate]);

  useEffect(() => {
    if (ouvert) prenom.current?.focus();
  }, [ouvert]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    void submit(String(fd.get("firstName") || ""), String(fd.get("email") || ""));
  }

  return (
    <section id="voix-off">
      <div>
        <h2>
          La <em>Voix Off</em>
        </h2>
        <p className="accroche">Ma newsletter sur ce qui nous donne envie.</p>
      </div>
      <div className="extrait">
        <p>
          Pourquoi les boutiques de musées nous donnent tellement envie d’acheter&nbsp;? Chaque
          semaine, je décortique un exemple comme celui-là, et vous repartez avec une idée à essayer
          dans votre com’.
        </p>
        <button
          type="button"
          className="small pill solid"
          aria-expanded={ouvert}
          aria-controls="abonnement"
          onClick={() => setOuvert((v) => !v)}
        >
          Je m’abonne à La Voix Off
        </button>
        <small>Gratuit. Déjà plus de 2&nbsp;800 personnes la reçoivent.</small>

        <div id="abonnement" className="abonnement" hidden={!ouvert}>
          {sent ? (
            <p role="status">
              C’est noté, merci&nbsp;! La prochaine Voix Off arrive dans votre boîte mail.
            </p>
          ) : (
            <form onSubmit={onSubmit}>
              <label>
                Votre prénom
                <input ref={prenom} name="firstName" autoComplete="given-name" required />
              </label>
              <label>
                Votre e-mail
                <input type="email" name="email" autoComplete="email" required />
              </label>
              <button className="small pill solid" type="submit" disabled={sending}>
                {sending ? "Envoi…" : "Recevoir La Voix Off"}
              </button>
            </form>
          )}
          {error && (
            <p className="erreur" role="alert">
              {error}
            </p>
          )}
          <small>
            Une fois par semaine, désinscription en un clic. Votre e-mail ne sert qu’à ça.
          </small>
        </div>
      </div>
    </section>
  );
}
