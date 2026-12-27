import { useEffect, useRef, useState } from "react";
import { Reserver } from "@/components/deleguer/Sections";

// Des phrases inventées : aucune ne vient d'une structure accompagnée.
const PHRASES = [
  {
    ou: "L’objet d’un email",
    avant: "Newsletter n°\u00a012, actualités du premier trimestre",
    apres: "Le four est réparé, on refait du pain samedi.",
    pourquoi: "On apprend une nouvelle, et on sait quoi faire de son samedi.",
  },
  {
    ou: "Une invitation à une expo",
    avant: "Nous avons le plaisir de vous convier au vernissage de notre exposition annuelle",
    apres: "Elle a peint la même fenêtre pendant dix ans. Venez voir ce qui a changé.",
    pourquoi: "On se pose une question, et il faut venir pour avoir la réponse.",
  },
  {
    ou: "Un appel aux dons",
    avant: "Votre soutien est essentiel à la pérennité de nos actions",
    apres:
      "Avec 30\u00a0€, vous offrez deux heures de français à une personne qui vient d’arriver.",
    pourquoi: "On voit à quoi sert l’argent, et pour qui.",
  },
  {
    ou: "La première phrase d’un site",
    avant: "Acteur engagé de la transition, nous proposons des solutions innovantes et durables",
    apres: "On répare les vélos du quartier, et on vous apprend à réparer le vôtre.",
    pourquoi: "On comprend ce que vous faites, même sans connaître votre métier.",
  },
  {
    ou: "Le titre d’un communiqué",
    avant: "Lancement de notre nouvelle offre de restauration collective responsable",
    apres: "Ce traiteur laisse des enfants de huit ans choisir le menu de la cantine.",
    pourquoi: "La presse voit tout de suite l’histoire à raconter.",
  },
];

/**
 * Une phrase toute faite se raye, une autre s'écrit à la place.
 * Sans script ou sans animations, les deux sont simplement là.
 */
export function Phrases() {
  const bloc = useRef<HTMLDivElement>(null);
  const [rang, setRang] = useState(0);
  const [etat, setEtat] = useState<"" | "attend" | "joue">("");

  useEffect(() => {
    if (!bloc.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEtat("attend");
    const observateur = new IntersectionObserver(
      (entrees) => {
        if (!entrees.some((entree) => entree.isIntersecting)) return;
        observateur.disconnect();
        setEtat("joue");
      },
      { threshold: 0.45 },
    );
    observateur.observe(bloc.current);
    return () => observateur.disconnect();
  }, []);

  return (
    <section className="phrases" aria-labelledby="phrases">
      <div className="wrap tete">
        <h2 id="phrases">
          Donner envie, <em>ça tient souvent à une phrase.</em>
        </h2>
        <p>
          Quel que soit votre projet, je cherche ce qui donne envie d’en savoir plus, et je le dis
          avec des mots que tout le monde comprend. J’ai inventé ces exemples, mais vous avez
          sûrement déjà lu les phrases rayées quelque part.
        </p>
      </div>
      <div ref={bloc} className={`wrap essai fibre ${etat}`}>
        {/* Toutes les phrases occupent la même place : le bloc garde sa hauteur. */}
        <div className="pile" aria-live="polite">
          {PHRASES.map(({ ou, avant, apres, pourquoi }, i) => (
            <div key={ou} className={i === rang ? "active" : undefined}>
              <p className="ou">{ou}</p>
              <p className="avant">
                <del>{avant}</del>
              </p>
              <p className="apres">
                <ins>
                  {apres.split(" ").map((mot, j) => (
                    <span key={j} style={{ animationDelay: `${0.75 + j * 0.07}s` }}>
                      {mot}{" "}
                    </span>
                  ))}
                </ins>
              </p>
              <p className="pourquoi">{pourquoi}</p>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="pill"
          onClick={() => setRang((r) => (r + 1) % PHRASES.length)}
        >
          Réécrire une autre phrase
        </button>
      </div>
      <div className="wrap">
        <Reserver note />
      </div>
    </section>
  );
}
