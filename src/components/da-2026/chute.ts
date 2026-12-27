/*
 * La chute des mots, avec le moteur physique matter-js (MIT), servi depuis
 * public/da-2026/ et chargé seulement sur les pages qui l'utilisent.
 *
 * On simule d'abord la chute sans la montrer, jusqu'à obtenir un tas qui ne
 * touche pas le texte et dont les mots restent lisibles, puis on la rejoue.
 * Une fois posés, les mots s'attrapent à la souris et sautent au toucher.
 */
type Corps = {
  position: { x: number; y: number };
  angle: number;
  speed: number;
  isSleeping: boolean;
  bounds: { min: { y: number } };
};
type Mot = { el: HTMLElement; corps: Corps; w: number; h: number };
type Pose = [number, number, number];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Moteur = any;

const SCRIPT = "/da-2026/matter.min.js";
const PAS = 8;
const PETIT = 641;

let chargement: Promise<Moteur> | undefined;
function chargerMoteur(): Promise<Moteur> {
  chargement ??= new Promise((ok, ko) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.onload = () => ok((window as unknown as { Matter: Moteur }).Matter);
    s.onerror = () => {
      chargement = undefined;
      ko(new Error("matter-js indisponible"));
    };
    document.head.append(s);
  });
  return chargement;
}

