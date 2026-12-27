import { createFileRoute } from "@tanstack/react-router";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { Ouverture } from "@/components/deleguer/Ouverture";
import { Listes } from "@/components/deleguer/Listes";
import { Devis } from "@/components/deleguer/Devis";
import {
  Accord,
  Budget,
  Faq,
  Fin,
  Laetitia,
  Missions,
  Projets,
  Questions,
  References,
} from "@/components/deleguer/Sections";
import { absoluteUrl } from "@/lib/site";
import socle from "../styles/da-2026/socle.css?url";
import chute from "../styles/da-2026/chute.css?url";
import deleguer from "../styles/da-2026/deleguer.css?url";

const TITRE = "Déléguer sa communication | Culture, associations, coopératives | Nowadays";
const DESCRIPTION =
  "Je prends en charge la communication des structures culturelles, des associations et des coopératives. Budget global de mission, échelonnable, à partir de 1 250 € HT.";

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
  }),
  component: Deleguer,
});

function Deleguer() {
  return (
    <Da26Layout>
      <div id="deleguer">
        <Ouverture />
        <References />
        <Listes />
        <Missions />
        <Questions />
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
