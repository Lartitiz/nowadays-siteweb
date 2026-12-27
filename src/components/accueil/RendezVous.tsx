import { CALENDLY_URL } from "@/components/da/constants";

export function RendezVous() {
  return (
    <section id="rdv" className="sur-prune">
      <h2>
        On en <em>parle&nbsp;?</em>
      </h2>
      <div>
        <p>
          30 minutes pour faire le point sur votre projet.
          <br />
          C’est gratuit et sans engagement.
        </p>
        <a className="pill small" href={CALENDLY_URL}>
          Réserver un appel découverte
        </a>
      </div>
    </section>
  );
}
