import { Link } from "@tanstack/react-router";

import aire from "@/assets/etudes-pro/la-prochaine-aire.jpg.asset.json";
import { Bande, Duo } from "@/components/da-2026/Briques";
import { imageSize } from "@/lib/image-sizes";

const taille = imageSize(aire.url);

// L'histoire de Joigny : la colonne vertébrale de la page « À propos ».
//
// 🔑 Récit fourni par Laetitia elle-même (06/08). Aucun fait ajouté : Paris
// pendant trente ans, arrivée à Joigny en 2021, la crise d'éco-anxiété, la
// newsletter de la Convergence des Possibles, le mail envoyé, La Prochaine
// Aire co-fondée en 2023 dans une ancienne maison éclusière au bord de l'Yonne.
//
// 🔑 « Ce qu'un e-mail peut faire » est le pivot : c'est là que le récit
// personnel devient un argument professionnel. Ne pas le déplacer ni le diluer.
//
// 🔑 On passe VITE sur l'angoisse et on s'installe dans ce qui l'a dénouée :
// c'est la règle que Laetitia s'impose ailleurs, elle vaut aussi pour elle.
export function Recit() {
  return (
    <>
      <Duo
        titre={
          <>
            2021. J’arrive à Joigny en pleine <em>tempête</em>
          </>
        }
      >
        <p>
          J’ai créé Nowadays en 2017. Quatre ans plus tard, après trente ans à Paris, je me suis
          installée à Joigny, et j’y suis arrivée dans une belle tempête intérieure. Une crise
          d’éco-anxiété&nbsp;: ce moment où vous mesurez l’ampleur de ce qui vient, et où vous ne
          savez plus quoi en faire.
        </p>
        <p>
          Dans les podcasts que j’écoutais alors, une phrase revenait tout le temps. Pour sortir de
          l’éco-anxiété, il faut s’ancrer localement. Agir là où on est, à l’échelle où on peut.
        </p>
      </Duo>

      <Bande fond="lilas">
        <div className="centre">
          <h2>
            Un <em>e‑mail</em>
          </h2>
          <p>
            Un jour, un peu au hasard, je me suis inscrite à la newsletter de{" "}
            <a
              // Leur propre domaine ne répondait pas au 06/08 : on pointe leur
              // page d'association, qui fonctionne, en attendant leur site.
              href="https://www.helloasso.com/associations/convergence-des-possibles"
              target="_blank"
              rel="noopener"
            >
              la Convergence des Possibles
            </a>
            , qui recense les événements engagés du coin. Rien d’extraordinaire&nbsp;: une liste.
            Des ateliers, des rencontres, des initiatives.
          </p>
        </div>
        <p className="grande-phrase larmes">
          Quand je l’ai reçue, j’ai fondu en <em>larmes.</em>
        </p>
        <div className="reponse">
          <p>Ça bougeait déjà, ici, chez moi. Et je pouvais en faire partie.</p>
          <div className="courrier" data-fond="blanc">
            <p>J’ai répondu dans la foulée&nbsp;:</p>
            <p>
              «&nbsp;Merci pour cette newsletter. Ça me fait un bien fou de savoir que des choses
              existent ici. Si je peux aider bénévolement en communication, ce sera avec grand
              plaisir.&nbsp;»
            </p>
          </div>
        </div>
      </Bande>

      <Duo
        titre={
          <>
            Ce qu’un e‑mail peut <em>faire</em>
          </>
        }
      >
        <p>Je fais ce métier depuis dix ans. Ce jour-là, je l’ai reçu de l’autre côté.</p>
        <p>
          Une newsletter bricolée par des bénévoles, sans budget, m’a fait plus de bien que
          n’importe quelle campagne. Pas parce qu’elle était belle. Parce qu’elle disait&nbsp;:{" "}
          <em>il se passe des choses ici, et tu peux en être.</em> Elle ne m’a pas alarmée. Elle ne
          m’a rien vendu. Elle m’a donné une place.
        </p>
        <p>
          C’est de là que vient tout le reste&nbsp;: mon refus des messages qui culpabilisent, ma
          manie de transmettre plutôt que de garder. Une communication qui ne rend pas les gens plus
          capables ne m’intéresse pas.
        </p>
      </Duo>

      <section className="aire">
        <img
          src={aire.url}
          {...taille}
          loading="lazy"
          alt="La Prochaine Aire, une ancienne maison éclusière au bord de l’Yonne, à Joigny"
        />
        <div>
          <h2>
            La Prochaine <em>Aire</em>
          </h2>
          <div className="texte">
            <p>
              De ce mail sont nées des rencontres. Des gens qui, comme moi, cherchaient du sens, du
              collectif, de quoi agir. Ensemble, on s’est mis à rêver d’un lieu.
            </p>
            <p>
              En 2023, j’ai co-fondé{" "}
              <a href="https://laprochaineaire.fr/" target="_blank" rel="noopener">
                La Prochaine Aire
              </a>
              &nbsp;: une ancienne maison éclusière au bord de l’Yonne, sur une vélo-route,
              transformée en tiers-lieu associatif. Un endroit de passage où l’on vient poser ses
              valises, ses idées, ses colères et ses envies.
            </p>
            <p>
              <a
                href="https://reporterre.net/En-terre-RN-une-maison-d-eclusier-cultive-les-alternatives-et-la-solidarite"
                target="_blank"
                rel="noopener"
              >
                Reporterre lui a consacré un reportage
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <Bande fond="beurre" className="centre">
        <h2>
          Pourquoi je vous raconte <em>ça</em>
        </h2>
        <p>
          Parce que c’est exactement ce que je vous propose de faire. Pas d’être visible à tout
          prix&nbsp;: de trouver les mots qui donnent une place aux gens que votre projet concerne.
        </p>
        <p>C’est plus lent que les recettes. Ça tient beaucoup plus longtemps.</p>
      </Bande>
    </>
  );
}

