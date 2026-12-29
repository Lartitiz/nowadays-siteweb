import { useState } from "react";

const TEMOIGNAGES = [
  {
    citation:
      "Les actions mises en place se sont rapidement traduites par une prise de confiance en moi, et donc de mes tarifs.",
    nom: "Abigail Sia",
    role: "Styliste et directrice artistique",
    photo: "/da-2026/accueil/abigail.webp",
  },
  {
    citation: "[…] une grande capacité d’écoute […]",
    nom: "Emmanuelle Riboud",
    role: "Cheffe et fondatrice de Ressources",
    photo: "/da-2026/accueil/emmanuelle.webp",
  },
  {
    citation: "[…] un excellent état d’esprit, très positif.",
    nom: "Laurent Hequily",
    role: "Fondateur d’Okahina Wave",
    photo: "/da-2026/accueil/laurent.webp",
  },
];

export function Temoignages() {
  const [index, setIndex] = useState(0);
  const total = TEMOIGNAGES.length;
  const avancer = (pas: number) => setIndex((i) => (i + pas + total) % total);

  return (
    <section className="voices" id="temoignages">
      <h2>
        Celles et ceux qui en parlent <em>le mieux.</em>
      </h2>
      <div aria-live="polite">
        {TEMOIGNAGES.map((t, i) => (
          <figure key={t.citation} className="voice" hidden={i !== index}>
            <blockquote>«&nbsp;{t.citation}&nbsp;»</blockquote>
            <figcaption>
              <img src={t.photo} width={260} height={260} loading="lazy" alt="" />
              <span>
                {t.nom}
                <small>{t.role}</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="pager">
        <button type="button" aria-label="Témoignage précédent" onClick={() => avancer(-1)}>
          Précédent
        </button>
        <span>
          {index + 1} / {total}
        </span>
        <button type="button" aria-label="Témoignage suivant" onClick={() => avancer(1)}>
          Suivant
        </button>
      </div>
    </section>
  );
}
