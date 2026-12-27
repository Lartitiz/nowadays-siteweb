import { useState } from "react";

const TEMOIGNAGES = [
  {
    citation:
      "[…] j’ai l’impression d’avoir eu un déclic pour trouver quoi et comment publier\u00a0!",
    source: "Programme Academy",
  },
  {
    citation: "[…] une prise de confiance en moi, et donc de mes tarifs.",
    source: "Abigail Sia",
    role: "Styliste et directrice artistique",
    photo: "/da-2026/accueil/abigail.png",
  },
  {
    citation:
      "J’ai appliqué les conseils […] pour la newsletter et les messages personnalisés sur insta et ça a permis aux clientes de revenir […]",
    source: "Retour après un accompagnement",
  },
  {
    citation: "[…] une grande capacité d’écoute […]",
    source: "Emmanuelle Riboud",
    role: "Cheffe et fondatrice de Ressources",
    photo: "/da-2026/accueil/emmanuelle.png",
  },
  {
    citation: "Je poste des stories, je fais vivre la marque, et je reçois beaucoup de retours.",
    source: "Programme Academy",
  },
  {
    citation: "[…] un excellent état d’esprit, très positif.",
    source: "Laurent Hequily",
    role: "Fondateur d’Okahina Wave",
    photo: "/da-2026/accueil/laurent.png",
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
              {t.photo ? (
                <>
                  <img src={t.photo} width={260} height={260} loading="lazy" alt="" />
                  <span>
                    {t.source}
                    <small>{t.role}</small>
                  </span>
                </>
              ) : (
                t.source
              )}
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
