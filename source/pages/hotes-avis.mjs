/* Hôtes & avis : ouverture par le chiffre (28 avis, en très grand) et la photo des hôtes en polaroïd ;
   qui sont-ils, les avis filtrables par plateforme, ce qui revient. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'hotes-avis', fichier: 'hotes-avis', imagePartage: 'hotes-600.webp' };

export default (c) => {
  const d = c.donnees.ocean7;
  const plateformes = [...new Set(d.avis.map((a) => a.plateforme))];
  return html`
<section class="po-chiffre ecran" id="debut">
  <div class="po-chiffre-texte">
    <p class="surtitre po-surtitre">${c.t('hotes.ouverture.surtitre')}</p>
    <h1 class="po-titre po-titre--chiffre"><span class="po-ligne"><span><span class="grand-chiffre" data-effet="compte-avis"><span class="grand-chiffre-n">${c.t('hotes.ouverture.nombre')}</span></span> ${c.t('hotes.ouverture.titre')}</span></span></h1>
    <p class="po-cote masque-ecran-bas">${c.t('hotes.ouverture.texte')}</p>
    <p class="po-bloc po-info" data-info-cle>${c.t('hotes.ouverture.info')}</p>
    <p class="po-bloc po-actions">
      <a class="bouton" href="#avis" data-action-principale data-sans-transition>${c.t('hotes.ouverture.action')}</a>
    </p>
  </div>
  <div class="polaroid" data-iris-centre>
    ${c.media({ nom: 'hotes', alt: c.s('hotes.ouverture.alt'), priorite: true, classe: 'polaroid-media', sizes: '(max-width: 760px) 80vw, 520px' })}
    <p class="polaroid-legende">${c.t('hotes.ouverture.legende')}</p>
  </div>
</section>

<section class="eux fond-bleu" id="hotes" aria-labelledby="eux-titre">
  <div class="conteneur eux-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('hotes.eux.surtitre')}</p>
      <h2 id="eux-titre" data-anime="lignes">${c.t('hotes.eux.titre')}</h2>
      <p data-anime>${c.t('hotes.eux.texte')}</p>
    </div>
    <div class="langues-bloc">
      <p class="langues-titre">${c.t('hotes.eux.langues')}</p>
      <ul class="langues" data-effet="langues-hotes">${d.bienvenue.map((b) => html`<li lang="${b.lang}">${b.mot}</li>`)}</ul>
    </div>
  </div>
</section>

<section class="avis-page conteneur" id="avis" aria-labelledby="avisp-titre">
  <div class="section-tete">
    <p class="surtitre" data-anime>${c.t('hotes.avis.surtitre')}</p>
    <h2 id="avisp-titre" data-anime="lignes">${c.t('hotes.avis.titre')}</h2>
    <p data-anime>${c.t('hotes.avis.texte')}</p>
  </div>
  <div class="filtres" role="group" aria-label="${c.s('hotes.avis.filtre')}" data-filtres>
    <button type="button" class="filtre" data-filtre="tous" aria-pressed="true">${c.t('hotes.avis.tous')}</button>
    ${plateformes.map((p) => html`<button type="button" class="filtre" data-filtre="${p}" aria-pressed="false">${p}</button>`)}
  </div>
  <ul class="avis-liste" data-avis-liste data-effet="tampons-notes">
    ${d.avis.map((a) => html`<li class="avis-carte" data-plateforme="${a.plateforme}">
      ${a.note ? html`<p class="avis-note"><span class="tampon">${a.note}</span></p>` : ''}
      <p class="avis-resume">${a.resume}</p>
      <p class="avis-auteur"><strong>${a.nom}</strong>${a.pays ? html` · ${a.pays}` : ''} · ${a.plateforme}, ${a.date}</p>
    </li>`)}
  </ul>
  <p class="avis-vide" data-avis-vide hidden>${c.t('hotes.avis.aucun')}</p>
</section>

<section class="themes fond-sable" id="themes" aria-labelledby="themes-titre">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('hotes.themes.surtitre')}</p>
    <h2 id="themes-titre" data-anime="lignes">${c.t('hotes.themes.titre')}</h2>
    <ul class="themes-mots" data-anime="cascade">${['t1', 't2', 't3', 't4'].map((k) => html`<li>${c.t(`hotes.themes.${k}`)}</li>`)}</ul>
    <p class="themes-note" data-anime>${c.t('hotes.themes.texte')}</p>
  </div>
</section>

<section class="bande-fin conteneur" id="fin" aria-labelledby="fin-titre">
  <div class="bande-fin-carte bande-fin-carte--contour">
    <div><h2 id="fin-titre" data-anime="lignes">${c.t('hotes.fin.titre')}</h2><p>${c.t('hotes.fin.texte')}</p></div>
    <p class="bande-fin-tels"><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a><a href="tel:${c.site.contact.telephone2Lien}">${c.site.contact.telephone2}</a></p>
    ${c.lien('reserver', { ancre: 'contact', classe: 'bouton', texte: c.t('hotes.fin.action') })}
  </div>
</section>
`;
};
