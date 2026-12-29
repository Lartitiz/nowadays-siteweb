import { useCallback, useEffect, useRef, useState } from "react";
import { typo } from "@/components/da-2026/Briques";
import { AUDIO, SCENES, type Scene } from "@/lib/voix-off";

type Ecran = "debut" | "film" | "texte" | "fin";

const MAILTO = "mailto:laetitia@nowadaysagency.com?subject=Ma%20voix%20off%20%C3%A0%20moi";
/** Quand on arrive sur une phrase précise, un court silence avant la voix. */
const ELAN = 0.7;

function dessiner(toile: HTMLCanvasElement, scene: Scene, temps: number) {
  const g = toile.getContext("2d");
  const l = toile.clientWidth;
  const h = toile.clientHeight;
  if (!g || !l) return;
  const d = Math.min(window.devicePixelRatio || 1, 2);
  toile.width = l * d;
  toile.height = h * d;
  g.scale(d, d);
  const avance = (temps - scene.voix) / (scene.fin - scene.voix);
  const pas = l / scene.volumes.length;
  g.fillStyle = getComputedStyle(toile).color;
  scene.volumes.forEach((v, i) => {
    const haut = Math.min(h, Math.max(3, v * h * 1.25));
    g.globalAlpha = i / scene.volumes.length < avance ? 1 : 0.35;
    g.fillRect(i * pas + pas * 0.22, (h - haut) / 2, pas * 0.56, haut);
  });
}

/** Les mots de la pensée. Un signe isolé (« ou ?) reste collé à son mot. */
const decouper = (scene: Scene) => {
  const mots: { texte: string; temps: number }[] = [];
  scene.pensee.split(" ").forEach((texte, i) => {
    const dernier = mots.at(-1);
    if (dernier && (/^[?!:;»]/.test(texte) || dernier.texte === "«")) {
      dernier.texte += `\u00a0${texte}`;
    } else mots.push({ texte, temps: scene.mots[i] });
  });
  return mots;
};
const MOTS = SCENES.map(decouper);