function hasard(g: number) {
  return () => {
    g = (g + 0x6d2b79f5) | 0;
    let t = Math.imul(g ^ (g >>> 15), 1 | g);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const souffler = () => new Promise((ok) => setTimeout(ok));

export function activerChute(bloc: HTMLElement) {
  const texte = bloc.querySelector<HTMLElement>(".chute-texte")!;
  const tas = bloc.querySelector<HTMLElement>(".chute-mots")!;
  const els = [...tas.querySelectorAll("li")];
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fin = new AbortController();
  const { signal } = fin;

  let M: Moteur;
  let monde: Moteur;
  let mots: Mot[] = [];
  let image = 0;
  let largeur = 0;
  let tour = 0;
  let minuterie = 0;
  let prise: Moteur = null;

  const poser = (m: Mot, [x, y, a]: Pose) => {
    m.el.style.transform = `translate(${x - m.w / 2}px, ${y - m.h / 2}px) rotate(${a}rad)`;
  };
  const poseDe = (m: Mot): Pose => [m.corps.position.x, m.corps.position.y, m.corps.angle];
  const dessiner = () => mots.forEach((m) => poser(m, poseDe(m)));
  const basDuTexte = () =>
    (texte.firstElementChild?.lastElementChild ?? texte).getBoundingClientRect().bottom -
    bloc.getBoundingClientRect().top;

  const enVue = (y: number) =>
    new Promise<void>((ok) => {
      const voir = () => {
        if (bloc.getBoundingClientRect().top + y > window.innerHeight) return;
        window.removeEventListener("scroll", voir);
        ok();
      };
      window.addEventListener("scroll", voir, { signal, passive: true });
      voir();
    });

  function simuler(nombre: number, graine: number, tailles: { w: number; h: number }[]) {
    const L = bloc.clientWidth;
    const H = bloc.clientHeight;
    const petit = L < PETIT;
    const alea = hasard(graine);
    monde = M.Engine.create({
      enableSleeping: true,
      positionIterations: 8,
      velocityIterations: 6,
    });
    monde.gravity.y = 1.6;
    const mur = { isStatic: true, friction: petit ? 0.15 : 0.6 };
    M.Composite.add(monde.world, [
      M.Bodies.rectangle(L / 2, H + 60, L * 3, 120, mur),
      M.Bodies.rectangle(-60, H / 2 - 1500, 120, H * 2 + 5000, mur),
      M.Bodies.rectangle(L + 60, H / 2 - 1500, 120, H * 2 + 5000, mur),
    ]);
    const colonnes = [0.14, 0.84, 0.37, 0.62, 0.2, 0.78, 0.5, 0.32, 0.68, 0.46];
    mots = els.slice(0, nombre).map((el, i) => {
      const { w, h } = tailles[i];
      const colonne = petit ? (i % 2 ? 0.72 : 0.28) : colonnes[i % colonnes.length];
      const x = Math.max(w / 2 + 6, Math.min(L - w / 2 - 6, L * (colonne + (alea() - 0.5) * 0.1)));
      const corps = M.Bodies.rectangle(x, -100 - i * (petit ? 110 : 150), w, h, {
        chamfer: { radius: h / 2 - 1 },
        restitution: 0.1,
        friction: petit ? 0.12 : 0.4,
        frictionStatic: petit ? 0.3 : 0.9,
        density: 0.002,
        angle: (alea() - 0.5) * (petit ? 0.4 : 1.1),
        sleepThreshold: 40,
      });
      M.Body.setVelocity(corps, { x: 0, y: 14 });
      return { el, corps, w, h };
    });
    M.Composite.add(
      monde.world,
      mots.map((m) => m.corps),
    );
    const film: Pose[][] = [];
    for (let k = 0; k < 620; k++) {
      M.Engine.update(monde, PAS);
      if (k % 2) film.push(mots.map(poseDe));
    }
    return film;
  }

  function vivre() {
    cancelAnimationFrame(image);
    let avant = performance.now();
    let reste = 0;
    let repos = 0;
    const suivant = (t: number) => {
      reste += Math.min(50, t - avant);
      avant = t;
      for (; reste >= PAS; reste -= PAS) M.Engine.update(monde, PAS);
      dessiner();
      repos = mots.every((m) => m.corps.isSleeping) ? repos + 1 : 0;
      if (repos < 20) image = requestAnimationFrame(suivant);
    };
    image = requestAnimationFrame(suivant);
  }

  async function monter(tomber: boolean) {
    const moi = ++tour;
    cancelAnimationFrame(image);
    prise = null;
    largeur = bloc.clientWidth;
    els.forEach((e) => (e.hidden = false));
    const tailles = els.map((e) => ({ w: e.offsetWidth, h: e.offsetHeight }));
    const bas = basDuTexte();
    tas.style.setProperty("--bas", `${bas}px`);

    const debut = performance.now();
    let film: Pose[][] = [];
    // On enlève un mot à la fois quand la place manque sous le texte.
    recherche: for (let n = els.length; n >= 4; n--) {
      for (let g = 1; g <= 12; g++) {
        film = simuler(n, g * 31 + n, tailles);
        const presse = performance.now() - debut > 900;
        const bon =
          Math.min(...mots.map((m) => m.corps.bounds.min.y)) > bas + 20 &&
          mots.every((m) => m.corps.speed < 0.6 && Math.cos(m.corps.angle) > (presse ? 0.3 : 0.72));
        if (bon) break recherche;
        await souffler();
        if (moi !== tour || signal.aborted) return;
      }
    }
    els.forEach((e, i) => (e.hidden = i >= mots.length));
    if (!tomber) {
      dessiner();
      bloc.classList.add("chute-prete");
      return;
    }

    // Les mots attendent au-dessus du bloc que leur point de chute soit à l'écran.
    tas.classList.add("tombe");
    film[0].forEach((p, i) => poser(mots[i], p));
    bloc.classList.add("chute-prete");
    await enVue(bas + 90);
    if (moi !== tour || signal.aborted) return;
    const depart = performance.now();
    const jouer = (t: number) => {
      const k = Math.max(0, Math.floor((t - depart) / (PAS * 2)));
      if (k >= film.length) {
        tas.classList.remove("tombe");
        dessiner();
        vivre();
        return;
      }
      film[k].forEach((p, i) => poser(mots[i], p));
      image = requestAnimationFrame(jouer);
    };
    jouer(depart);
  }

  const point = (e: PointerEvent) => {
    const r = bloc.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const reveiller = () => mots.forEach((m) => M.Sleeping.set(m.corps, false));

  function brancher() {
    els.forEach((el, i) =>
      el.addEventListener(
        "pointerdown",
        (e) => {
          if (calme || tas.classList.contains("tombe") || !mots[i]) return;
          const { corps } = mots[i];
          const p = point(e);
          reveiller();
          if (e.pointerType !== "mouse") {
            M.Body.setVelocity(corps, { x: p.x < corps.position.x ? 3 : -3, y: -9 });
            vivre();
            return;
          }
          e.preventDefault();
          prise = M.Constraint.create({
            pointA: p,
            bodyB: corps,
            pointB: { x: p.x - corps.position.x, y: p.y - corps.position.y },
            stiffness: 0.12,
            damping: 0.1,
            length: 0,
          });
          M.Composite.add(monde.world, prise);
          vivre();
        },
        { signal },
      ),
    );
    window.addEventListener(
      "pointermove",
      (e) => {
        if (!prise) return;
        prise.pointA = point(e);
        reveiller();
      },
      { signal },
    );
    window.addEventListener(
      "pointerup",
      () => {
        if (!prise) return;
        M.Composite.remove(monde.world, prise);
        prise = null;
      },
      { signal },
    );
    window.addEventListener(
      "resize",
      () => {
        if (bloc.clientWidth === largeur) return;
        clearTimeout(minuterie);
        minuterie = window.setTimeout(() => monter(false), 160);
      },
      { signal },
    );
  }

  Promise.all([chargerMoteur(), document.fonts.ready])
    .then(([moteur]) => {
      if (signal.aborted) return;
      M = moteur;
      bloc.classList.add("chute-active");
      brancher();
      return monter(!calme);
    })
    .catch(() => bloc.classList.add("chute-prete"));

  return () => {
    fin.abort();
    tour++;
    clearTimeout(minuterie);
    cancelAnimationFrame(image);
    bloc.classList.remove("chute-active", "chute-prete");
    tas.classList.remove("tombe");
    els.forEach((e) => {
      e.hidden = false;
      e.style.transform = "";
    });
  };
}