export function EnBref() {
  return (
    <Bande>
      <h2>
        En <em>bref</em>
      </h2>
      <dl className="lignes">
        <div>
          <dt>Le métier</dt>
          <dd>10 ans de marketing digital, et plus de 150 projets accompagnés.</dd>
        </div>
        <div>
          <dt>La transmission</dt>
          <dd>
            Des conférences à l’École des arts décoratifs de Paris, des formations au Bureau de la
            mode et du design, et des interventions devant des étudiant·es de l’ENS et des Mines.
            Transmettre fait partie du métier&nbsp;: une communication qui n’émancipe pas ses
            destinataires n’est pas une communication qui m’intéresse.
          </dd>
        </div>
        <div>
          <dt>Une agence de communication engagée à Joigny, en Bourgogne</dt>
          <dd>
            Nowadays est donc basée à Joigny, dans l’Yonne, en Bourgogne-Franche-Comté. Les ateliers
            et les sessions de travail se font en visio&nbsp;: on peut construire votre
            communication depuis n’importe où en France, et c’est ce que je fais la plupart du
            temps. Les projets accompagnés vont de la créatrice installée à son atelier jusqu’à la
            coopérative nationale&nbsp;: mode responsable, artisanat, associations, ONG, culture,
            design.
          </dd>
        </div>
        <div>
          <dt>Ce que je refuse, et pourquoi</dt>
          <dd>
            Pas de fausse rareté, pas de compte à rebours agressif, pas de message qui culpabilise.
            Une communication juste montre ses limites, explique, contextualise. J’ai écrit tout ça
            noir sur blanc (les méthodes, les refus, et mes propres limites) dans{" "}
            <Link to="/demarche-ethique">ma démarche plus éthique et mon manifeste</Link>. C’est
            aussi là que j’explique d’où vient le nom «&nbsp;Nowadays&nbsp;».
          </dd>
        </div>
      </dl>
    </Bande>
  );
}
