/* Réserver & contact : ouverture scindée à fond perdu (couchant sur la Grande Plage à gauche, texte à droite),
   tarifs par saison, demande de séjour simulée avec options chiffrées, conditions, questions, contact. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'reserver', fichier: 'reserver', imagePartage: 'coucher-grande-plage-1280.webp' };

export default (c) => {
  const d = c.donnees.ocean7;
  const k = c.site.contact;
  const R = (cle) => c.t(`reserver.demande.${cle}`);
  return html`
<section class="po-perdu ecran" id="debut">
  ${c.media({ nom: 'coucher-grande-plage', alt: c.s('reserver.ouverture.alt'), priorite: true, classe: 'po-perdu-media', sizes: '(max-width: 760px) 100vw, 50vw', cadrage: '50% 60%', attrs: 'data-iris-centre data-fx="parallaxe"' })}
  <div class="po-perdu-texte">
    <p class="surtitre po-surtitre">${c.t('reserver.ouverture.surtitre')}</p>
    <h1 class="po-titre"><span class="po-ligne"><span>${c.t('reserver.ouverture.titre')}</span></span></h1>
    <p class="po-cote masque-ecran-bas">${c.t('reserver.ouverture.texte')}</p>
    <p class="po-bloc po-info" data-info-cle>${c.t('reserver.ouverture.info')}</p>
    <p class="po-bloc po-actions">
      <a class="bouton" href="#demande" data-action-principale data-sans-transition>${c.t('reserver.ouverture.action')}</a>
      <a class="lien-fleche" href="${c.site.reservation}Result/GetDetail" target="_blank" rel="noopener" aria-label="${c.s('commun.resaOfficielle')}, ${c.s('commun.nouvelOnglet')}">${c.t('commun.resaOfficielle')}</a>
    </p>
  </div>
</section>

<section class="tarifs-page conteneur" id="tarifs" aria-labelledby="tarifsp-titre">
  <div class="section-tete">
    <p class="surtitre" data-anime>${c.t('reserver.tarifs.surtitre')}</p>
    <h2 id="tarifsp-titre" data-anime="lignes">${c.t('reserver.tarifs.titre')}</h2>
  </div>
  <div class="tableau-defile" tabindex="0" role="region" aria-labelledby="tarifsp-titre">
    <table class="tableau-saisons" data-effet="tableau-saisons">
      <thead><tr><th scope="col">${c.t('reserver.tarifs.saison')}</th><th scope="col">${c.t('reserver.tarifs.deux')}</th><th scope="col">${c.t('reserver.tarifs.trois')}</th></tr></thead>
      <tbody>${d.saisons.map((s, i) => html`<tr style="--i:${i}"><th scope="row"><span class="pastille pastille--${i + 1}" aria-hidden="true"></span>${s.nom}</th><td data-prix>${`${s.deux} €`}</td><td data-prix>${`${s.trois} €`}</td></tr>`)}</tbody>
    </table>
  </div>
  <p class="tarifs-note">${c.t('reserver.tarifs.note')}</p>
</section>

<section class="demande fond-sable" id="demande" aria-labelledby="demande-titre">
  <div class="conteneur demande-grille">
    <div>
      <p class="surtitre" data-anime>${R('surtitre')}</p>
      <h2 id="demande-titre" data-anime="lignes">${R('titre')}</h2>
      <p data-anime>${R('texte')}</p>
      <form class="formulaire" data-formulaire novalidate>
        <div class="champs-2">
          <p class="champ"><label for="f-arrivee">${R('arrivee')}</label><input id="f-arrivee" name="arrivee" type="date" required data-resa-arrivee></p>
          <p class="champ"><label for="f-depart">${R('depart')}</label><input id="f-depart" name="depart" type="date" required data-resa-depart></p>
        </div>
        <p class="champ"><label for="f-voyageurs">${R('voyageurs')}</label>
          <select id="f-voyageurs" name="voyageurs" data-resa-voyageurs><option value="1">${R('v1')}</option><option value="2" selected>${R('v2')}</option><option value="3">${R('v3')}</option><option value="3e">${R('v4')}</option></select></p>
        <p class="case"><input id="f-bebe" name="bebe" type="checkbox" data-resa-bebe><label for="f-bebe">${R('bebe')}</label></p>
        <p class="case case--sous"><input id="f-literie" name="literie" type="checkbox" data-resa-literie><label for="f-literie">${R('literie')}</label></p>
        <p class="champ"><label for="f-animaux">${R('animaux')}</label>
          <select id="f-animaux" name="animaux" data-resa-animaux><option value="0">${R('a0')}</option><option value="1">${R('a1')}</option><option value="2">${R('a2')}</option></select></p>
        <p class="case"><input id="f-transfert" name="transfert" type="checkbox" data-resa-transfert><label for="f-transfert">${R('transfert')}</label></p>
        <p class="champ case--sous"><label for="f-heure">${R('heure')}</label>
          <select id="f-heure" name="heure" data-resa-heure>${Array.from({ length: 20 }, (_, h) => h + 4).map((h) => html`<option value="${h}"${h === 15 ? brut(' selected') : ''}>${`${h} h`}</option>`)}</select></p>
        <p class="case"><input id="f-bagagerie" name="bagagerie" type="checkbox" data-resa-bagagerie><label for="f-bagagerie">${R('bagagerie')}</label></p>
        <div class="champs-2">
          <p class="champ"><label for="f-nom">${R('nom')}</label><input id="f-nom" name="nom" type="text" autocomplete="name" required></p>
          <p class="champ"><label for="f-tel">${R('tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel" inputmode="tel"></p>
        </div>
        <p class="champ"><label for="f-email">${R('email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></p>
        <p class="champ"><label for="f-message">${R('message')}</label><textarea id="f-message" name="message" rows="3"></textarea></p>
        <p class="mention-donnees">${R('donnees')}</p>
        <p><button class="bouton" type="submit">${R('envoyer')}</button></p>
        <p class="message-envoi" data-message-envoi role="status" aria-live="polite"></p>
      </form>
    </div>
    <aside class="recap" aria-labelledby="recap-titre" data-effet="recap-options">
      <h3 id="recap-titre">${R('recap')}</h3>
      <p class="recap-sejour" data-recap-sejour>—</p>
      <ul class="recap-lignes" data-recap-lignes aria-live="polite"><li>${R('rien')}</li></ul>
      <p class="recap-total"><span>${R('options')}</span><strong data-recap-total data-prix>0 €</strong></p>
      <p class="recap-officiel">${R('officiel')} <a href="${c.site.reservation}Result/GetDetail" target="_blank" rel="noopener">${c.t('commun.resaOfficielle')}</a></p>
    </aside>
  </div>
</section>

<section class="annulation conteneur" id="annulation" aria-labelledby="annul-titre">
  <p class="surtitre" data-anime>${c.t('reserver.annulation.surtitre')}</p>
  <h2 id="annul-titre" data-anime="lignes">${c.t('reserver.annulation.titre')}</h2>
  <div class="frise" data-effet="frise-annulation" data-visuel aria-hidden="true">
    <span class="frise-zone frise-zone--libre" style="--de:0;--a:76"></span><span class="frise-zone frise-zone--moitie" style="--de:76;--a:88"></span><span class="frise-zone frise-zone--tout" style="--de:88;--a:100"></span>
    <span class="frise-repere" style="--x:0">180 j</span><span class="frise-repere" style="--x:76">11 j</span><span class="frise-repere" style="--x:88">5 j</span><span class="frise-repere" style="--x:100">J</span>
  </div>
  <ul class="annul-cartes" data-anime="cascade">
    <li><h3>${c.t('reserver.annulation.standard')}</h3><p>${c.t('reserver.annulation.standardTexte')}</p></li>
    <li><h3>${c.t('reserver.annulation.semaine')}</h3><p>${c.t('reserver.annulation.semaineTexte')}</p></li>
    <li><h3>${c.t('reserver.annulation.retractation')}</h3><p>${c.t('reserver.annulation.retractationTexte')}</p></li>
  </ul>
</section>

<section class="faq-page fond-bleu" id="faq" aria-labelledby="faq-titre">
  <div class="conteneur faq-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('reserver.faq.surtitre')}</p>
      <h2 id="faq-titre" data-anime="lignes">${c.t('reserver.faq.titre')}</h2>
    </div>
    <div class="faq-liste" data-anime="cascade">${d.faq.map((q) => html`<details class="faq-item"><summary>${q.q}</summary><p>${q.r}</p></details>`)}</div>
  </div>
</section>

<section class="contact conteneur" id="contact" aria-labelledby="contact-titre">
  <div>
    <p class="surtitre" data-anime>${c.t('reserver.contact.surtitre')}</p>
    <h2 id="contact-titre" data-anime="lignes">${c.t('reserver.contact.titre')}</h2>
  </div>
  <ul class="contact-liste" data-anime="cascade">
    <li><span>${c.t('reserver.contact.tel1')}</span><a href="tel:${k.telephoneLien}">${k.telephone}</a></li>
    <li><span>${c.t('reserver.contact.tel2')}</span><a href="tel:${k.telephone2Lien}">${k.telephone2}</a></li>
    <li><span>${c.t('reserver.contact.email')}</span><a href="mailto:${k.email}">${k.email}</a></li>
    <li><span>${c.t('reserver.contact.adresse')}</span><strong>${k.adresse}</strong></li>
  </ul>
</section>
`;
};
