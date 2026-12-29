import { useEffect, useRef, useState, type ReactNode } from "react";
import { typo } from "@/components/da-2026/Briques";

/** Les cinq pièges : leur nom, l'explication, et ce qu'une boutique honnête écrit à la place. */
const PIEGES = {
  compteur: {
    nom: "Le compteur qui repart",
    dit: "Regardez-le : il vient de revenir à dix minutes. Il ne compte rien, il est là pour vous empêcher de réfléchir.",
    honnete: "Les précommandes sont ouvertes pendant un mois. Après, je lance l’impression.",
  },
  stock: {
    nom: "Le faux stock",
    dit: "« Plus que 2 », et voilà la photo du carton, derrière. La vraie rareté existe, mais elle s’explique.",
    honnete: "J’en imprime 200, parce que c’est ce que je peux stocker chez moi.",
  },
  prix: {
    nom: "Le prix barré",
    dit: "Ce carnet n’a jamais été vendu 89 €. En France, le prix barré doit être le plus bas des 30 jours d’avant la promotion.",
    honnete: "29 €. C’est le prix toute l’année.",
  },
  avis: {
    nom: "Le témoignage trop beau",
    dit: "Un prénom, cinq étoiles, une vie changée, et personne derrière. Publier de faux avis, c’est interdit.",
    honnete: "Pas encore d’avis : le carnet vient de sortir. Le vôtre m’aiderait beaucoup.",
  },
  refus: {
    nom: "Le refus qui fait honte",
    dit: "Pour dire non, il faut dire du mal de soi. C’est fait pour vous mettre mal à l’aise au moment de partir.",
    honnete: "Non merci",
  },
} as const;
type Piege = keyof typeof PIEGES;

const SAIN = {
  objet: "On vous montre l’objet et on vous dit ce que c’est. Cherchez encore.",
  achat: "Un bouton pour acheter, c’est normal dans une boutique. Vendre, ce n’est pas un piège.",
} as const;

const PHOTOS = [
  "Le carnet lilas, debout",
  "Le carnet ouvert, vu de dessus",
  "Un carton rempli de carnets",
].map((alt, i) => ({ alt, src: `/da-2026/boutique-piegee/photo-${i + 1}.webp` }));

const TOTAL = Object.keys(PIEGES).length;
const DEPART = 600;

function Compteur({ remise }: { remise: number }) {
  const [reste, setReste] = useState(DEPART - 2);
  useEffect(() => {
    if (remise) setReste(DEPART);
    const t = setInterval(() => setReste((r) => (r > 1 ? r - 1 : DEPART)), 1000);
    return () => clearInterval(t);
  }, [remise]);
  const deux = (n: number) => String(n).padStart(2, "0");
  return (
    <b aria-hidden="true">
      {deux(Math.floor(reste / 60))}:{deux(reste % 60)}
    </b>
  );
}

