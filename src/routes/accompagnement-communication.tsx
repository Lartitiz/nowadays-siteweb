import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Da26Layout } from "@/components/da-2026/Da26Layout";
import { CALENDLY_BINOME_URL } from "@/lib/links";
import { ficheBinome, jsonLd } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import { Chute, type MotQuiTombe } from "@/components/da-2026/Chute";
import { activerEnsemble } from "@/components/ensemble/interactions";
import socle from "../styles/da-2026/socle.css?url";
import chute from "../styles/da-2026/chute.css?url";
import ensemble from "../styles/da-2026/ensemble.css?url";

const title = "Ta binôme de com’ | Accompagnement 6 mois | Nowadays";
const description = "Accompagnantes, formatrices, artistes, créatrices : six mois à deux pour mettre en place ta communication, du site à la prospection. 450 € TTC par mois.";
export const Route = createFileRoute("/accompagnement-communication")({
 head: () => ({
   meta: [
     {title}, {name:"description",content:description},
     {property:"og:title",content:title}, {property:"og:description",content:description},
   ],
   links: [
     {rel:"canonical",href:absoluteUrl("/accompagnement-communication")},
     {rel:"stylesheet",href:socle}, {rel:"stylesheet",href:chute}, {rel:"stylesheet",href:ensemble},
   ],
   scripts: [jsonLd(ficheBinome)],
 }),
 component: FaireEnsemble,
});

const MOTS: MotQuiTombe[] = [
 {mot:"Instagram",grand:true}, {mot:"Identité visuelle"}, {mot:"Site web",grand:true}, {mot:"Newsletter"},
 {mot:"Branding",grand:true}, {mot:"Toi et moi",grand:true,accent:true}, {mot:"Presse"}, {mot:"E-mailing"},
 {mot:"Plan de com’",grand:true}, {mot:"Prospection"},
];

