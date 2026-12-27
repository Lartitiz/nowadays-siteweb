// Interactions locales au montage de la route. Le contenu reste lisible sans JS.
export function activerEnsemble(root) {
 const controle=new AbortController(), observateurs=[];
 let frame=0;
 const ecouter=(cible,nom,fn,opts={})=>cible.addEventListener(nom,fn,{...opts,signal:controle.signal});
function revealTerms(){
 if(location.hash!=='#arret')return;
 const conditions=root.querySelector('#arret');
 conditions.open=true;
 conditions.querySelector('summary').focus({preventScroll:true});
 conditions.scrollIntoView({block:'start'});
}
ecouter(window,'hashchange',revealTerms);
ecouter(root.querySelector('a[href="#arret"]'),'click',()=>{root.querySelector('#arret').open=true});
revealTerms();

const dossier=root.querySelector('#dossiers'), scene=dossier.querySelector('.folio');
const liens=[...dossier.querySelectorAll('nav a')],fiches=liens.map(a=>root.querySelector(a.hash));
const commandes=dossier.querySelector('.pages'),[avant,apres]=commandes.querySelectorAll('button');
let fixe=false,actif=-1,pas=0;
function montrer(n){
 if(n===actif)return;
 actif=n;
 fiches.forEach((f,i)=>{
   f.classList.toggle('choisie',n===i);
   f.inert=fixe && n!==i;
   if(n===i)liens[i].setAttribute('aria-current','location');
   else liens[i].removeAttribute('aria-current');
 });
 commandes.querySelector('output').textContent=(n+1)+' / '+fiches.length;
 avant.disabled=n===0;apres.disabled=n===fiches.length-1;
}
function suivre(){
 const y=dossier.getBoundingClientRect().top;
 let n=0;
 if(fixe)n=Math.min(fiches.length-1,Math.max(0,Math.round(-y/pas)));
 else fiches.forEach((f,i)=>{if(f.getBoundingClientRect().top<innerHeight*.45)n=i});
 montrer(n);
}
function aller(n){
 if(n<0||n>=fiches.length)return;
 if(fixe)window.scrollBy({top:dossier.getBoundingClientRect().top+n*pas,behavior:'instant'});
 else fiches[n].scrollIntoView({block:'start'});
 montrer(n);
}
const cible=()=>liens.findIndex(l=>l.hash===location.hash);
function regler(){
 actif=-1;
 dossier.classList.add('fixe');commandes.hidden=false;
 const hauteur=scene.clientHeight;
 pas=Math.round(hauteur*.66);
 fixe=hauteur>0 && scene.scrollHeight<=hauteur+2 && scene.querySelector('.pile').offsetHeight<=hauteur*.99 && scene.querySelector('.index').offsetHeight<=hauteur*.99 && scene.getBoundingClientRect().width>290;
 dossier.classList.toggle('fixe',fixe);
 dossier.style.height=fixe?(hauteur+pas*(fiches.length-1))+'px':'';
 commandes.hidden=!fixe;
 suivre();
}
liens.forEach((l,i)=>ecouter(l,'click',e=>{if(fixe&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();aller(i)}}));
avant.onclick=()=>aller(actif-1);apres.onclick=()=>aller(actif+1);
ecouter(dossier,'keydown',e=>{if(!fixe||!['ArrowRight','ArrowLeft'].includes(e.key))return;e.preventDefault();aller(actif+(e.key==='ArrowRight'?1:-1));liens[actif].focus({preventScroll:true})});
let attente=false;
ecouter(window,'scroll',()=>{if(!attente){attente=true;frame=requestAnimationFrame(()=>{suivre();attente=false})}},{passive:true});
let w=innerWidth,h=innerHeight;
ecouter(window,'resize',()=>{if(w===innerWidth && Math.abs(h-innerHeight)<125 && w<860)return;w=innerWidth;h=innerHeight;regler()});
ecouter(window,'hashchange',()=>{if(cible()>=0)aller(cible())});
regler();
document.fonts.ready.then(()=>{if(controle.signal.aborted)return;regler();if(cible()>=0)aller(cible())});
ecouter(window,'load',()=>{if(cible()>=0)aller(cible())});
root.querySelectorAll('.cadre').forEach(el=>{
 const adapter=()=>el.querySelector('iframe').style.transform='scale('+(el.clientWidth/1380)+')';
 const obs=new ResizeObserver(adapter);obs.observe(el);observateurs.push(obs);adapter();
});

const galerie=root.querySelector('.pellicule'),ruban=galerie.querySelector('.ruban'),photos=[...ruban.querySelectorAll('button')];
const boutons=galerie.querySelector('.boutons'),tous=galerie.querySelector('.tous');
let place=0,grille=false,depart=null,deplace=false;
function placer(index){
 const nb=photos.length;
 place=(index+nb)%nb;
 const b=photos[place];
 photos.forEach((p,i)=>{
  let d=(i-place+nb)%nb;if(d>nb/2)d-=nb;
  let m=Math.min(Math.abs(d),4);
  p.hidden=!grille&&Math.abs(d)>4;p.tabIndex=grille||d===0?0:-1;
  p.setAttribute('aria-current',String(!grille&&d===0));
  p.style.setProperty('--shift',Math.sign(d)*[0,60,109,151,186][m]+'%');
  p.style.setProperty('--scale',[1,.86,.72,.59,.48][m]);
  p.style.zIndex=grille?'auto':8-m;
 });
 boutons.querySelector('h3').textContent=b.dataset.nom;
 boutons.querySelector('p').textContent=b.dataset.metier;
 boutons.querySelector('.suite').replaceChildren(...Array.from(b.nextElementSibling.childNodes, node=>node.cloneNode(true)));
}
function afficherGrille(val){
 grille=val;galerie.classList.toggle('grille',val);tous.setAttribute('aria-expanded',val);
 tous.textContent=val?'Revenir au carrousel':'Voir les '+photos.length+' projets';
 boutons.hidden=val;placer(place);
}
tous.onclick=()=>{afficherGrille(!grille);galerie.scrollIntoView({block:'start'})};
boutons.firstElementChild.onclick=()=>placer(place-1);boutons.lastElementChild.onclick=()=>placer(place+1);
photos.forEach((p,i)=>{p.onclick=e=>{
 if(deplace&&e.detail){deplace=false;return}
 if(grille){afficherGrille(false);galerie.scrollIntoView({block:'start'})}
 else if(i===place){const a=boutons.querySelector('a');if(a){a.click();return}}
 placer(i);p.focus({preventScroll:true});
}});
ruban.onkeydown=e=>{if(grille||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();placer(place+(e.key==='ArrowRight'?1:-1));photos[place].focus({preventScroll:true})};
// La capture se fait sur la photo touchée : sur le ruban, elle avalerait le clic.
ruban.onpointerdown=e=>{deplace=false;if(grille)return;depart=e.clientX;e.target.setPointerCapture(e.pointerId)};
ruban.onpointercancel=()=>depart=null;
ruban.onpointerup=e=>{if(depart===null)return;const d=e.clientX-depart;depart=null;if(Math.abs(d)>35){deplace=true;placer(place-Math.sign(d))}};
placer(0);

const album=root.querySelector('#album');
const planche=album.querySelector('img');
const [fermer,precedente,suivante]=album.querySelectorAll('button');
let pages=[],page=0;
function feuilleter(i){
 page=(i+pages.length)%pages.length;
 planche.alt=pages[page].alt;
 planche.src=pages[page].src;
 album.querySelector('output').textContent=(page+1)+' / '+pages.length;
}
root.querySelectorAll('.extraits').forEach(b=>b.onclick=()=>{
 pages=[...b.querySelectorAll('img')];
 album.querySelector('strong').textContent=b.dataset.titre;
 feuilleter(0);
 album.showModal();
});
fermer.onclick=()=>album.close();
album.onclick=e=>{if(e.target===album)album.close()};
precedente.onclick=()=>feuilleter(page-1);
suivante.onclick=()=>feuilleter(page+1);
album.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();
  feuilleter(page+(e.key==='ArrowRight'?1:-1));
 }
};
let origine=null;
planche.ontouchstart=e=>origine=e.touches.length===1?e.touches[0].clientX:null;
planche.ontouchend=e=>{
 if(origine===null)return;
 const distance=e.changedTouches[0].clientX-origine;
 if(Math.abs(distance)>45)feuilleter(page-Math.sign(distance));
 origine=null;
};

 return ()=>{
  controle.abort();
  cancelAnimationFrame(frame);
  observateurs.forEach(o=>o.disconnect());
  if(album.open)album.close();
 };
}
