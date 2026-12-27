import { CALENDLY_URL } from "@/components/da/constants";

export function Etapes() {
  return (
    <section className="steps" id="demarrer">
      <h2>
        Trois étapes pour <em>zéro prise de tête.</em>
      </h2>
      <ol className="tickets">
        <li>
          <div>
            <span>01</span>
            <small>L’appel découverte</small>
          </div>
          <h3>On se parle.</h3>
          <p>
            En 30 minutes, vous me racontez ce qui coince. Je vous dis franchement si je peux vous
            aider. C’est gratuit.
          </p>
        </li>
        <li>
          <div>
            <span>02</span>
            <small>La proposition</small>
          </div>
          <h3>On se met d’accord.</h3>
          <p>
            Je vous propose un cadre qui tient compte de vos objectifs, de votre budget et du temps
            que vous avez. On l’ajuste ensemble.
          </p>
        </li>
        <li>
          <div>
            <span>03</span>
            <small>Le démarrage</small>
          </div>
          <h3>On s’y met.</h3>
          <p>
            On fixe notre premier rendez-vous et on se répartit le travail. Vous savez ce que je
            prépare, ce que j’attends de vous et pour quand.
          </p>
        </li>
      </ol>
      <a className="pill solid small" href={CALENDLY_URL}>
        Réserver mon appel découverte
      </a>
    </section>
  );
}