function FaireEnsemble(){
 const page=useRef<HTMLDivElement>(null);
 useEffect(()=>{ if(page.current) return activerEnsemble(page.current); },[]);
 return <Da26Layout page="offre"><div id="ensemble" ref={page}>
<section className="ouverture">
 <Chute mots={MOTS} label="Ce qu’on met en place ensemble" className="width">
 <div className="intro">
  <img src="/da-2026/ensemble/binome.png" alt="Ta binôme de com’" className="signature" />
  <h1>6 mois pour mettre en place <em>toute ta communication.</em></h1>
  <p>Ton branding, ta stratégie, ton site, tes posts, tes emails&nbsp;: <span className="block">je mets tout en place avec toi.</span></p>
  <p className="pourqui">Pour les accompagnantes, les formatrices, les artistes et les créatrices qui gèrent leur activité seules. On travaille à deux pendant six mois, en visio, partout en France.</p>
  <div className="book"><a className="action" href={CALENDLY_BINOME_URL} target="_blank" rel="noopener">Réserver un appel découverte</a><small>450 € TTC par mois (375 € HT)</small></div>
 </div>
 </Chute>
</section>
<section className="width references" aria-label="Quelques références">
 <h2>On a fait équipe.</h2>
 <div className="marks"><img className="tiket" src="/da-2026/ensemble/atelier-tiket.webp" alt="Atelier Tiket" /><img className="boom" src="/da-2026/ensemble/boom-boom-dance.webp" alt="Boom Boom Dance" /><img className="iki" src="/da-2026/ensemble/ikigai.webp" alt="Cap sur Ikigaï" /><img className="hopla" src="/da-2026/ensemble/hopla.webp" alt="Hopla Studio" /><img className="nap" src="/da-2026/ensemble/napperon.webp" alt="Napperon" /></div>
</section>
<section className="space classeur" id="dossiers" aria-labelledby="sommaire"><div className="width folio">
 <div className="index">
 <h2 id="sommaire">Dans six mois, <em>tu repars avec quoi ?</em></h2>
 <p>On choisit tes priorités. Chaque mois, on regarde ce qui t’apporte des demandes et des ventes. Et on ajuste.</p>
 <nav aria-label="Sommaire des réalisations">
 <a href="#strategie"><span className="long">Ta stratégie et ton identité visuelle</span><span className="court">Stratégie</span></a>
 <a href="#site"><span className="long">Ton site créé ou refait</span><span className="court">Site</span></a>
 <a href="#reseaux"><span className="long">Tes posts Instagram et LinkedIn publiés</span><span className="court">Réseaux</span></a>
 <a href="#emails"><span className="long">Ta newsletter et tes emails automatisés</span><span className="court">Emails</span></a>
 <a href="#prospection"><span className="long">Ta prospection lancée</span><span className="court">Prospection</span></a>
 <a href="#presse"><span className="long">Tes premiers messages envoyés à la presse</span><span className="court">Presse</span></a>
 </nav>
 <div className="pages" hidden><button type="button" aria-label="Fiche précédente">←</button><output>1 / 6</output><button type="button" aria-label="Fiche suivante">→</button></div></div>
 <div className="pile">
 <article id="strategie" className="feuille beurre">
  <span className="patte">Stratégie</span>
  <div className="papier">
  <h3>Ton identité visuelle et <em>ton plan de com’.</em></h3>
  <p>On cherche ce qui donne envie de choisir ton offre. Je crée ta palette, je choisis tes typos et je prépare ton plan de com’. Tu sais quoi publier, où et quand.</p>
  <button className="extraits charte" type="button" aria-haspopup="dialog" data-titre="Lumilace · Identité visuelle" aria-label="Feuilleter la charte de Lumilace"><span className="planches">
    <img src="/da-2026/ensemble/lum1.png" loading="lazy" alt="Couverture de la charte Lumilace, détail d’une lampe allumée" />
    <img src="/da-2026/ensemble/lum9.png" loading="lazy" alt="La palette de Lumilace, chaux, nuit, écru, brun et plomb" />
    <img src="/da-2026/ensemble/lum5.png" loading="lazy" alt="Direction photo, les ombres, le luminaire et le geste à l’atelier" />
    <img src="/da-2026/ensemble/lum6.png" loading="lazy" alt="Déclinaisons du logo sur fond clair et foncé" />
    <img src="/da-2026/ensemble/lum10.png" loading="lazy" alt="Proportions dans la palette, dominante chaux et écru" />
   </span><span className="feuilleter">Feuilleter la charte de Lumilace</span></button></div>
 </article>
 <article id="site" className="feuille lilas">
  <span className="patte">Site internet</span><div className="papier">
  <h3>Ton site <em>prêt à vendre.</em></h3>
  <p>Je crée ton site ou je refais celui que tu as. J’écris, je mets en page et on vérifie ensemble qu’on peut facilement acheter, réserver ou demander un devis. Le nombre de pages est écrit dans ta proposition.</p>
  <a className="capture" href="https://gotrashy.fr/" target="_blank" rel="noopener" aria-label="Ouvrir le site de Gotrashy"><div className="ecran"><div className="cadre"><iframe src="/da-2026/ensemble/gotrashy.html" sandbox="" loading="lazy" tabIndex={-1} aria-hidden="true" title="Maquette de l’accueil de Gotrashy"></iframe></div></div><span>Voir le site de Margot, directrice artistique ↗</span></a>
  </div>
 </article>
 <article id="reseaux" className="feuille prune">
  <span className="patte">Instagram et LinkedIn</span><div className="papier">
  <h3>Tes posts publiés <em>et tes modèles prêts.</em></h3>
  <p>Je crée les visuels et j’écris les textes. On les adapte à Instagram et à LinkedIn, puis on publie. Tu gardes tous les modèles pour la suite.</p>
  <button className="extraits insta" type="button" aria-haspopup="dialog" data-titre="La Voix Naissante · Extraits du carrousel de Cindy" aria-label="Voir le carrousel de Cindy · La Voix Naissante"><span className="planches">
    <img src="/da-2026/ensemble/cyn1.png" loading="lazy" alt="Je sais ce que ça fait de ne pas être crue." />
    <img src="/da-2026/ensemble/cyn6.png" loading="lazy" alt="Des mamans à qui on répond que ça va passer, j’en croise beaucoup." />
    <img src="/da-2026/ensemble/cyn7.png" loading="lazy" alt="Elles finissent par se taire en pensant qu’elles exagèrent." />
    <img src="/da-2026/ensemble/cyn8.png" loading="lazy" alt="Portrait de Cindy. C’est pour ça que je fais ce que je fais." />
    <img src="/da-2026/ensemble/cyn9.png" loading="lazy" alt="Cindy accompagne les mamans après la naissance à domicile autour de Treillières." />
    <img src="/da-2026/ensemble/cyn10.png" loading="lazy" alt="Elle écoute les mères et les aide à trouver les mots pour exprimer leurs inquiétudes." />
    <img src="/da-2026/ensemble/cyn11.png" loading="lazy" alt="Si tu as l’impression de parler sans être entendue, tu peux m’écrire." />
   </span><span className="feuilleter">Voir le carrousel de Cindy · La Voix Naissante</span></button></div>
 </article>
 <article id="emails" className="feuille beurre">
  <span className="patte">Emailing</span><div className="papier">
  <h3>Ta newsletter envoyée. <em>Tes emails programmés.</em></h3>
  <p>J’écris ta newsletter, je crée ta page d’inscription et je programme tes emails de bienvenue. On s’inscrit pour tester ce que tes abonné·es vont recevoir.</p>
  <a className="capture" href="https://omflowher.com/lettres/" target="_blank" rel="noopener">
   <div className="ecran"><img src="/da-2026/ensemble/Boussole.jpg" width="1567" height="780" alt="Retrouver ta boussole, la lettre hebdomadaire de Nora" loading="lazy" /></div>
   <span>Voir la page d’inscription de Nora ↗</span>
  </a></div>
 </article>
 <article id="prospection" className="feuille lilas">
  <span className="patte">Prospection</span><div className="papier">
  <h3>Des contacts qualifiés, <em>des messages déjà envoyés.</em></h3>
  <p>Je repère les personnes à qui proposer ton travail. On personnalise les premiers messages et on les envoie. Tu gardes le fichier de suivi et les prochaines dates de relance.</p>
  <div className="fiche-pro"><small>Pour Margot, directrice artistique</small><p>Un message pour chaque projet.</p>
  <div>Un groupe qui prépare son album</div><div>Une pochette à montrer en exemple</div><div>Une date pour reprendre contact</div></div>
  </div>
 </article>
 <article id="presse" className="feuille beurre">
  <span className="patte">Relations presse</span><div className="papier">
  <h3>Tes premiers sujets <em>proposés aux médias.</em></h3>
  <p>On cherche ce qui, dans ton actualité, peut intéresser une rédaction. J’écris ton communiqué, je le mets en page et on l’envoie aux journalistes qui couvrent ton sujet.</p>
  <button className="extraits communiques" type="button" aria-haspopup="dialog" data-titre="Maquettes de communiqués de presse" aria-label="Voir les maquettes pour ENSCO et Old Soul Finds"><span className="planches">
    <img src="/da-2026/ensemble/cpens.png" loading="lazy" alt="ENSCO, lancement du coussin de méditation deux-en-un" />
    <img src="/da-2026/ensemble/cpcawa.png" loading="lazy" alt="Old Soul Finds, l’upcycling version VHS" />
   </span><span className="feuilleter">Voir les maquettes pour ENSCO et Old Soul Finds</span></button></div>
 </article>
 </div>
</div></section>
<section className="width space sixmois" id="deroule">
 <div className="en-tete"><h2>Nos 6 mois <em>ensemble.</em></h2>
 <p className="exemple">Voici un exemple.</p>
 <p>On adapte le calendrier à tes priorités. Si ton site est déjà prêt et que tu veux décrocher de nouveaux contrats, on commence par la prospection.</p></div>
 <div className="planning"><div className="reliure" aria-hidden="true"></div>
 <ol>
 <li><span>Mois 1</span><h3>On remet tout à plat.</h3><p>On décortique tes ventes et les retours de tes client·es. Qu’est-ce qui leur donne envie ? Qu’est-ce qui les fait hésiter ?</p></li>
 <li><span>Mois 2</span><h3>Ton plan de com’ est prêt.</h3><p>Je prépare ton calendrier de publication. Tu sais quoi raconter, à qui, où et quand. On se répartit le travail.</p></li>
 <li><span>Mois 3</span><h3>Ton site est en ligne.</h3><p>Que tu en aies déjà un ou pas, je te prépare un site professionnel, à ton image, qui rend ton offre désirable. On publie, puis on teste tout le parcours, de la première visite à la commande.</p></li>
 <li><span>Mois 4</span><h3>Tes posts sont en ligne.</h3><p>Je prépare les textes et les visuels. On publie sur Instagram ou LinkedIn et on regarde ce qui déclenche des demandes.</p></li>
 <li><span>Mois 5</span><h3>On lance ta prospection.</h3><p>Je repère les bonnes personnes et je prépare les messages. On envoie les premiers et on cale les relances.</p></li>
 <li><span>Mois 6</span><h3>Tes emails partent.</h3><p>On lance ta séquence d’emails ou on contacte la presse. Puis on regarde ce qui t’a aidé à vendre et on prépare la suite.</p></li>
 </ol></div>
 <div className="rythmes">
 <div><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="12" width="28" height="24" rx="5"/><path d="M32 20l11-6v20l-11-6"/></svg><div><h3>6 visios de 2 h</h3><p>On ouvre tes outils et on travaille à deux, en direct.</p></div></div>
 <div><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 36V10q0-2 2-2h30q2 0 2 2v26M3 36h42l-4 5H7zM14 16h20m-20 6h13m-13 6h8"/></svg><div><h3>Entre deux visios</h3><p>J’avance de mon côté sur ton site, tes contenus et tes campagnes.</p></div></div>
 <div><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5a18 18 0 1 1-9 34L5 43l3-12A18 18 0 0 1 24 5Z"/><path d="M15 23h.6m8 0h.6m8 0h.6" strokeWidth="4"/></svg><div><h3>Sur WhatsApp</h3><p>Je te réponds sous 24 à 48 h, du lundi au jeudi.</p></div></div>
 </div>
</section>
<section className="width histoires space" id="histoires">
 <div className="coul"><h2>Je t’emmène dans les coulisses <em>de quatre binômes.</em></h2></div>
<div className="vitrines">
<article className="vitrine" id="tanakim">
 <a className="vue" href="https://tanakim.fr/" aria-label="Voir le site · Tana Kim" target="_blank" rel="noopener"><div className="fenetre"><div className="barre"><span aria-hidden="true">•••</span>Tana Kim · Accueil</div><img src="/da-2026/ensemble/Tana.jpg" alt="Accueil de Tana Kim" loading="lazy" /></div></a>
 <div className="legende"><small>Nathalie · Art et mode</small><h3>Une œuvre qu’on porte <em>avant de l’accrocher.</em></h3><p>Une toile devient une jupe et un sac, puis quatre tableaux. Avec Nathalie, j’ai construit la page d’accueil autour de cette transformation. On découvre chaque étape en images, du chevalet à la pièce portée.</p><a className="textlink" target="_blank" rel="noopener" href="https://tanakim.fr/">Voir le site de Tana Kim ↗</a></div></article>
<article className="vitrine" id="lumilace">
 <a className="vue" href="https://claude.ai/artifact/4uzy1PhkcZmM6oupXR8gh1" aria-label="Voir les six maquettes · Lumilace" target="_blank" rel="noopener"><div className="fenetre"><div className="barre"><span aria-hidden="true">•••</span>Lumilace · Maquette</div><img src="/da-2026/ensemble/Lumilace.jpg" alt="Accueil de Lumilace" loading="lazy" /></div></a>
 <div className="legende"><small>Matthieu · Création de luminaires</small><h3>Et si on <em>allumait la lampe ?</em></h3><p>Pour choisir un luminaire, j’ai envie de voir la lumière qu’il fera chez moi. J’ai imaginé six pages pour Matthieu. Dès qu’on arrive sur l’accueil, la lampe s’allume et ses ombres se dessinent sur le mur.</p><a className="textlink" target="_blank" rel="noopener" href="https://claude.ai/artifact/4uzy1PhkcZmM6oupXR8gh1">Voir les six maquettes de Lumilace ↗</a></div></article>
<article className="vitrine" id="margot">
 <a className="vue" href="https://gotrashy.fr/" aria-label="Voir le site · Gotrashy" target="_blank" rel="noopener"><div className="fenetre"><div className="barre"><span aria-hidden="true">•••</span>Gotrashy · Accueil</div><div className="cadre"><iframe src="/da-2026/ensemble/gotrashy.html" sandbox="" loading="lazy" tabIndex={-1} aria-hidden="true" title="Maquette du site de Gotrashy"></iframe></div></div></a>
 <div className="legende"><small>Margot · Direction artistique</small><h3>Son site est devenu <em>son portfolio.</em></h3><p>J’ai refait son site WordPress, des textes à l’intégration. Les artistes y découvrent ses collages et ses photos argentiques. Quand Margot contacte un groupe, elle peut lui montrer une pochette proche de son univers.</p><a className="textlink" target="_blank" rel="noopener" href="https://gotrashy.fr/">Voir le site de Gotrashy ↗</a></div></article>
<article className="vitrine" id="nora">
 <a className="vue" href="https://omflowher.com/" aria-label="Voir le site de Nora · OmFlowHer" target="_blank" rel="noopener"><div className="fenetre"><div className="barre"><span aria-hidden="true">•••</span>OmFlowHer · Accueil</div><img src="/da-2026/ensemble/OmFlowHer.jpg" width="1567" height="780" alt="Page d’accueil du site de Nora Raya" loading="lazy" /></div></a>
 <div className="legende"><small>Nora Raya · OmFlowHer</small><h3>Trois publics, <em>un seul site.</em></h3><p>Nora accompagne des femmes en transition, des entrepreneur·es et des équipes. J’ai créé son site de A à Z. Dès l’accueil, chacun·e peut choisir son chemin. Et pour faire connaissance avant de prendre rendez-vous, on peut s’inscrire à ses lettres.</p><a className="textlink" target="_blank" rel="noopener" href="https://omflowher.com/">Voir le site de Nora ↗</a></div></article></div></section>
<section className="width space budget" id="budget">
<div className="en-tete"><h2>Tu délègues tout <em>ou on le fait ensemble ?</em></h2><p>Avec moi, tu paies une seule mensualité de <strong><span>450</span> € TTC</strong>, même quand on avance sur plusieurs sujets le même mois.</p></div>
<div className="table-wrap">
<table className="tableprix"><thead>
<tr><th scope="col">Sur six mois</th><th scope="col">Tu délègues tout<small>Exemple de budget en agence</small></th><th scope="col">On le fait ensemble<small>Une seule mensualité pour le tout</small></th></tr></thead>
<tbody>
<tr><th scope="row">Identité visuelle</th><td>2 500 € HT</td><td><span>450</span> € <small>TTC / mois</small></td></tr>
<tr><th scope="row">Réseaux sociaux<small>Agence · 900 € × 6 mois</small></th><td>5 400 € HT</td><td><span>450</span> € <small>TTC / mois</small></td></tr>
<tr><th scope="row">Création de site internet</th><td>5 000 € HT</td><td><span>450</span> € <small>TTC / mois</small></td></tr>
<tr><th scope="row">Emailing et automatisations</th><td>1 500 € HT</td><td><span>450</span> € <small>TTC / mois</small></td></tr>
<tr><th scope="row">Relations presse<small>Agence · 1 mois</small></th><td>1 500 € HT</td><td><span>450</span> € <small>TTC / mois</small></td></tr></tbody>
<tfoot>
<tr><th scope="row">Total sur 6 mois</th><td>15 900 € HT<small>Budget simulé</small></td><td><span>2 250</span> € HT<small>Soit <span>2 700</span> € TTC</small></td></tr></tfoot></table></div>
<div className="hypotheses"><p>Ta stratégie de vente et ta prospection sont aussi comprises dans les <span>450</span> € TTC par mois. On choisit ensemble ce qu’on crée, ce que je prends en charge et ce que tu fais de ton côté. Selon les sujets, je m’en occupe, on le fait à deux en visio, ou tu prends la suite avec ce que j’ai préparé.</p>
<details><summary>D’où viennent les montants ?</summary><div>Les cinq tarifs d’agence sont des exemples de prestations achetées séparément. En binôme, tu participes à la réalisation. Le nombre de pages, de visuels et de contenus dépend de ton projet. Chaque agence fixe son devis selon la mission. Tu peux consulter les fourchettes de La Fabrique du Net pour <a href="https://www.lafabriquedunet.fr/agences/pages/agences-community-management/tarifs" target="_blank" rel="noopener">les réseaux sociaux</a>, <a href="https://www.lafabriquedunet.fr/agences/pages/agences-site-internet/tarifs" target="_blank" rel="noopener">un site</a> et <a href="https://www.lafabriquedunet.fr/agences/pages/agences-relations-presse/tarifs" target="_blank" rel="noopener">les relations presse</a>.</div></details></div>
<div id="rdv" className="prix"><div><h3><span>450</span> € TTC <em>par mois</em></h3>
<p>Soit <span>375</span> € HT par mois pendant six mois. Le tarif inclut mon travail entre les séances, nos six visios, le suivi WhatsApp et L’Assistant Com’ Premium.</p>
<p>De ton côté, prévois trois à quatre heures par semaine.</p>
</div><div className="book"><a className="action" href={CALENDLY_BINOME_URL} target="_blank" rel="noopener">Réserver un appel découverte</a><small>30 minutes, gratuites et sans engagement.</small><a className="textlink" href="#arret">Voir les conditions de pause et d’arrêt</a></div></div></section><section className="width author space" id="laetitia">
 <div className="bio">
 <h2>Ta binôme de com’,<br />c’est <em>moi</em>.</h2>
 <p>Je m’appelle Laetitia Mattioli et j’ai fondé Nowadays. Quand on raccroche, je garde ta page de vente ouverte. Je reprends tes mots, je retravaille l’accroche et je mets le tout en page.</p>
 <div className="reperes" aria-label="Quelques repères">
  <div><strong>Plus de 10 ans</strong><span>dans la communication</span></div>
  <div><strong>Plus de 150</strong><span>projets accompagnés</span></div>
 </div>
 <a href="/a-propos" className="textlink">En savoir plus sur mon parcours</a>
 </div>
 <img src="/da-2026/ensemble/photo23.webp" width="1260" height="1889" loading="lazy" alt="Laetitia Mattioli, accoudée à une chaise près des fleurs" />
</section>
<section className="width intention start">
 <h2>Pourquoi j’ai créé<br /> <em>cet accompagnement</em></h2>
 <div className="copy"><p>Quand on t’a appris que parler de soi, c’était prétentieux, et que vendre, c’était manipuler, forcément, ça complique un peu les choses le jour où il faut annoncer le prix de ton travail.</p>
 <p>Ce que j’ai envie de changer, c’est ça. Qu’on puisse parler de ce qu’on fait, en vivre et se sentir bien avec la façon dont on le vend.</p>
 <p className="line">Quand on peut vivre de son métier, on a aussi un peu plus de liberté pour choisir avec qui on travaille, comment, et à quelles conditions.</p></div>
</section>
<section className="pellicule" id="projets" aria-label="Projets accompagnés">
<h2>Les projets <em>accompagnés.</em></h2>
<div className="ruban" role="group" aria-label="Parcourir les photos des projets">
<button className="tirage" data-nom="Tana Kim" data-metier="Art et mode" aria-label="Tana Kim" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/tk3.jpg" /><span>Tana Kim</span></button><span hidden><a href="#tanakim">Découvrir le projet</a></span>
<button className="tirage" data-nom="Lumilace" data-metier="Création de luminaires" aria-label="Lumilace" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/lu6524.jpg" /><span>Lumilace</span></button><span hidden><a href="#lumilace">Découvrir le projet</a></span>
<button className="tirage" data-nom="Gotrashy" data-metier="Direction artistique" aria-label="Gotrashy" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/merle2.webp" /><span>Gotrashy</span></button><span hidden><a href="#margot">Découvrir le projet</a></span>
<button className="tirage" data-nom="OmFlowHer" data-metier="Nora Raya · Médiatrice des passages" aria-label="OmFlowHer" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/nora.jpg" /><span>OmFlowHer</span></button><span hidden><a href="#nora">Découvrir le projet</a></span>
<button className="tirage" data-nom="Napperon" data-metier="Lingerie upcyclée" aria-label="Napperon" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/znap.jpeg" /><span>Napperon</span></button><span hidden><p>On a posé les fondations de sa marque, de son positionnement à sa stratégie de communication.</p></span>
<button className="tirage" data-nom="Boom Boom Dance" data-metier="Danse avec bébé, en post-partum" aria-label="Boom Boom Dance" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/zdance.jpeg" /><span>Boom Boom Dance</span></button><span hidden><p>On a structuré sa communication, de ce qu’elle raconte aux contenus qu’elle publie.</p></span>
<button className="tirage" data-nom="Sophie Brillouet" data-metier="Sculpture de coquillages" aria-label="Sophie Brillouet" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/zsophie.jpeg" /><span>Sophie Brillouet</span></button><span hidden><p>On a travaillé sur la façon de faire connaître son univers sans le trahir.</p></span>
<button className="tirage" data-nom="Mazeh Paris" data-metier="Upcycling textile" aria-label="Mazeh Paris" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/zmazeh.jpeg" /><span>Mazeh Paris</span></button><span hidden></span>
<button className="tirage" data-nom="Atelier Tiket" data-metier="Mode durable" aria-label="Atelier Tiket" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/ztiket.jpeg" /><span>Atelier Tiket</span></button><span hidden></span>
<button className="tirage" data-nom="Hopla Studio" data-metier="Design culinaire" aria-label="Hopla Studio" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/zhopla.jpeg" /><span>Hopla Studio</span></button><span hidden></span>
<button className="tirage" data-nom="La Slow Fashionitude" data-metier="Plateforme de mode responsable" aria-label="La Slow Fashionitude" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/slow-fashionitude.jpg" /><span>La Slow Fashionitude</span></button><span hidden></span>
<button className="tirage" data-nom="Inti Personal Shopper" data-metier="Conseil en style" aria-label="Inti Personal Shopper" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/inti-personal-shopper.jpeg" /><span>Inti Personal Shopper</span></button><span hidden></span>
<button className="tirage" data-nom="L’école des femmes de Massoba" data-metier="Accompagnement sur mesure" aria-label="L’école des femmes de Massoba" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/ecole-massoba.jpeg" /><span>L’école des femmes de Massoba</span></button><span hidden></span>
<button className="tirage" data-nom="Yza Handmade" data-metier="Vestiaire marocain" aria-label="Yza Handmade" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/zyza.jpeg" /><span>Yza Handmade</span></button><span hidden></span>
<button className="tirage" data-nom="Comme un ruban d’étoile" data-metier="Bijoux en fil d’argent" aria-label="Comme un ruban d’étoile" type="button"><img draggable="false" alt="" loading="lazy" src="/da-2026/ensemble/zetoile.jpeg" /><span>Comme un ruban d’étoile</span></button><span hidden></span></div><div className="boutons"><button type="button" aria-label="Projet précédent">←</button><div aria-live="polite"><h3></h3><p></p><div className="suite"></div></div><button type="button" aria-label="Projet suivant">→</button></div>
<button className="tous" type="button" aria-expanded="false">Voir les 15 projets</button></section>
<figure className="ink avis"><div className="width"><blockquote>« travail <em>exceptionnel</em><br /> et <em>sous-coté</em> »</blockquote><figcaption>Extrait du témoignage de Laurine, formatrice, après six mois en binôme</figcaption></div></figure><section className="width questions start space"><h2>Tu as des <em>questions ?</em></h2><div className="answers">
<details><summary>Concrètement, comment ça se passe quand je m’inscris ?</summary><div>On commence par un appel découverte de 30 minutes. On parle de tes offres, de tes ventes et de ce que tu veux changer. Je te propose une première répartition du travail. Si on décide d’avancer ensemble, on fixe le calendrier de nos six séances à l’atelier de lancement.</div></details>
<details><summary>Qu’est-ce que tu fais quand on n’est pas en visio ?</summary><div>Je travaille directement sur ton site, tes contenus, tes emails et tes prises de contact. Tu me donnes tes exemples, tes photos et les questions qu’on te pose. Tu gardes la main sur ce qui part en ton nom. <a href="#dossiers">Voir les réalisations</a>.</div></details>
<details><summary>Est-ce qu’on refait tout mon site et mon identité visuelle ?</summary><div>Oui, si tu en as besoin. Je peux créer ton identité visuelle et ton site, ou reprendre ce qui existe déjà. On choisit ensemble les pages utiles, dix au maximum, avec deux séries de retours. Leur nombre est écrit dans ta proposition avant de commencer. Un logo sur mesure, le montage vidéo et les achats publicitaires ne sont pas inclus d’office.</div></details>
<details><summary>Pourquoi le paiement est-il étalé sur six mois ?</summary><div>Pour te permettre de répartir le coût de l’accompagnement, même quand les séances sont plus rapprochées au début. Le tarif couvre aussi le temps que je consacre à ton projet entre nos rendez-vous.</div></details>
<details id="arret"><summary>Je peux arrêter quand je veux ?</summary><div>Oui. L’accompagnement est pensé sur six mois parce que c’est le temps qu’il faut pour que ta com’ tourne vraiment, mais tu n’es enfermé·e nulle part : tu me préviens par écrit et on arrête les mensualités suivantes. Le mois commencé reste dû, forcément. Seule nuance : une fois que je t’ai remis ta stratégie (les documents prévus dans ta proposition), l’accompagnement compte au minimum trois mensualités en tout, parce que le plus gros du travail est déjà fait. Tu peux aussi faire une pause, jusqu’à deux mois en tout. Le détail est dans mes <a href="/cgv">conditions générales de vente</a>. Et si ta situation change en cours de route, dis-le-moi tôt : on trouvera une solution ensemble.</div></details>
<details><summary>Comment on sait si ma communication fonctionne ?</summary><div>On choisit les chiffres qui comptent pour toi. Par exemple, les demandes reçues, les devis envoyés et les ventes réalisées. On fait le point chaque mois. Si les visites augmentent et que personne ne te contacte, on regarde ensemble ce qui coince sur la page, dans l’offre ou au moment de réserver.</div></details>
<details><summary>Et si ça ne marche pas pour moi ?</summary><div>Tu as peut-être déjà payé une formation que tu n’as jamais finie. Je ne vais pas te promettre des résultats : personne ne peut le faire honnêtement. Ce que je peux te promettre, c’est ce que je livre, et quand je le livre. Et on commence par 30 minutes gratuites où je te dis franchement si je peux t’aider.</div></details>
<details><summary>J’ai déjà suivi des formations en com’ et ça n’a rien donné. En quoi c’est différent ?</summary><div>En visio, on ouvre tes outils. Si on travaille sur ta page de vente, on repart du texte que j’ai préparé, on le corrige à deux et on le met en ligne. Tu vois comment je fais et tu peux reprendre la main.</div></details>
<details><summary>Et si je préfère que quelqu’un fasse tout à ma place ?</summary><div>Dans ce cas, tu peux me confier une mission avec Ton Agency de Com’. Le budget démarre à 3 500 € HT (4 200 € TTC) pour l’ensemble de la mission, avec un paiement échelonnable. On regarde ensemble ce que tu as envie de me confier et ce que tu veux garder en main. <a href="/cooperative-asso">Découvrir l’offre Déléguer</a></div></details>
<details><summary>À qui s’adresse cet accompagnement, exactement ?</summary><div>Tu accompagnes, tu formes, tu crées ou tu diriges un studio. Tu as déjà une clientèle et tu veux développer une partie précise de ton activité. On peut travailler ensemble si tu as envie de rester impliqué·e dans ta communication et de savoir la faire évoluer ensuite.</div></details>
<details><summary>Combien de temps ça me prend chaque semaine ?</summary><div>Une demi-journée par semaine, 3 à 4 heures en dehors de nos rendez-vous, un peu plus les premiers mois. C’est voulu : à la fin, tu sais faire seul·e. Ce que chacun·e porte, on le décide ensemble au démarrage.</div></details>
<details><summary>Dois-je avoir déjà un plan de communication avant de démarrer ?</summary><div>Non. Tu peux venir avec un site qui date, des mails déjà écrits ou quelques idées sur un carnet. On trie ce qui mérite d’être gardé et je construis ton plan à partir de là.</div></details>
<details><summary>Ce qu’on crée, ça reste à moi ?</summary><div>Oui, tout : tes modèles, ton plan, tes textes, tes maquettes. Et tu gardes ton accès à L’Assistant Com’, mon outil d’aide à la création de contenus, tant que tu gardes ton compte.</div></details></div></section>
<section className="final"><div className="width"><h2>On s’y met <em>à deux ?</em></h2>
<p>Ton site, ta newsletter, ta prospection… Qu’est-ce que tu repousses depuis des mois ? En 30 minutes, on choisit par quoi commencer et je te dis ce que je peux prendre en charge.</p>
<div className="book"><a className="action" href={CALENDLY_BINOME_URL} target="_blank" rel="noopener">Je réserve mes 30 minutes</a><small>Appel gratuit et sans engagement.</small></div></div></section>

<dialog id="album" aria-labelledby="titre-album">
 <div className="visionneuse">
  <div className="titre-vue"><strong id="titre-album"></strong><button type="button" aria-label="Fermer" autoFocus>×</button></div>
  <img alt="" />
  <div className="tourner"><button type="button" aria-label="Page précédente">←</button><output aria-live="polite"></output><button type="button" aria-label="Page suivante">→</button></div>
 </div>
</dialog>
 </div></Da26Layout>;
}
