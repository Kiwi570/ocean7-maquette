/* Biarritz & accès : ouverture plein cadre (Grande Plage au couchant) et carte de texte sur fond bleu ; venir, à pied
   (ondes autour de la résidence), stationner, se déplacer, idées de sorties. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'biarritz-acces', fichier: 'biarritz-acces', imagePartage: 'grande-plage-palais-1280.webp' };

export default (c) => {
  const d = c.donnees.ocean7;
  const maxMin = Math.max(...d.trains.map((t) => t.minutes));
  /* Ondes : lieux posés sur des cercles proportionnels à leur distance (1,5 km = rayon 180), angles répartis. */
  const lieux = d.apied.filter((p) => p.m > 0);
  const points = lieux.map((p, i) => {
    const r = 14 + (p.m / 1500) * 176;
    const a = (-150 + (i * 300) / (lieux.length - 1)) * (Math.PI / 180);
    return { ...p, x: +(200 + Math.cos(a) * r).toFixed(1), y: +(200 + Math.sin(a) * r).toFixed(1), n: i + 1 };
  });
  return html`
<section class="po-plein ecran" id="debut">
  ${c.media({ nom: 'grande-plage-palais', alt: c.s('acces.ouverture.alt'), priorite: true, classe: 'po-plein-media', sizes: '100vw', cadrage: '50% 55%', attrs: 'data-iris-centre data-fx="parallaxe"' })}
  <div class="po-plein-carte fond-bleu">
    <p class="surtitre po-surtitre">${c.t('acces.ouverture.surtitre')}</p>
    <h1 class="po-titre"><span class="po-ligne"><span>${c.t('acces.ouverture.titre')}</span></span></h1>
    <p class="po-cote">${c.t('acces.ouverture.texte')}</p>
    <p class="po-bloc po-actions">
      <a class="bouton" href="#venir" data-action-principale data-sans-transition>${c.t('acces.ouverture.action')}</a>
      <span class="po-info" data-info-cle>${c.t('acces.ouverture.info')}</span>
    </p>
  </div>
</section>

<section class="venir conteneur" id="venir" aria-labelledby="venir-titre">
  <div class="section-tete">
    <p class="surtitre" data-anime>${c.t('acces.venir.surtitre')}</p>
    <h2 id="venir-titre" data-anime="lignes">${c.t('acces.venir.titre')}</h2>
  </div>
  <div class="venir-grille">
    <ul class="venir-cartes" data-anime="cascade">
      ${d.venir.map((v) => html`<li class="venir-carte"><p class="venir-mode">${v.mode}</p><h3>${v.titre}</h3><p class="venir-distance">${v.distance}</p><ul>${v.lignes.map((l) => html`<li>${l}</li>`)}</ul><p class="venir-bus">${v.bus}</p></li>`)}
    </ul>
    <div class="trajets" data-effet="trajets-train" data-visuel>
      <h3>${c.t('acces.venir.trains')}</h3>
      <ol>${d.trains.map((t) => html`<li style="--l:${Math.round((t.minutes / maxMin) * 100)}"><span class="trajet-ville">${t.ville}</span><span class="trajet-voie" aria-hidden="true"><i class="trajet-train"></i></span><span class="trajet-duree">${t.duree}</span></li>`)}</ol>
    </div>
  </div>
</section>

<section class="ondes-section fond-bleu" id="a-pied" aria-labelledby="ondes-titre">
  <div class="conteneur ondes-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('acces.apied.surtitre')}</p>
      <h2 id="ondes-titre" data-anime="lignes">${c.t('acces.apied.titre')}</h2>
      <p data-anime>${c.t('acces.apied.texte')}</p>
      <ol class="ondes-liste" data-anime="cascade">${points.map((p) => html`<li><span class="ondes-num">${p.n}</span><span>${p.lieu}</span><strong>${p.texte}</strong></li>`)}</ol>
    </div>
    <div class="ondes" data-effet="ondes-distances">
      ${brut(`<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false" data-audit-ignorer><g class="ondes-cercles">${[500, 1000, 1500].map((m) => `<circle cx="200" cy="200" r="${(14 + (m / 1500) * 176).toFixed(1)}"/>`).join('')}</g><g class="ondes-anneaux">${[0, 1, 2].map((k) => `<circle cx="200" cy="200" r="190" style="--k:${k}"/>`).join('')}</g><g class="ondes-points">${points.map((p) => `<g class="ondes-point" style="--i:${p.n}"><circle cx="${p.x}" cy="${p.y}" r="11"/><text x="${p.x}" y="${p.y + 4}" text-anchor="middle">${p.n}</text></g>`).join('')}</g><circle class="ondes-centre" cx="200" cy="200" r="12"/></svg>`)}
      <p class="ondes-legende"><span>500 m</span><span>1 km</span><span>1,5 km</span></p>
    </div>
  </div>
</section>

<section class="garer conteneur" id="stationner" aria-labelledby="garer-titre">
  <div class="garer-texte">
    <p class="surtitre" data-anime>${c.t('acces.garer.surtitre')}</p>
    <h2 id="garer-titre" data-anime="lignes">${c.t('acces.garer.titre')}</h2>
    <p data-anime>${c.t('acces.garer.texte')}</p>
  </div>
  <ul class="garer-liste" data-anime="cascade">${d.parkings.map((p, i) => html`<li><span class="garer-p" aria-hidden="true">P${i + 1}</span><div><h3>${p.nom}</h3><p>${p.detail}</p></div></li>`)}</ul>
</section>

<section class="deplacer fond-sable" id="se-deplacer" aria-labelledby="deplacer-titre">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('acces.deplacer.surtitre')}</p>
    <h2 id="deplacer-titre" data-anime="lignes">${c.t('acces.deplacer.titre')}</h2>
    <ul class="deplacer-grille" data-anime="cascade">${d.deplacer.map((x) => html`<li><h3>${x.titre}</h3><p>${x.texte}</p></li>`)}</ul>
  </div>
</section>

<section class="visites conteneur" id="visites" aria-labelledby="visites-titre">
  <p class="surtitre" data-anime>${c.t('acces.visites.surtitre')}</p>
  <h2 id="visites-titre" data-anime="lignes">${c.t('acces.visites.titre')}</h2>
  <ul class="visites-grille">${d.visites.map((v) => html`<li class="visite">${c.media({ nom: v.image, alt: v.alt, classe: 'visite-media', sizes: '(max-width: 760px) 80vw, 25vw', attrs: 'data-fx="zoom"' })}<h3>${v.titre}</h3><p>${v.texte}</p></li>`)}</ul>
</section>

<section class="bande-fin conteneur" id="fin" aria-labelledby="fin-titre">
  <div class="bande-fin-carte bande-fin-carte--bleu fond-bleu">
    <div><h2 id="fin-titre" data-anime="lignes">${c.t('acces.fin.titre')}</h2><p>${c.t('acces.fin.texte')}</p></div>
    ${c.lien('reserver', { ancre: 'demande', classe: 'bouton', texte: c.t('acces.fin.action') })}
  </div>
</section>
`;
};
