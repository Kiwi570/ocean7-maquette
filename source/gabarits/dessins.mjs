/* Dessins en code d'OCEAN 7 (SVG statiques, sans texte : les libellés sont dans la page).
   Coupe de la résidence pour le moment de l'accueil, tente rayée de la 404, arc de la vue, clavier de la serrure. */
import { brut } from '../../outils/gabarit.mjs';

/* Niveaux de la coupe : haut de chaque niveau dans le repère du dessin (640 × 1000). */
export const Y_NIVEAU = (n) => 160 + (9 - n) * 65;

function etages() {
  let s = '';
  for (let n = 9; n >= 1; n--) {
    const y = Y_NIVEAU(n);
    const studio = n === 7;
    s += `<g class="etage${studio ? ' etage--studio' : ''}">`
      + `<line x1="230" y1="${y + 65}" x2="480" y2="${y + 65}" class="c-plancher"/>`
      + `<rect x="244" y="${y + 14}" width="42" height="38" rx="3" class="c-vitre"/>`
      + `<rect x="212" y="${y + 46}" width="22" height="5" class="c-garde"/>`
      + (studio
        ? `<rect x="362" y="${y + 12}" width="50" height="42" rx="3" class="c-lumiere studio-fenetre"/><rect x="420" y="${y + 12}" width="46" height="42" rx="3" class="c-lumiere studio-fenetre"/>`
        : `<rect x="362" y="${y + 14}" width="44" height="38" rx="3" class="c-vitre"/><rect x="418" y="${y + 14}" width="44" height="38" rx="3" class="c-vitre"/>`)
      + `</g>`;
  }
  return s;
}

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function coupeResidence(titre = '') {
  const y7 = Y_NIVEAU(7), y0 = Y_NIVEAU(0), ym1 = Y_NIVEAU(-1);
  return brut(`<svg class="coupe" viewBox="0 0 640 1000" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="coupe-titre" focusable="false">
<title id="coupe-titre">${esc(titre)}</title>
<rect width="640" height="1000" class="c-ciel"/>
<g class="c-nuages" data-boucle-nuages><path d="M40 300c10-22 44-24 54-6 16-10 40 0 38 18H36c-6 0-4-10 4-12z"/><path d="M520 210c10-18 38-20 46-5 14-8 34 0 32 15H516c-5 0-3-8 4-10z"/></g>
<circle cx="118" cy="168" r="54" class="c-soleil"/>
<path d="M360 790 L452 662 L478 676 L520 616 L640 724 L640 800 Z" class="c-rhune"/>
<g class="c-ville">
  <rect x="488" y="742" width="58" height="72"/><path d="M482 744 L517 716 L552 744 Z" class="c-toit"/>
  <rect x="556" y="760" width="70" height="56"/><path d="M550 762 L591 732 L632 762 Z" class="c-toit"/>
  <rect x="604" y="720" width="40" height="96"/>
</g>
<rect x="480" y="810" width="160" height="70" class="c-avenue"/>
<path d="M0 866 L236 872 L236 900 L0 912 Z" class="c-sable"/>
<path d="M0 908 C 80 896 160 904 240 898 L640 896 L640 1000 L0 1000 Z" class="c-mer"/>
<g class="c-vagues" data-boucle-vagues>
  <path d="M-40 930 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" />
  <path d="M-60 962 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" />
</g>
<g class="c-vague-plage"><path d="M0 914 C 60 900 120 906 200 902 L236 900 L236 916 L0 928 Z" class="c-ecume"/></g>
<rect x="120" y="790" width="112" height="86" class="c-podium"/>
<g class="c-piscine">
  <rect x="130" y="776" width="92" height="16" rx="3" class="c-eau"/>
  <g class="c-ronds"><ellipse cx="160" cy="784" rx="6" ry="2.5"/><ellipse cx="196" cy="784" rx="6" ry="2.5"/></g>
</g>
<g class="c-parasol"><line x1="138" y1="776" x2="138" y2="736" class="c-mat"/><path d="M114 744 Q138 722 162 744 Z" class="c-toile"/><path d="M130 744 Q138 726 146 744 Z" class="c-toile-raie"/></g>
<rect x="222" y="138" width="266" height="16" rx="3" class="c-toiture"/>
<rect x="230" y="152" width="250" height="723" class="c-facade"/>
<rect x="300" y="152" width="48" height="723" class="c-gaine"/>
${etages()}
<g class="c-terrasse">
  <rect x="480" y="${y7 + 52}" width="62" height="6" class="c-garde"/>
  <rect x="482" y="${y7 + 6}" width="12" height="46" class="c-mur-vegetal"/>
  <g class="c-plante"><path d="M494 ${y7 + 18} q14 -10 22 4 q-12 2 -22 -4z"/><path d="M494 ${y7 + 32} q12 -12 22 2 q-12 4 -22 -2z"/></g>
  <rect x="514" y="${y7 + 36}" width="16" height="4" rx="2" class="c-table"/>
</g>
<line x1="230" y1="${y0 + 65}" x2="480" y2="${y0 + 65}" class="c-plancher"/>
<line x1="230" y1="${y0}" x2="480" y2="${y0}" class="c-plancher"/>
<rect x="244" y="${y0 + 12}" width="42" height="40" rx="3" class="c-vitre"/>
<g class="c-hall"><rect x="404" y="${y0 + 10}" width="60" height="55" class="c-hall-fond"/><rect x="404" y="${y0 + 10}" width="30" height="55" class="c-porte c-porte-g"/><rect x="434" y="${y0 + 10}" width="30" height="55" class="c-porte c-porte-d"/></g>
<rect x="476" y="${y0 - 4}" width="70" height="10" rx="2" class="c-porche"/>
<rect x="356" y="${y0 + 14}" width="38" height="36" rx="3" class="c-vitre"/>
<g class="c-sortie-plage"><rect x="232" y="${ym1 + 8}" width="40" height="57" class="c-hall-fond"/><rect x="232" y="${ym1 + 8}" width="40" height="57" class="c-porte c-porte-plage"/></g>
<rect x="362" y="${ym1 + 14}" width="44" height="36" rx="3" class="c-vitre"/>
<g class="c-cabine-g"><rect x="303" y="${y7 + 9}" width="42" height="50" rx="4" class="c-cabine"/><rect x="311" y="${y7 + 17}" width="26" height="18" rx="2" class="c-cabine-hublot"/></g>
<rect x="226" y="${y7 + 1}" width="258" height="63" rx="8" class="c-repere"/>
</svg>`);
}

/* Tente de plage rayée (404). */
export function tente(titre = '') {
  return brut(`<svg class="tente" viewBox="0 0 600 420" role="img" aria-labelledby="tente-titre" focusable="false">
<title id="tente-titre">${esc(titre)}</title>
<rect width="600" height="420" class="c-ciel"/>
<circle cx="470" cy="96" r="44" class="c-soleil"/>
<path d="M0 300 C 140 286 300 300 600 290 L600 420 L0 420 Z" class="c-sable"/>
<path d="M0 330 C 120 320 240 336 360 326 S 560 320 600 330 L600 420 L0 420 Z" class="c-mer"/>
<g class="tente-corps">
  <path d="M170 292 L300 120 L430 292 Z" class="tente-fond"/>
  <path d="M206 292 L300 120 L240 292 Z" class="tente-raie"/>
  <path d="M276 292 L300 120 L312 292 Z" class="tente-raie"/>
  <path d="M348 292 L300 120 L384 292 Z" class="tente-raie"/>
  <path d="M300 120 L300 104" class="c-mat"/>
  <path d="M300 104 L330 112 L300 120 Z" class="tente-fanion"/>
</g>
<g class="c-vagues" data-boucle-vagues><path d="M-40 360 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0"/></g>
</svg>`);
}