export function VoixOff() {
  const [ecran, setEcran] = useState<Ecran>("debut");
  const [n, setN] = useState(0);
  const [joue, setJoue] = useState(false);
  const [commence, setCommence] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const toile = useRef<HTMLCanvasElement>(null);
  const film = useRef<HTMLElement>(null);
  const titreFin = useRef<HTMLHeadingElement>(null);
  /** Position demandée avant que l'audio soit prêt (iPhone attend un geste pour le charger). */
  const cible = useRef<number | null>(null);

  const afficher = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    const t = cible.current ?? a.currentTime;
    let i = SCENES.length - 1;
    while (i > 0 && t < SCENES[i].debut) i--;
    setN(i);
    film.current?.classList.toggle("parle", t >= SCENES[i].voix - 0.1);
    film.current?.querySelectorAll<HTMLElement>("[data-t]").forEach((mot) => {
      mot.classList.toggle("dit", t >= Number(mot.dataset.t) - 0.05);
    });
    if (toile.current) dessiner(toile.current, SCENES[i], t);
  }, []);

  const aller = useCallback(
    (t: number) => {
      const a = audio.current;
      if (!a) return;
      cible.current = t;
      if (a.readyState >= 1) {
        a.currentTime = t;
        cible.current = null;
      }
      afficher();
    },
    [afficher],
  );

  const jouer = useCallback(() => {
    // Refusé tant que la personne n'a pas touché la page : le bouton « Écouter » reste affiché.
    audio.current?.play().catch(() => setJoue(false));
  }, []);

  const lancer = useCallback(
    (i: number) => {
      setEcran("film");
      aller(i ? SCENES[i].voix - ELAN : 0);
      jouer();
      window.scrollTo(0, 0);
    },
    [aller, jouer],
  );

  // Dans l'e-mail, chaque phrase a son lien : la page s'ouvre dessus et essaie de la lire.
  useEffect(() => {
    // MailerLite peut coller son suivi (?utm…) après l'ancre : on ne lit que le début.
    const i = Number(window.location.hash.slice(1).split(/[?&]/)[0]);
    if (i >= 1 && i <= SCENES.length) lancer(i - 1);
  }, [lancer]);

  // Les mots s'écrivent en même temps que la voix.
  useEffect(() => {
    if (ecran !== "film") return;
    afficher();
    window.addEventListener("resize", afficher);
    let image = 0;
    const suivre = () => {
      afficher();
      image = requestAnimationFrame(suivre);
    };
    if (joue) image = requestAnimationFrame(suivre);
    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener("resize", afficher);
    };
  }, [ecran, joue, n, afficher]);

  useEffect(() => {
    if (ecran === "fin") titreFin.current?.focus();
  }, [ecran]);

  function finir() {
    audio.current?.pause();
    setEcran("fin");
    window.scrollTo(0, 0);
  }

  function passer() {
    if (n >= SCENES.length - 1) return finir();
    aller(SCENES[n + 1].debut + 0.01);
    jouer();
  }

  function revenir() {
    const t = audio.current?.currentTime ?? 0;
    aller(SCENES[t > SCENES[n].voix + 1 ? n : Math.max(0, n - 1)].debut + 0.01);
    jouer();
  }

  return (
    <div className="voix-off">
      <audio
        ref={audio}
        src={AUDIO}
        preload="auto"
        onLoadedMetadata={(e) => {
          if (cible.current === null) return;
          e.currentTarget.currentTime = cible.current;
          cible.current = null;
        }}
        onPlay={() => {
          setJoue(true);
          setCommence(true);
        }}
        onPause={() => setJoue(false)}
        onSeeked={afficher}
        onEnded={finir}
      />
      {ecran === "debut" && (
        <section className="scene debut">
          <img
            src="/media/voix-off/photo-0.webp"
            width={1200}
            height={900}
            alt="Laetitia dans son fauteuil, en gilet jaune, devant une grande fenêtre"
          />
          <h1>
            Un e-mail <em>très poli</em>
          </h1>
          <p>
            Je vous ai écrit un e-mail de bienvenue. Et pendant que vous le lisez, voilà ce que je
            pense vraiment. Avec ma voix, et en une minute.
          </p>
          <button type="button" className="pill solid" onClick={() => lancer(0)}>
            Allumer la voix off
          </button>
          <button type="button" className="lien" onClick={() => setEcran("texte")}>
            Lire sans le son
          </button>
        </section>
      )}
      {ecran === "film" && (
        <section className="scene film" ref={film}>
          <h1 className="sr-only">La voix off</h1>
          <div className="photos">
            {/* Toutes chargées d'avance : le changement de scène ne montre jamais de vide. */}
            {SCENES.map((s, i) => (
              <img
                key={s.photo}
                src={s.photo}
                width={800}
                height={1000}
                alt={i === n ? s.alt : ""}
                className={i === n ? "vue" : undefined}
              />
            ))}
          </div>
          <p className="polie">{typo(SCENES[n].polie)}</p>
          <p className="pensee">
            {/* Le navigateur attend souvent un geste avant de lire le son : on le propose en grand. */}
            {!commence && !joue && (
              <button type="button" className="jouer" onClick={jouer}>
                Écouter ce que je pense
              </button>
            )}
            <span key={n} hidden={!commence && !joue}>
              {MOTS[n].map((m) => (
                <span key={m.temps}>
                  <span data-t={m.temps}>{m.texte}</span>{" "}
                </span>
              ))}
            </span>
          </p>
          <div className="regie">
            <canvas ref={toile} aria-hidden="true" />
            <div className="commandes" hidden={!commence && !joue}>
              <button type="button" className="lien" onClick={revenir}>
                Revenir
              </button>
              <button
                type="button"
                className="jouer"
                onClick={() => (joue ? audio.current?.pause() : jouer())}
              >
                {joue ? "Pause" : "Reprendre"}
              </button>
              <button type="button" className="lien" onClick={passer}>
                Passer
              </button>
            </div>
          </div>
        </section>
      )}
      {ecran === "texte" && (
        <section className="texte">
          <h1>
            La voix off, <em>à lire</em>
          </h1>
          {SCENES.map((s) => (
            <div key={s.debut} className="passage">
              <img src={s.photo} width={800} height={1000} alt={s.alt} loading="lazy" />
              <p>{typo(s.polie)}</p>
              <p className="dite">{typo(s.pensee)}</p>
            </div>
          ))}
        </section>
      )}
      {(ecran === "fin" || ecran === "texte") && (
        <>
          <section className="scene fin">
            <h2 ref={titreFin} tabIndex={-1}>
              {typo("Et vous, qu'est-ce qui vous a donné envie de vous inscrire ?")}
            </h2>
            <p>
              Répondez-moi, même en deux lignes. Si vous me dites où vous bloquez, je vous réponds
              avec une piste concrète, en général sous 48&nbsp;h.
            </p>
            <a className="jouer" href={MAILTO}>
              Répondre à Laetitia
            </a>
            <button type="button" className="lien" onClick={() => lancer(0)}>
              {ecran === "fin" ? "Réécouter" : "Écouter avec le son"}
            </button>
          </section>
          <section className="conseil">
            <h2>
              Votre voix off <em>à vous</em>
            </h2>
            <p>
              Voilà déjà un conseil Instagram. Filmez-vous pendant que vous travaillez, sans parler.
              Ensuite, ajoutez votre voix par-dessus, et racontez ce que vous pensiez à ce
              moment-là.
            </p>
          </section>
        </>
      )}
      <noscript>
        {SCENES.map((s) => (
          <p key={s.debut}>
            {typo(s.polie)} <em>{typo(s.pensee)}</em>
          </p>
        ))}
      </noscript>
    </div>
  );
}
