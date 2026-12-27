import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { Link } from "@tanstack/react-router";
import { PROJETS, type Projet } from "./projets";

const TOTAL = PROJETS.length;
const VOISINS = 4;
// Décalage (en % de la largeur d'une vignette) et taille selon la distance au centre.
const DECALAGES = [0, 60, 109, 151, 186];
const ECHELLES = [1, 0.86, 0.72, 0.59, 0.48];
// En dessous, le geste est un appui et non un balayage.
const SEUIL_BALAYAGE = 28;

function Visuel({ projet }: { projet: Projet }) {
  if (typeof projet.image !== "string") {
    const { planche, viewBox, width, height } = projet.image;
    return (
      <svg aria-hidden="true" viewBox={viewBox} preserveAspectRatio="xMidYMid slice">
        <image href={`/da-2026/accueil/${planche}`} width={width} height={height} />
      </svg>
    );
  }
  const style: CSSProperties = {
    ...(projet.cadrage ? { objectPosition: projet.cadrage } : {}),
    ...(projet.entier ? { objectFit: "contain" } : {}),
  };
  return (
    <img
      src={`/da-2026/accueil/${projet.image}`}
      alt=""
      draggable={false}
      loading="lazy"
      style={style}
    />
  );
}

export function Galerie() {
  const [position, setPosition] = useState(0);
  const [grille, setGrille] = useState(false);
  const [ouvert, setOuvert] = useState<Projet | null>(null);
  const vignettes = useRef<(HTMLElement | null)[]>([]);
  const dialogue = useRef<HTMLDialogElement>(null);
  const depart = useRef<number | null>(null);
  const balaye = useRef(false);

  const actif = PROJETS[position] as Projet;

  useEffect(() => {
    if (ouvert) dialogue.current?.showModal();
  }, [ouvert]);

  function aller(n: number) {
    const suivante = (n + TOTAL) % TOTAL;
    setPosition(suivante);
    return suivante;
  }

  function surTouche(e: KeyboardEvent) {
    if (grille || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    e.preventDefault();
    const suivante = aller(position + (e.key === "ArrowRight" ? 1 : -1));
    vignettes.current[suivante]?.focus({ preventScroll: true });
  }

  function surAppui(e: PointerEvent) {
    balaye.current = false;
    if (grille || !e.isPrimary) return;
    depart.current = e.clientX;
    (e.target as Element).setPointerCapture(e.pointerId);
  }

  function surRelache(e: PointerEvent) {
    if (depart.current === null) return;
    const ecart = e.clientX - depart.current;
    depart.current = null;
    if (Math.abs(ecart) <= SEUIL_BALAYAGE) return;
    // Le navigateur enchaîne parfois un clic après le balayage : on l'ignore.
    balaye.current = true;
    window.setTimeout(() => (balaye.current = false), 250);
    aller(position + (ecart < 0 ? 1 : -1));
  }

  function surClic(e: MouseEvent, i: number, projet: Projet) {
    // `detail` vaut 0 quand le clic vient du clavier.
    if (balaye.current && e.detail) {
      balaye.current = false;
      e.preventDefault();
      return;
    }
    if (!grille && i !== position) {
      e.preventDefault();
      aller(i);
      vignettes.current[i]?.focus({ preventScroll: true });
      return;
    }
    if (!projet.etude) setOuvert(projet);
  }

  return (
    <section
      className={`gallery fibre${grille ? " en-grille" : ""}`}
      id="projets"
      aria-label="Projets accompagnés"
    >
      <h2>
        Ils m’ont fait <em>confiance.</em>
      </h2>
      <References />

      <div className="catalog">
        <button
          type="button"
          aria-controls="liste-projets"
          aria-pressed={grille}
          onClick={() => setGrille((v) => !v)}
        >
          {grille ? "Revenir au carrousel" : `Voir les ${TOTAL} projets`}
        </button>
      </div>

      <div
        className="reel"
        id="liste-projets"
        tabIndex={0}
        role="group"
        aria-label={
          grille ? "Tous les projets" : "Parcourir les projets avec les flèches du clavier"
        }
        onKeyDown={surTouche}
        onPointerDown={surAppui}
        onPointerUp={surRelache}
        onPointerCancel={() => {
          depart.current = null;
          balaye.current = false;
        }}
      >
        {PROJETS.map((projet, i) => {
          let d = (i - position + TOTAL) % TOTAL;
          if (d > TOTAL / 2) d -= TOTAL;
          const distance = Math.min(VOISINS, Math.abs(d));
          const props = {
            className: "folio",
            hidden: !grille && Math.abs(d) > VOISINS,
            tabIndex: grille || d === 0 ? 0 : -1,
            "aria-current": !grille && d === 0,
            style: {
              "--shift": `${Math.sign(d) * (DECALAGES[distance] ?? 0)}%`,
              "--scale": ECHELLES[distance],
              zIndex: grille ? "auto" : 8 - Math.abs(d),
            } as CSSProperties,
            onClick: (e: MouseEvent) => surClic(e, i, projet),
            onDragStart: (e: MouseEvent) => e.preventDefault(),
          };
          const contenu = (
            <>
              <span className="art">
                <Visuel projet={projet} />
              </span>
              <span className="cap">
                {projet.nom}
                {(projet.etude || projet.recit) && (
                  <span className="case-label">Voir l’étude de cas</span>
                )}
              </span>
            </>
          );
          return projet.etude ? (
            <Link
              key={projet.nom}
              {...props}
              to={projet.etude}
              aria-label={`Voir l’étude de cas – ${projet.nom}`}
              ref={(el: HTMLAnchorElement | null) => {
                vignettes.current[i] = el;
              }}
            >
              {contenu}
            </Link>
          ) : (
            <button
              key={projet.nom}
              {...props}
              type="button"
              aria-label={projet.recit ? `Voir l’étude de cas – ${projet.nom}` : projet.nom}
              ref={(el) => {
                vignettes.current[i] = el;
              }}
            >
              {contenu}
            </button>
          );
        })}
      </div>

      <div className="controls">
        <button
          type="button"
          className="precedent"
          aria-label="Projet précédent"
          onClick={() => aller(position - 1)}
        />
        <div className="credit" aria-live="polite">
          <h3>{actif.nom}</h3>
          <p>{actif.info}</p>
        </div>
        <button type="button" aria-label="Projet suivant" onClick={() => aller(position + 1)} />
      </div>
      <div className="bottom">
        <span className="compteur">
          {position + 1} / {TOTAL}
        </span>
        {actif.etude && <Link to={actif.etude}>Voir l’étude de cas</Link>}
        {actif.recit && (
          <button type="button" onClick={() => setOuvert(actif)}>
            Voir l’étude de cas
          </button>
        )}
      </div>

      <dialog
        ref={dialogue}
        aria-labelledby="fiche-titre"
        className={ouvert?.fiche ? undefined : "photo-seule"}
        onClose={() => setOuvert(null)}
        onClick={(e) => {
          // Seul un clic sur le voile a le dialogue lui-même pour cible.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {ouvert && (
          <>
            <div className="dtop">
              <h3 id="fiche-titre">
                {ouvert.nom} · {ouvert.info}
              </h3>
              <button type="button" className="fermer" onClick={() => dialogue.current?.close()}>
                Fermer
              </button>
            </div>
            <div className="dstory">
              <div className="fullimg">
                <Visuel projet={ouvert} />
              </div>
              {ouvert.fiche && <div className="narrative">{ouvert.fiche}</div>}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

function References() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="da26-encre" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 .265 0 0 0 0 .035 0 0 0 0 .135 -.52 -.61 -.23 0 1.34"
              result="print"
            />
            <feComposite in="print" in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
      </svg>
      <div className="marks" role="group" aria-label="Quelques références">
        <img src="/da-2026/accueil/l214.png" width={351} height={144} alt="L214" className="l214" />
        {/* Le logo est découpé dans l'en-tête du communiqué. Ce premier filtre en
            efface le fond bleu ; la feuille de style le repeint ensuite en prune. */}
        <svg
          className="notaires"
          role="img"
          aria-label="Chambre des notaires de Paris"
          viewBox="29 55 245 91"
          overflow="hidden"
        >
          <defs>
            <filter id="da26-detourage" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.1  0 0 0 0 0.13  0 0 0 0 0.3  1.53 0 0 0 -.31"
              />
            </filter>
          </defs>
          <image
            href="/da-2026/accueil/chambre-presse.jpg"
            width={1191}
            height={1684}
            filter="url(#da26-detourage)"
          />
        </svg>
        <img
          src="/da-2026/accueil/artsmark.png"
          width={400}
          height={383}
          alt="École des Arts Décoratifs – PSL"
          className="artsmark"
        />
        <div className="ywc">
          <img src="/da-2026/accueil/zywc2.png" width={250} height={188} alt="Yes We Camp" />
        </div>
        <img
          src="/da-2026/accueil/emmausmark.png"
          width={256}
          height={213}
          alt="Emmaüs Défi"
          className="emmaus"
        />
        <img
          src="/da-2026/accueil/oasis.png"
          width={297}
          height={170}
          alt="Coopérative Oasis"
          className="oasislogo"
        />
      </div>
    </>
  );
}
