import { createFileRoute } from "@tanstack/react-router";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { Ouverture } from "@/components/deleguer/Ouverture";
import { Listes } from "@/components/deleguer/Listes";
import { Devis } from "@/components/deleguer/Devis";
import { Missions } from "@/components/deleguer/Missions";
import { Phrases } from "@/components/deleguer/Phrases";
import { Roue } from "@/components/deleguer/Roue";
import {
  Accord,
  Budget,
  Faq,
  Fin,
  Laetitia,
  Projets,
  References,
} from "@/components/deleguer/Sections";
import { ficheAgency, jsonLd } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import socle from "../styles/da-2026/socle.css?url";
import chute from "../styles/da-2026/chute.css?url";
import deleguer from "../styles/da-2026/deleguer.css?url";

const TITRE = "Agence de communication pour associations et culture";
const DESCRIPTION =
  "Vous me confiez votre communication, du premier plan au bilan. Pour les associations, la culture et les entreprises. À partir de 3 500 € HT la mission.";

export const Route = createFileRoute("/cooperative-asso")({
  head: () => ({
    meta: [
      { title: TITRE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITRE },
      { property: "og:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/cooperative-asso") },
      { rel: "stylesheet", href: socle },
      { rel: "stylesheet", href: chute },
      { rel: "stylesheet", href: deleguer },
    ],
    scripts: [jsonLd(ficheAgency)],
  }),
  component: Deleguer,
});

function Deleguer() {
  return (
    <Da26Layout page="deleguer">
      <div id="deleguer">
        <Ouverture />
        <References />
        <Listes />
        <Roue />
        <Missions />
        <Phrases />
        <Devis />
        <Budget />
        <Projets />
        <Laetitia />
        <Accord />
        <Faq />
        <Fin />
      </div>
    </Da26Layout>
  );
}
