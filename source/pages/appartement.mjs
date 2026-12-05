/* L'appartement : ouverture scindée (titre et mètre ruban à gauche, terrasse à droite), pièce par pièce, galerie,
   résidence, services et transfert heure par heure. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'appartement', fichier: 'appartement', imagePartage: 'terrasse-1280.webp' };

export default (c) => {
  const d = c.donnees.ocean7;
  const fiche = c.donnees.images;
  const alt = (n) => (fiche[n] && fiche[n].alt) || '';
  const prixTransfert = (p) => (p == null ? c.s('appartement.transfert.aucun') : `${p} €`);
  return html`
<section class="po-scindee ecran" id="debut">
  <div class="po-texte">
    <p class="surtitre po-surtitre">${c.t('appartement.ouverture.surtitre')}</p>
    <h1 class="po-titre"><span class="po-ligne"><span>${c.t('appartement.ouverture.titre')}</span></span></h1>
    <div class="metre" data-effet="metre-ruban" aria-hidden="true"><span class="metre-ruban"></span><span class="metre-bout">27 m²</span></div>
    <p class="po-cote">${c.t('appartement.ouverture.texte')}</p>
    <p class="po-bloc po-actions">
      ${c.lien('reserver', { ancre: 'demande', classe: 'bouton', texte: c.t('appartement.ouverture.action'), attrs: 'data-action-principale' })}
      <span class="po-info" data-info-cle>${c.t('appartement.ouverture.info')}</span>
    </p>
  </div>
  ${c.media({ nom: 'terrasse', alt: c.s('appartement.ouverture.alt'), priorite: true, classe: 'po-scindee-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-iris-centre' })}
</section>

<section class="pieces conteneur" id="pieces" aria-labelledby="pieces-titre">
  <div class="section-tete">
    <p class="surtitre" data-anime>${c.t('appartement.pieces.surtitre')}</p>
    <h2 id="pieces-titre" data-anime="lignes">${c.t('appartement.pieces.titre')}</h2>
  </div>
  ${d.pieces.map((p, i) => html`<article class="piece${i % 2 ? ' piece--inverse' : ''}" id="${p.id}">
    ${c.media({ nom: p.image, alt: p.alt, classe: 'piece-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
    <div class="piece-texte">
      <p class="piece-num">${`0${i + 1}`}</p>
      <h3>${p.titre}</h3>
      <ul class="piece-liste" data-anime="cascade">${p.liste.map((x) => html`<li>${x}</li>`)}</ul>
    </div>
  </article>`)}
</section>

<section class="galerie-studio fond-sable" id="galerie" aria-labelledby="galerie-titre">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('appartement.galerie.surtitre')}</p>
    <h2 id="galerie-titre" data-anime="lignes">${c.t('appartement.galerie.titre')}</h2>
    <div class="mosaique" data-anime="cascade">
      ${d.galerie.map((g, i) => c.media({ nom: g.image, alt: g.alt, classe: `mosaique-media mosaique-media--${i + 1}`, sizes: '(max-width: 760px) 50vw, 33vw' }))}
    </div>
  </div>
</section>

<section class="residence-page conteneur" id="residence" aria-labelledby="residence-titre">
  <div class="residence-texte">
    <p class="surtitre" data-anime>${c.t('appartement.residence.surtitre')}</p>
    <h2 id="residence-titre" data-anime="lignes">${c.t('appartement.residence.titre')}</h2>
    <p data-anime>${c.t('appartement.residence.texte')}</p>
  </div>
  <div class="residence-photos">
    <figure class="residence-carte residence-carte--grande">${c.media({ nom: 'piscine', alt: alt('piscine'), classe: 'residence-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="zoom"' })}<figcaption>${c.t('appartement.residence.piscine')}</figcaption></figure>
    <figure class="residence-carte">${c.media({ nom: 'hall', alt: alt('hall'), classe: 'residence-media', sizes: '(max-width: 760px) 100vw, 25vw', attrs: 'data-fx="parallaxe"' })}<figcaption>${c.t('appartement.residence.hall')}</figcaption></figure>
    <figure class="residence-carte">${c.media({ nom: 'residence', alt: alt('residence'), classe: 'residence-media', sizes: '(max-width: 760px) 100vw, 25vw', attrs: 'data-fx="parallaxe"' })}<figcaption>${c.t('appartement.residence.residence')}</figcaption></figure>
  </div>
</section>

<section class="services fond-bleu" id="services" aria-labelledby="services-titre">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('appartement.services.surtitre')}</p>
    <h2 id="services-titre" data-anime="lignes">${c.t('appartement.services.titre')}</h2>
    <p class="services-intro" data-anime>${c.t('appartement.services.texte')}</p>
    <ul class="services-grille" data-anime="cascade">
      ${d.services.map((s) => html`<li class="service" id="service-${s.id}"><p class="service-prix" data-prix>${s.prix}</p><h3>${s.titre}</h3><p>${s.texte}</p></li>`)}
    </ul>
    <div class="transfert" id="transfert">
      <div class="transfert-tete">
        <h3>${c.t('appartement.transfert.titre')}</h3>
        <p>${c.t('appartement.transfert.texte')}</p>
      </div>
      <div class="ruban24" data-effet="ruban-24h">
        <div class="ruban24-bandes" aria-hidden="true">${d.transferts.map((t) => html`<span class="bande bande--${t.prix ?? 'aucun'}" style="--de:${t.de};--a:${t.a}"><b>${prixTransfert(t.prix)}</b></span>`)}</div>
        <div class="ruban24-heures" aria-hidden="true">${[0, 4, 6, 8, 12, 18, 20, 24].map((h) => html`<span style="--h:${h}">${`${h} h`}</span>`)}</div>
        <label class="ruban24-choix"><span>${c.t('appartement.transfert.heure')}</span>
          <input type="range" min="0" max="23" step="1" value="10" data-transfert-heure aria-describedby="transfert-prix"></label>
        <p class="ruban24-resultat" id="transfert-prix" aria-live="polite"><span data-transfert-texte>10 h</span> · <strong data-transfert-prix>15 €</strong></p>
        <p class="ruban24-offert">${c.t('appartement.transfert.offert')}</p>
      </div>
    </div>
  </div>
</section>

<section class="bande-fin conteneur" id="fin" aria-labelledby="fin-titre">
  <div class="bande-fin-carte">
    <div>
      <h2 id="fin-titre" data-anime="lignes">${c.t('appartement.fin.titre')}</h2>
      <p>${c.t('appartement.fin.texte')}</p>
    </div>
    ${c.lien('reserver', { ancre: 'demande', classe: 'bouton', texte: c.t('appartement.fin.action') })}
  </div>
</section>
${brut(`<script type="application/json" id="transferts">${JSON.stringify(d.transferts)}</script>`)}
`;
};
