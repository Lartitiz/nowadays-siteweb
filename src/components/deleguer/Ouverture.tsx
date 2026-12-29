import { Chute, type MotQuiTombe } from "@/components/da-2026/Chute";
import { CALENDLY_AGENCY_URL } from "@/lib/links";

const MOTS: MotQuiTombe[] = [
  { mot: "Réseaux sociaux", grand: true },
  { mot: "Relations presse" },
  { mot: "Site web", grand: true },
  { mot: "Newsletters" },
  { mot: "Stratégie", grand: true },
  { mot: "Vous respirez", grand: true, accent: true },
  { mot: "Identité visuelle" },
  { mot: "Influence" },
  { mot: "Événementiel", grand: true },
  { mot: "Référencement Google" },
];

export function Ouverture() {
  return (
    <Chute mots={MOTS} label="Ce que vous pouvez me confier" className="wrap">
      <div className="ouverture">
        <p>Ton Agency de Com’, agence de communication engagée</p>
        <h1>
          <span>
            Déléguez <i>votre com’</i>
          </span>{" "}
          <em>
            <i>et concentrez-vous</i> <i>sur l’essentiel.</i>
          </em>
        </h1>
        <p className="promesse">
          Une communication pro, réactive et stylée pour les associations, les institutions
          culturelles et les entreprises qui ont une campagne à lancer et déjà des journées bien
          remplies.{" "}
          <span>
            À&nbsp;partir de 3&nbsp;500&nbsp;€&nbsp;HT (4&nbsp;200&nbsp;€&nbsp;TTC) la mission.
          </span>
        </p>
        <a className="pill solid" href={CALENDLY_AGENCY_URL} target="_blank" rel="noopener">
          Réserver un appel découverte
        </a>
        <p className="note">45 minutes, gratuites, sans engagement.</p>
      </div>
    </Chute>
  );
}
