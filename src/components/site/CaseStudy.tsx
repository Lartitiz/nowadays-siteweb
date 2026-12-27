import { Link } from "@tanstack/react-router";

import { Bande, Duo, Fin, Tete, typo } from "@/components/da-2026/Briques";
import { imageSize } from "@/lib/image-sizes";
import { CALENDLY_AGENCY_URL, CALENDLY_BINOME_URL } from "@/lib/links";

import { CaseStudyNav } from "./CaseStudyNav";
import { CaseStudySchema } from "./CaseStudySchema";

export type Img = { src: string; alt: string };

export type Solution = {
  title: string;
  paragraphs?: string[];
  images?: Img[];
  /** images layout, default "stacked" (full-width). "grid" = 2 cols on md+ */
  imageLayout?: "stacked" | "grid";
};

export type Influencer = {
  avatar: string;
  handle: string;
  role?: string;
  followers?: string;
  link?: string;
};

export type Stat = { value: string; label: string };

/** Citation client réelle et nommée — jamais un texte inventé. */
export type Testimonial = { quote: string; name: string; role: string; avatar?: Img };

export type CaseStudyData = {
  brand: string;
  logo?: Img;
  /** Grande photo d'ouverture, quand `logo` est vraiment un logo. */
  photo?: Img;
  title: string;
  subtitle?: string;
  /** Page de liste vers laquelle renvoie le lien « ← Études de cas » */
  backTo?: "/creatrices-ethiques" | "/etudes-de-cas-pro";
  /** "Un peu de contexte" block */
  context?: { paragraphs: string[]; image?: Img };
  /** Titre de la section (par défaut « Les solutions apportées »). */
  solutionsTitle?: string;
  solutions: Solution[];
  influencers?: { intro?: string; items: Influencer[] };
  results?: { intro?: string; items: Stat[] };
  testimonial?: Testimonial;
};

function Photo({ image }: { image: Img }) {
  return <img src={image.src} alt={image.alt} {...imageSize(image.src)} loading="lazy" />;
}

export function CaseStudy({ data }: { data: CaseStudyData }) {
  // Les structures vont vers la visio Agency, les créatrices vers la visio Binôme.
  const structure = data.backTo === "/etudes-de-cas-pro";
  const photo = data.photo ?? data.logo;
  const petite = (imageSize(photo?.src)?.width ?? 0) < 600;

  return (
    <>
      <Tete
        long
        fond={structure ? "lilas" : "rose"}
        retour={
          <Link className="retour" to={data.backTo ?? "/creatrices-ethiques"}>
            Toutes les études de cas
          </Link>
        }
        titre={typo(data.title)}
        chapo={data.subtitle}
      />
      {photo && (
        <div className={petite ? "portrait petite" : "portrait"}>
          <img src={photo.src} alt={photo.alt} {...imageSize(photo.src)} />
        </div>
      )}

      {data.context && (
        <Duo
          titre={
            <>
              Un peu de <em>contexte</em>
            </>
          }
        >
          {data.context.paragraphs.map((p) => (
            <p key={p}>{typo(p)}</p>
          ))}
          {data.context.image && <Photo image={data.context.image} />}
        </Duo>
      )}

      <Bande>
        <h2>{typo(data.solutionsTitle ?? "Les solutions apportées")}</h2>
        <div className="lignes solutions">
          {data.solutions.map((s) => (
            <article key={s.title}>
              <h3>{typo(s.title.replace(/^\d+ ?\| ?/, ""))}</h3>
              <div className="texte">
                {s.paragraphs?.map((p) => (
                  <p key={p}>{typo(p)}</p>
                ))}
              </div>
              {s.images && s.images.length > 0 && (
                <div
                  className="planche"
                  data-nombre={[1, 2, 4].includes(s.images.length) ? s.images.length : 3}
                >
                  {s.images.map((image) => (
                    <Photo key={image.src} image={image} />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </Bande>

      {data.influencers && data.influencers.items.length > 0 && (
        <Bande>
          <div className="centre">
            <h2>
              Les <em>influenceurs</em>
            </h2>
            {data.influencers.intro && <p>{typo(data.influencers.intro)}</p>}
          </div>
          <ul className="influenceurs">
            {data.influencers.items.map((inf) => {
              const fiche = (
                <>
                  <img src={inf.avatar} alt="" loading="lazy" {...imageSize(inf.avatar)} />
                  <span>{inf.handle}</span>
                  {inf.role && <small>{inf.role}</small>}
                  {inf.followers && <small>{inf.followers}</small>}
                </>
              );
              return (
                <li key={inf.handle}>
                  {inf.link ? (
                    <a href={inf.link} target="_blank" rel="noopener noreferrer">
                      {fiche}
                    </a>
                  ) : (
                    fiche
                  )}
                </li>
              );
            })}
          </ul>
        </Bande>
      )}

      {data.results && data.results.items.length > 0 && (
        <Bande fond="beurre">
          <div className="centre">
            <h2>
              Les <em>résultats</em>
            </h2>
            {data.results.intro && <p>{typo(data.results.intro)}</p>}
          </div>
          <dl className="chiffres">
            {data.results.items.map((r) => (
              <div key={r.label}>
                <dt>{typo(r.value)}</dt>
                <dd>{typo(r.label)}</dd>
              </div>
            ))}
          </dl>
        </Bande>
      )}

      {data.testimonial && (
        <Bande>
          <figure className="parole">
            <blockquote>«&nbsp;{typo(data.testimonial.quote)}&nbsp;»</blockquote>
            <figcaption>
              {data.testimonial.avatar && <Photo image={data.testimonial.avatar} />}
              <span>
                {data.testimonial.name}
                <br />
                {data.testimonial.role}
              </span>
            </figcaption>
          </figure>
        </Bande>
      )}

      {/* Projet précédent, projet suivant et rappel de l'offre. */}
      <CaseStudyNav />

      <Fin
        href={structure ? CALENDLY_AGENCY_URL : CALENDLY_BINOME_URL}
        duree={structure ? 45 : 30}
      />

      {/* Données structurées : CreativeWork + fil d'Ariane. */}
      <CaseStudySchema title={data.title} description={data.subtitle} image={data.logo?.src} />
    </>
  );
}
