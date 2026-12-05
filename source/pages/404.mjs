/* Page 404 : une tente de plage rayée, seule sur le sable. */
import { html } from '../../outils/gabarit.mjs';
import { tente } from '../gabarits/dessins.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable ecran" id="debut">
  <div class="introuvable-texte">
    <p class="surtitre po-surtitre introuvable-info" data-info-cle>${c.t('introuvable.info')}</p>
    <h1 class="po-titre"><span class="po-ligne"><span>${c.t('introuvable.titre')}</span></span></h1>
    <p class="po-cote">${c.t('introuvable.texte')}</p>
    <p class="po-bloc">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
  <div class="introuvable-dessin" data-visuel data-iris-centre data-effet="tente-404">${tente(c.s('introuvable.dessin'))}</div>
</section>
`;