export function BoutiquePiegee() {
  const jeu = useRef<HTMLElement>(null);
  const [vus, setVus] = useState<Piege[]>([]);
  const [honnete, setHonnete] = useState(false);
  const [photo, setPhoto] = useState(0);
  const [remise, setRemise] = useState(0);
  const [reponse, setReponse] = useState<{ nom: string; dit: string } | null>(null);

  const fini = vus.length === TOTAL;
  const nbPhotos = honnete || vus.includes("stock") ? 3 : 2;

  function trouver(p: Piege) {
    if (p === "compteur") setRemise((n) => n + 1);
    if (p === "stock") setPhoto(2);
    setVus((v) => (v.includes(p) ? v : [...v, p]));
    setReponse(PIEGES[p]);
  }

  function changer(versHonnete: boolean) {
    setHonnete(versHonnete);
    setPhoto(0);
    setReponse(null);
    if (!versHonnete) setVus([]);
    jeu.current?.scrollIntoView();
  }

  /** Un piège : à toucher dans la fausse boutique, un simple texte dans l'honnête. */
  const piege = (p: Piege, classe: string, faux: ReactNode) =>
    honnete ? (
      <div className={classe}>{typo(PIEGES[p].honnete)}</div>
    ) : (
      <button
        type="button"
        className={`${classe}${vus.includes(p) ? " bp-vu" : ""}`}
        onClick={() => trouver(p)}
      >
        {faux}
      </button>
    );

  const sain = (dit: string, classe: string, contenu: ReactNode) =>
    honnete ? (
      <div className={classe}>{contenu}</div>
    ) : (
      <button
        type="button"
        className={classe}
        onClick={() => setReponse({ nom: "Là, tout va bien", dit })}
      >
        {contenu}
      </button>
    );

  return (
    <>
      <section className="bp-scene" ref={jeu}>
        <h1>La boutique piégée</h1>
        <p className="bp-consigne">
          {typo(
            honnete
              ? "La même boutique, avec le même carnet au même prix. Elle vend toujours, et personne ne s’est fait avoir."
              : "Cette boutique n’existe pas. Elle utilise cinq techniques pour vous faire acheter trop vite. Touchez ce qui vous paraît louche.",
          )}
        </p>
        <div className={`bp-shop${honnete ? " bp-honnete" : ""}`}>
          {piege(
            "compteur",
            "bp-bandeau",
            <>
              Offre spéciale, plus que <Compteur remise={remise} />
            </>,
          )}
          <div className="bp-enseigne">
            <b>La papeterie de demain</b>
            <span>Carnets</span>
            <span>Agendas</span>
            <span>Stylos</span>
            <span>Panier (0)</span>
          </div>
          <p className="bp-fil">Accueil / Carnets / Demain, je m’y mets</p>
          <div className="bp-produit">
            <div>
              {sain(
                SAIN.objet,
                "bp-couv",
                <img src={PHOTOS[photo].src} alt={PHOTOS[photo].alt} width={720} height={720} />,
              )}
              <div className="bp-vues">
                {PHOTOS.slice(0, nbPhotos).map((p, i) => (
                  <button
                    type="button"
                    key={p.src}
                    className={i === photo ? "bp-on" : ""}
                    aria-label={`Voir la photo : ${p.alt}`}
                    onClick={() => setPhoto(i)}
                  >
                    <img src={p.src} alt="" width={76} height={76} />
                  </button>
                ))}
              </div>
            </div>
            <div className="bp-infos">
              {sain(
                SAIN.objet,
                "bp-nom",
                <>
                  <span>Demain, je m’y mets</span>
                  Carnet A5, 96 pages lignées, papier recyclé. Il s’ouvre bien à plat.
                </>,
              )}
              {piege(
                "prix",
                "bp-prix",
                <>
                  <s>{typo("89 €")}</s> {typo("29 €")}
                </>,
              )}
              <p className="bp-options">
                <span>{typo("Couleur : lilas")}</span>
                <span>{typo("Quantité : 1")}</span>
              </p>
              {piege("stock", "bp-stock", typo("Vite ! Plus que 2 en stock"))}
              {sain(SAIN.achat, "bp-achat", "Ajouter au panier")}
              <div className="bp-offre">
                <p>
                  {typo(
                    honnete
                      ? "Un e-mail quand un nouveau carnet sort, ça vous dit ?"
                      : "10 % de réduction en vous inscrivant à la newsletter",
                  )}
                </p>
                <p>{typo(honnete ? "Oui, je m’inscris" : "Oui, je veux m’organiser !")}</p>
                {piege("refus", "bp-refus", "Non merci, je préfère rester désorganisé·e")}
              </div>
            </div>
          </div>
          <div className="bp-bas">
            <h2>Avis</h2>
            {piege(
              "avis",
              "bp-avis",
              <>
                ★★★★★
                <br />
                {typo("« Ce carnet a changé ma vie. Merci, merci, merci ! »")}
                <br />
                Sophie M.
              </>,
            )}
          </div>
        </div>
        <div aria-live="polite" className="bp-collant">
          {reponse && (
            <div className="bp-reponse">
              <h2>{reponse.nom}</h2>
              <p>{typo(reponse.dit)}</p>
              <p className="bp-compte">
                {fini ? "Vous les avez tous trouvés." : `${vus.length} sur ${TOTAL}`}
              </p>
            </div>
          )}
        </div>
        {fini && (
          <div className="bp-suite">
            <button
              type="button"
              className={`pill${honnete ? " discret" : ""}`}
              onClick={() => changer(!honnete)}
            >
              {honnete ? "Remettre les pièges" : "Voir la même boutique sans les pièges"}
            </button>
          </div>
        )}
      </section>
      {honnete && (
        <section className="bp-fin">
          <h2>{typo("Et sur votre site ?")}</h2>
          <p>
            {typo(
              "Ouvrez votre page de vente et cherchez les cinq mêmes. Si vous en trouvez un, ce n’est pas grave : on nous a appris à faire comme ça. Remplacez-le par la vraie raison, avec vos mots.",
            )}
          </p>
        </section>
      )}
    </>
  );
}
