import { Link } from "@tanstack/react-router";
import { rouvrirQuestion } from "@/lib/consentement";
import { LienAccueil } from "./LienAccueil";

export function Da26Footer() {
  return (
    <footer className="wrap">
      <div>
        <LienAccueil ancre="haut" className="brand">
          <img
            src="/da-2026/nowadays.jpg"
            width={356}
            height={121}
            alt="Nowadays Agency, retour en haut"
            loading="lazy"
          />
        </LienAccueil>
        <p>
          Agence de communication indépendante et engagée, spécialisée dans l’art de vivre et la
          culture.
        </p>
        <a href="mailto:laetitia@nowadaysagency.com">laetitia@nowadaysagency.com</a>
      </div>
      <div>
        <h3>Avancer ensemble</h3>
        <Link to="/accompagnement-communication">Ta Binôme de Com’</Link>
        <Link to="/cooperative-asso">Ton Agency de Com’</Link>
        <LienAccueil ancre="projets">Les projets</LienAccueil>
        <Link to="/a-propos">À propos</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div>
        <h3>Faire circuler</h3>
        <Link to="/blog">Les Tracts, le blog</Link>
        <LienAccueil ancre="manifeste">Le manifeste</LienAccueil>
        <Link to="/demarche-ethique">Ma démarche plus éthique</Link>
        <LienAccueil ancre="voix-off">La Voix Off</LienAccueil>
        <a href="https://www.instagram.com/nowadaysagency/">Instagram</a>
      </div>
      <div>
        <h3>À emporter, gratuitement</h3>
        <Link to="/formation-gratuite-instagram">La formation Instagram</Link>
        <Link to="/guide-storytelling">Le guide storytelling</Link>
        <Link to="/template-branding">Le modèle de branding</Link>
        <Link to="/template-calendrier-editorial">Le calendrier éditorial</Link>
        <Link to="/plan-communication">Le modèle de plan de com’</Link>
        <Link to="/piocher">Vous bloquez&nbsp;? Piochez.</Link>
        <Link to="/traducteur-jargon">Le traducteur de jargon</Link>
      </div>
      <div className="legal">
        <span>© 2026 Nowadays Agency</span>
        <span>Joigny · Paris · À distance</span>
        <Link to="/mentions-legales">Mentions légales</Link>
        <Link to="/cgv">CGV</Link>
        <button type="button" onClick={rouvrirQuestion}>
          Gérer mes cookies
        </button>
        <LienAccueil ancre="haut">Haut de page</LienAccueil>
      </div>
    </footer>
  );
}
