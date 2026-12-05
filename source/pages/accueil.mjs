/* Accueil d'OCEAN 7 : affiche de plage, puis le moment « Appuyez sur 7 » (coupe de la résidence et boutons d'étage). */
import { html, brut } from '../../outils/gabarit.mjs';
import { coupeResidence } from '../gabarits/dessins.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-tentes-1280.webp' };

const vague = (classe = '') => brut(`<svg class="vague-bord ${classe}" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 60 V30 C 120 6 240 6 360 30 S 600 54 720 30 S 960 6 1080 30 S 1320 54 1440 30 V60 Z"/></svg>`);

export default (c) => {
  const d = c.donnees.ocean7;
  const fiche = c.donnees.images.images || c.donnees.images;
  const alt = (n) => (fiche[n] && fiche[n].alt) || '';
  const avis = d.avis.filter((a) => a.note === '10/10' || a.note === '5/5').slice(0, 6);
  const max = Math.max(...d.saisons.map((s) => s.trois));
  return html`
<section class="ouverture-accueil ecran" id="debut">
  <div class="oa-texte">
    <p class="surtitre oa-surtitre">${c.t('accueil.ouverture.surtitre')}</p>
    <h1 class="oa-titre"><span class="oa-ligne"><span>${c.t('accueil.ouverture.titre1')}</span></span><span class="oa-ligne"><span>${c.t('accueil.ouverture.titre2')}</span></span><span class="oa-ligne oa-ligne--jaune"><span>${c.t('accueil.ouverture.titre3')}</span></span></h1>
  </div>
  <div class="oa-cote">
    <p class="oa-intro">${c.t('accueil.ouverture.texte')}</p>
    <p class="oa-actions">
      ${c.lien('reserver', { ancre: 'demande', classe: 'bouton', texte: c.t('accueil.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="lien-fleche" href="#residence" data-sans-transition>${c.t('accueil.ouverture.moment')}</a>
    </p>
    <p class="oa-info" data-info-cle>${c.t('accueil.ouverture.info')}</p>
  </div>
  <div class="oa-bande" data-iris-centre data-effet="vagues-ouverture">
    ${c.media({ nom: 'ouverture-tentes', alt: c.s('accueil.ouverture.alt'), cadrage: '50% 60%', cadrageMobile: '50% 60%', priorite: true, classe: 'oa-media', sizes: '100vw' })}
    <svg class="oa-vagues" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-audit-ignorer><path class="oa-vague oa-vague--1" d="M0 120 V48 C 120 18 240 18 360 48 S 600 78 720 48 S 960 18 1080 48 S 1320 78 1440 48 S 1680 18 1800 48 S 2040 78 2160 48 V120 Z"/><path class="oa-vague oa-vague--2" d="M0 120 V70 C 120 44 240 44 360 70 S 600 96 720 70 S 960 44 1080 70 S 1320 96 1440 70 S 1680 44 1800 70 S 2040 96 2160 70 V120 Z"/></svg>
  </div>
</section>

<section class="reperes fond-bleu" id="reperes" aria-labelledby="reperes-titre">
  <h2 class="visuellement-cache" id="reperes-titre">${c.t('accueil.reperes.titre')}</h2>
  <ul class="reperes-liste conteneur" data-anime="cascade">
    <li><strong class="repere-chiffre"><span data-compteur="27">27</span> m²</strong><span>${c.t('accueil.reperes.surface')}</span></li>
    <li><strong class="repere-chiffre repere-etage" data-effet="afficheur-etage"><span class="afficheur-num">7</span><span class="exposant">e</span></strong><span>${c.t('accueil.reperes.etage')}</span></li>
    <li><strong class="repere-chiffre">3</strong><span>${c.t('accueil.reperes.personnes')}</span></li>
    <li><strong class="repere-chiffre repere-heure">15 h</strong><span>${c.t('accueil.reperes.horaires')}</span></li>
  </ul>
</section>

<section class="moment fond-bleu" id="residence" data-moment data-entete-cache aria-labelledby="moment-titre">
  <div class="moment-tete">
    <p class="surtitre">${c.t('accueil.moment.surtitre')}</p>
    <h2 id="moment-titre" class="moment-titre">${c.t('accueil.moment.titre')}</h2>
    <p class="moment-texte masque-ecran-bas">${c.t('accueil.moment.texte')}</p>
  </div>
  <div class="moment-dessin" data-effet="coupe-ascenseur">${coupeResidence(c.s('accueil.moment.plan'))}</div>
  <div class="asc">
    <div class="asc-afficheur" aria-hidden="true"><span class="asc-fleche" data-asc-fleche></span><span class="asc-chiffre" data-asc-chiffre>7</span></div>
    <div class="asc-boutons" role="group" aria-label="${c.s('accueil.moment.groupe')}">
      ${d.niveaux.map((n, i) => html`<button type="button" class="asc-bouton" data-niveau="${n.id}" data-etage="${n.niveau}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-controls="niveau-${n.id}"><span class="asc-touche" aria-hidden="true">${n.bouton}</span><span class="asc-nom">${n.nom}</span></button>`)}
    </div>
  </div>
  <div class="niveaux" aria-live="polite">
    ${d.niveaux.map((n, i) => html`<article class="niveau-carte${i === 0 ? ' est-active' : ''}" id="niveau-${n.id}" data-carte="${n.id}">
      ${c.media({ nom: n.image, alt: n.alt, classe: 'niveau-media', sizes: '(max-width: 760px) 30vw, 28vw' })}
      <div class="niveau-texte">
        <p class="niveau-surtitre">${n.surtitre}</p>
        <h3 class="niveau-titre">${n.titre}</h3>
        <ul class="niveau-faits">${n.faits.map((f, k) => html`<li${k > 1 ? brut(' class="masque-ecran-bas"') : ''}>${f}</li>`)}</ul>
        ${c.lien(n.lien, { ancre: n.ancre || '', classe: 'lien-fleche', texte: n.lienTexte })}
      </div>
    </article>`)}
  </div>
</section>

<section class="studio conteneur" id="studio" aria-labelledby="studio-titre">
  ${c.media({ nom: 'studio-salon', alt: alt('studio-salon'), classe: 'studio-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="parallaxe"' })}
  <div class="studio-texte">
    <p class="surtitre" data-anime>${c.t('accueil.studio.surtitre')}</p>
    <h2 id="studio-titre" data-anime="lignes">${c.t('accueil.studio.titre')}</h2>
    <p data-anime>${c.t('accueil.studio.texte')}</p>
    <p class="liste-titre">${c.t('accueil.studio.liste')}</p>
    <ul class="coches" data-effet="liste-cochee">
      ${['coche1', 'coche2', 'coche3', 'coche4', 'coche5'].map((k) => html`<li><svg class="coche" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12.5 L10 18 L20 6"/></svg>${c.t(`accueil.studio.${k}`)}</li>`)}
    </ul>
    <div class="studio-vignettes" data-anime="cascade">
      ${['studio-lit', 'studio-cuisine', 'studio-bain'].map((n) => c.media({ nom: n, alt: alt(n), classe: 'vignette', sizes: '(max-width: 760px) 30vw, 14vw' }))}
    </div>
    ${c.lien('appartement', { classe: 'bouton bouton--contour', texte: c.t('accueil.studio.lien') })}
  </div>
</section>

<section class="vue" id="vue" aria-labelledby="vue-titre">
  <div class="vue-grille conteneur">
    ${c.media({ nom: 'terrasse', alt: c.s('accueil.vue.alt'), classe: 'vue-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-anime="rideau"' })}
    <div class="vue-texte">
      <p class="surtitre" data-anime>${c.t('accueil.vue.surtitre')}</p>
      <h2 id="vue-titre" data-anime="lignes">${c.t('accueil.vue.titre')}</h2>
      <p data-anime>${c.t('accueil.vue.texte')}</p>
      <div class="arc" data-effet="soleil-levant">
        <svg class="arc-dessin" viewBox="0 0 400 210" aria-hidden="true" focusable="false"><path class="arc-trait" d="M20 200 A180 180 0 0 1 380 200"/><path class="arc-sol" d="M0 200 H400"/><path class="arc-rhune" d="M250 200 L292 160 L306 168 L330 140 L380 200 Z"/><g class="arc-toits"><rect x="40" y="176" width="26" height="24"/><rect x="70" y="168" width="22" height="32"/><rect x="96" y="182" width="30" height="18"/></g><circle class="arc-soleil" cx="20" cy="200" r="14"/></svg>
        <p class="arc-legende"><span>${c.t('accueil.vue.gauche')}</span><span>180°</span><span>${c.t('accueil.vue.droite')}</span></p>
      </div>
    </div>
  </div>
</section>

<section class="tarifs fond-sable" id="tarifs" aria-labelledby="tarifs-titre">
  <div class="tarifs-grille conteneur">
    <div class="tarifs-texte">
      <p class="surtitre" data-anime>${c.t('accueil.tarifs.surtitre')}</p>
      <h2 id="tarifs-titre" data-anime="lignes">${c.t('accueil.tarifs.titre')}</h2>
      <p data-anime>${c.t('accueil.tarifs.texte')}</p>
      <p data-anime>${c.lien('reserver', { ancre: 'demande', classe: 'bouton', texte: c.t('accueil.tarifs.action') })}</p>
    </div>
    <p class="tentes-legende">${c.t('accueil.tarifs.deux')}</p>
    <div class="tentes" data-effet="tentes-tarifs" data-visuel>
      ${d.saisons.map((s, i) => html`<div class="tente-col" style="--h:${Math.round((s.deux / max) * 100)};--i:${i}">
        <p class="tente-prix" data-prix><strong>${`${s.deux} €`}</strong><span>${`${s.trois} € ${c.s('accueil.tarifs.trois')}`}</span></p>
        <div class="tente-barre" aria-hidden="true"></div>
        <p class="tente-nom">${s.nom}</p>
      </div>`)}
    </div>
    <p class="tarifs-note">${c.t('accueil.tarifs.note')}</p>
  </div>
</section>

<section class="avis-accueil conteneur" id="avis" aria-labelledby="avis-titre">
  <div class="avis-tete">
    <p class="surtitre" data-anime>${c.t('accueil.avis.surtitre')}</p>
    <h2 id="avis-titre" data-anime="lignes">${c.t('accueil.avis.titre')}</h2>
    <p data-anime>${c.t('accueil.avis.texte')}</p>
    ${c.lien('hotes-avis', { ancre: 'avis', classe: 'lien-fleche', texte: c.t('accueil.avis.lien') })}
  </div>
  <ul class="avis-cartes" data-effet="tampons-notes">
    ${avis.map((a, i) => html`<li class="avis-carte" style="--i:${i}">
      <p class="avis-note"><span class="tampon">${a.note}</span></p>
      <p class="avis-resume"><span class="visuellement-cache">${c.t('accueil.avis.resume')} </span>${a.resume}</p>
      <p class="avis-auteur"><strong>${a.nom}</strong> · ${a.pays ? html`${a.pays} · ` : ''}${a.plateforme}, ${a.date}</p>
    </li>`)}
  </ul>
</section>

<section class="apied fond-bleu" id="a-pied" aria-labelledby="apied-titre">
  <div class="apied-grille conteneur">
    <div class="apied-texte">
      <p class="surtitre" data-anime>${c.t('accueil.apied.surtitre')}</p>
      <h2 id="apied-titre" data-anime="lignes">${c.t('accueil.apied.titre')}</h2>
      <p data-anime>${c.t('accueil.apied.texte')}</p>
      ${c.media({ nom: 'phare-rocher', alt: c.s('accueil.apied.alt'), classe: 'apied-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="zoom"' })}
      ${c.lien('biarritz-acces', { classe: 'bouton bouton--clair', texte: c.t('accueil.apied.lien') })}
    </div>
    <ol class="distances" data-effet="barres-apied">
      ${d.apied.map((p) => html`<li style="--d:${Math.max(2, Math.round((p.m / 1500) * 100))}"><span class="distance-lieu">${p.lieu}</span><span class="distance-barre" aria-hidden="true"></span><span class="distance-m">${p.texte}</span></li>`)}
    </ol>
  </div>
</section>

<section class="hotes-accueil conteneur" id="hotes" aria-labelledby="hotes-titre">
  ${c.media({ nom: 'hotes', alt: c.s('accueil.hotes.alt'), classe: 'hotes-media', sizes: '(max-width: 760px) 90vw, 480px', attrs: 'data-anime="rideau"' })}
  <div class="hotes-texte">
    <p class="surtitre" data-anime>${c.t('accueil.hotes.surtitre')}</p>
    <h2 id="hotes-titre" data-anime="lignes">${c.t('accueil.hotes.titre')}</h2>
    <p class="bienvenue" data-effet="bienvenue-langues" aria-hidden="true">${d.bienvenue.map((b) => html`<span class="bienvenue-mot" lang="${b.lang}">${b.mot}</span>`)}</p>
    <p data-anime>${c.t('accueil.hotes.texte')}</p>
    <p data-anime>${c.t('accueil.hotes.langues')}</p>
    ${c.lien('hotes-avis', { classe: 'lien-fleche', texte: c.t('accueil.hotes.lien') })}
  </div>
</section>

<section class="fin-accueil fond-bleu" id="fin" aria-labelledby="fin-titre">
  ${vague('fin-vague')}
  <div class="fin-grille conteneur">
    <div class="fin-texte">
      <p class="surtitre" data-anime>${c.t('accueil.fin.surtitre')}</p>
      <h2 id="fin-titre" class="fin-titre" data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
      <p data-anime>${c.t('accueil.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('reserver', { ancre: 'demande', classe: 'bouton', texte: c.t('accueil.fin.action') })}
        <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}">${c.t('accueil.fin.appeler')}</a>
      </p>
    </div>
    <div class="serrure" data-effet="code-serrure" data-visuel role="img" aria-label="${c.s('accueil.fin.clavier')}">
      <div class="serrure-ecran" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="serrure-touches" aria-hidden="true">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''].map((t) => html`<span class="${t === '7' ? 'touche touche--7' : t ? 'touche' : 'touche touche--vide'}">${t}</span>`)}</div>
    </div>
  </div>
</section>
`;
};
