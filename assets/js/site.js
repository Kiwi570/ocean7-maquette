/* Effets propres à OCEAN 7. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles, les mesures
   et la bibliothèque d'effets. Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, versObjet, quand, rafraichir } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const retour = () => document.documentElement.getAttribute('data-arrivee') === 'retour';
const enVue = (el, fn, seuil = 0.35) => {
  if (!el) return;
  const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: seuil });
  io.observe(el);
};

/* ---------- Boucles du premier écran et des dessins ---------- */
function vaguesOuverture() {
  const svg = $('.oa-vagues');
  if (!svg) return;
  const v1 = $('.oa-vague--1', svg), v2 = $('.oa-vague--2', svg);
  const bande = svg.closest('.oa-bande');
  const img = bande && $('.oa-media img', bande);
  /* La houle : les vagues filent et la photo respire doucement, comme la mer. */
  boucle(bande || svg, (dt, t) => {
    v1.style.transform = `translate(${-((t * 46) % 720)}px, ${Math.sin(t * 1.1) * 6}px)`;
    v2.style.transform = `translate(${-((t * 28 + 260) % 720)}px, ${Math.sin(t * 0.9 + 1) * 4}px)`;
    if (img) img.style.transform = `scale(${1.06 + Math.sin(t * 0.45) * 0.03}) translateX(${Math.sin(t * 0.3) * 1.4}%)`;
  });
}

function vaguesDessins() {
  $$('[data-boucle-vagues]').forEach((g) => {
    const p = $$('path', g);
    boucle(g, (dt, t) => {
      p.forEach((x, i) => { x.style.transform = `translateX(${-((t * (18 + i * 8)) % 80)}px)`; });
    });
  });
  $$('[data-boucle-nuages]').forEach((g) => {
    const p = $$('path', g);
    boucle(g, (dt, t) => {
      p.forEach((x, i) => { x.style.transform = `translateX(${Math.sin(t * 0.25 + i * 2) * 18}px)`; });
    });
  });
}

/* ---------- Le moment : « Appuyez sur 7 » ---------- */
function moment() {
  const sec = $('[data-moment]');
  if (!sec || !gsap) return;
  const svg = $('.coupe', sec);
  const cabine = $('.c-cabine-g', svg), repere = $('.c-repere', svg);
  const Y = (n) => 160 + (9 - n) * 65;
  const base = Y(7);
  const boutons = $$('.asc-bouton', sec), cartes = $$('.niveau-carte', sec);
  const chiffre = $('[data-asc-chiffre]', sec), fleche = $('[data-asc-fleche]', sec);
  const lib = (n) => (n < 0 ? '−' + Math.abs(n) : String(n));
  const cadre = (id, n) => (id === 'piscine' ? { x: 108, y: 764, width: 130, height: 36 } : { x: 226, y: Y(n) + 1, width: 258, height: 63 });
  let etage = 7, tl = null, demo = null, montre = 7;

  function scene(id) {
    if (id === 'studio') {
      gsap.fromTo($$('.studio-fenetre', svg), { fill: '#ffffff' }, { fill: '#F2B33D', duration: 0.9, stagger: 0.12, ease: 'power2.out' });
      gsap.fromTo($$('.c-plante path', svg), { rotation: -14, svgOrigin: `494 ${Y(7) + 25}` }, { rotation: 0, svgOrigin: `494 ${Y(7) + 25}`, duration: 1.4, ease: 'elastic.out(1, .4)' });
    } else if (id === 'hall') {
      gsap.timeline()
        .to($('.c-porte-g', svg), { scaleX: 0.12, svgOrigin: `404 ${Y(0) + 37}`, duration: 0.5, ease: 'power2.inOut' }, 0)
        .to($('.c-porte-d', svg), { scaleX: 0.12, svgOrigin: `464 ${Y(0) + 37}`, duration: 0.5, ease: 'power2.inOut' }, 0)
        .to([$('.c-porte-g', svg), $('.c-porte-d', svg)], { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, 1.8);
    } else if (id === 'piscine') {
      $$('.c-ronds ellipse', svg).forEach((el, k) => {
        const o = `${el.getAttribute('cx')} ${el.getAttribute('cy')}`;
        gsap.fromTo(el, { scale: 0.6, opacity: 1, svgOrigin: o }, { scale: 2.6, opacity: 0, svgOrigin: o, duration: 1.3, delay: k * 0.25, repeat: 2, ease: 'power1.out', onComplete: () => gsap.set(el, { scale: 1, opacity: 1, svgOrigin: o }) });
      });
    } else if (id === 'plage') {
      gsap.timeline()
        .to($('.c-porte-plage', svg), { scaleX: 0.1, svgOrigin: `232 ${Y(-1) + 36}`, duration: 0.5, ease: 'power2.inOut' }, 0)
        .fromTo($('.c-vague-plage', svg), { y: 18 }, { y: -6, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 3 }, 0.1)
        .to($('.c-porte-plage', svg), { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, 2.4);
    }
  }

  function montrer(id) {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.niveau === id)));
    cartes.forEach((c) => {
      const actif = c.dataset.carte === id;
      c.classList.toggle('est-active', actif);
      if (actif) gsap.fromTo(c, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform' });
    });
  }

  function aller(id, auto = false) {
    if (!auto) arreterDemo();
    const b = boutons.find((x) => x.dataset.niveau === id);
    if (!b) return;
    const cible = +b.dataset.etage, depart = etage;
    boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (tl) tl.kill();
    const dist = Math.abs(cible - depart);
    const duree = dist ? Math.min(1.9, 0.35 + dist * 0.17) : 0.3;
    fleche.textContent = cible > depart ? '▲' : cible < depart ? '▼' : '';
    const etat = { e: depart };
    tl = gsap.timeline();
    tl.to(etat, {
      e: cible, duration: duree, ease: 'power2.inOut',
      onUpdate() {
        gsap.set(cabine, { y: Y(etat.e) - base });
        etage = etat.e;
        const r = Math.round(etat.e);
        if (r !== montre) { montre = r; chiffre.textContent = lib(r); }
      },
    });
    tl.to(repere, { attr: cadre(id, cible), duration: duree, ease: 'power2.inOut' }, 0);
    tl.call(() => { fleche.textContent = ''; etage = cible; montre = cible; chiffre.textContent = lib(cible); montrer(id); scene(id); });
  }

  function arreterDemo() { if (demo) { demo.kill(); demo = null; } }
  boutons.forEach((b) => b.addEventListener('click', () => aller(b.dataset.niveau)));
  sec.addEventListener('pointerdown', arreterDemo, { passive: true });

  /* Démonstration unique à la première arrivée : la cabine descend du studio à la plage, arrêt au hall et à la piscine.
     Elle s'arrête au premier geste du visiteur. */
  /* La démonstration ne part que si le visiteur s'attarde sur la scène (1,8 s aux trois cinquièmes visibles). */
  let minuteur = 0;
  const io = new IntersectionObserver((e) => {
    if (e[0].isIntersecting) {
      minuteur = setTimeout(() => {
        io.disconnect();
        scene('studio');
        demo = gsap.timeline({ delay: 0.4 })
          .call(() => aller('hall', true))
          .call(() => aller('piscine', true), null, 2.9)
          .call(() => aller('plage', true), null, 5.2);
      }, 1800);
    } else clearTimeout(minuteur);
  }, { threshold: 0.6 });
  io.observe(sec);
  boutons.forEach((b) => b.addEventListener('click', () => { clearTimeout(minuteur); io.disconnect(); }, { once: true }));
}

/* ---------- Petites animations du métier ---------- */
function afficheurEtage() {
  const el = $('[data-effet="afficheur-etage"] .afficheur-num');
  if (!el || !gsap) return;
  el.textContent = '0';
  enVue($('#reperes'), () => {
    const o = { n: 0 };
    gsap.to(o, { n: 7, duration: 1.4, ease: 'none', delay: 0.3, onUpdate() { el.textContent = String(Math.round(o.n)); },
      onComplete() { gsap.fromTo(el, { scale: 1.35 }, { scale: 1, duration: 0.6, ease: 'back.out(3)' }); } });
  }, 0.4);
}

function listeCochee() {
  const ul = $('[data-effet="liste-cochee"]');
  if (!ul || !gsap) return;
  const traits = $$('.coche path', ul), lignes = $$('li', ul);
  gsap.set(traits, { strokeDashoffset: 26 });
  gsap.set(lignes, { opacity: 0.35 });
  ul.classList.add('cochee');
  enVue(ul, () => {
    gsap.to(traits, { strokeDashoffset: 0, duration: 0.45, stagger: 0.22, ease: 'power2.out' });
    gsap.to(lignes, { opacity: 1, duration: 0.3, stagger: 0.22 });
  }, 0.5);
}

function soleilLevant() {
  const arc = $('[data-effet="soleil-levant"]');
  if (!arc || !gsap || !ST) return;
  const soleil = $('.arc-soleil', arc);
  const o = { a: 0 };
  const placer = () => { const a = Math.PI * (1 - o.a * 0.82); soleil.setAttribute('cx', (200 + Math.cos(a) * 180).toFixed(1)); soleil.setAttribute('cy', (200 - Math.sin(a) * 180).toFixed(1)); };
  placer();
  gsap.to(o, { a: 1, ease: 'none', onUpdate: placer, scrollTrigger: { trigger: '#vue', start: 'top 75%', end: 'bottom 60%', scrub: 0.6 } });
}

function tentesTarifs() {
  const bloc = $('[data-effet="tentes-tarifs"]');
  if (!bloc || !gsap) return;
  const barres = $$('.tente-barre', bloc), prix = $$('.tente-prix', bloc);
  gsap.set(barres, { scaleY: 0.04 });
  gsap.set(prix, { opacity: 0, y: 14 });
  enVue(bloc, () => {
    gsap.to(barres, { scaleY: 1, duration: 0.9, stagger: 0.12, ease: 'back.out(1.4)' });
    gsap.to(prix, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, delay: 0.45 });
  }, 0.35);
}

function tamponsNotes() {
  const bloc = $('[data-effet="tampons-notes"]');
  if (!bloc || !gsap) return;
  const t = $$('.tampon', bloc);
  gsap.set(t, { scale: 2.2, opacity: 0, rotation: -14 });
  enVue(bloc, () => gsap.to(t, { scale: 1, opacity: 1, rotation: -4, duration: 0.5, stagger: 0.15, ease: 'back.out(2.2)' }), 0.02);
}

function barresApied() {
  const ol = $('[data-effet="barres-apied"]');
  if (!ol || !gsap) return;
  const li = $$('li', ol);
  li.forEach((x) => x.style.setProperty('--p', '0'));
  enVue(ol, () => {
    li.forEach((x, i) => gsap.to(x, { '--p': 1, duration: 0.7, delay: i * 0.08, ease: 'power2.out' }));
  }, 0.25);
}

function bienvenueLangues() {
  const p = $('[data-effet="bienvenue-langues"]');
  if (!p || !gsap) return;
  const mots = $$('.bienvenue-mot', p);
  let i = 0;
  gsap.set(mots, { yPercent: 100, visibility: 'hidden' });
  gsap.set(mots[0], { yPercent: 0, visibility: 'visible' });
  boucle(p, (dt, t) => {
    const k = Math.floor(t / 1.8) % mots.length;
    if (k === i) return;
    const avant = mots[i], apres = mots[k];
    i = k;
    gsap.to(avant, { yPercent: -100, duration: 0.45, ease: 'power2.in', onComplete: () => gsap.set(avant, { visibility: 'hidden', yPercent: 100 }) });
    gsap.fromTo(apres, { yPercent: 100, visibility: 'visible' }, { yPercent: 0, duration: 0.5, ease: 'power2.out' });
  });
}

function codeSerrure() {
  const s = $('[data-effet="code-serrure"]');
  if (!s || !gsap) return;
  const points = $$('.serrure-ecran i', s), touches = $$('.touche:not(.touche--vide)', s);
  const code = ['7', '1', '5', '7'];
  enVue(s, () => {
    const tlc = gsap.timeline({ delay: 0.4 });
    code.forEach((ch, k) => {
      const tch = touches.find((x) => x.textContent.trim() === ch);
      tlc.call(() => { tch.classList.add('appui'); points[k].classList.add('plein'); }, null, k * 0.38)
        .fromTo(tch, { scale: 0.9 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' }, k * 0.38)
        .call(() => tch.classList.remove('appui'), null, k * 0.38 + 0.25);
    });
    tlc.call(() => s.classList.add('ouverte'), null, code.length * 0.38 + 0.1)
      .fromTo(s, { rotation: 0 }, { rotation: 0, keyframes: [{ x: -3 }, { x: 3 }, { x: 0 }], duration: 0.3 }, code.length * 0.38 + 0.1);
  }, 0.5);
}


/* ---------- Pages intérieures ---------- */
function metreRuban() {
  const m = $('[data-effet="metre-ruban"]');
  if (!m || !gsap) return;
  const r = $('.metre-ruban', m), b = $('.metre-bout', m);
  if (retour()) return;
  gsap.fromTo(r, { scaleX: 0.05 }, { scaleX: 1, duration: 1.4, ease: 'power3.out', delay: 1.6 });
  gsap.fromTo(b, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5, delay: 2.6 });
}

function ruban24() {
  const bloc = $('[data-effet="ruban-24h"]');
  if (!bloc) return;
  const donnees = JSON.parse(($('#transferts') || {}).textContent || '[]');
  const curseur = $('[data-transfert-heure]', bloc), texte = $('[data-transfert-texte]', bloc), prix = $('[data-transfert-prix]', bloc);
  const aucun = ($('.bande--aucun b', bloc) || {}).textContent || '';
  const maj = () => {
    const h = +curseur.value;
    const t = donnees.find((x) => h >= x.de && h < x.a);
    texte.textContent = `${h} h`;
    prix.textContent = t && t.prix != null ? `${t.prix} €` : aucun;
  };
  curseur.addEventListener('input', maj);
  maj();
  if (!gsap) return;
  const bandes = $$('.bande', bloc);
  gsap.set(bandes, { scaleX: 0 });
  enVue(bloc, () => gsap.to(bandes, { scaleX: 1, duration: 0.55, stagger: 0.1, ease: 'power2.out' }), 0.4);
}

function trajetsTrain() {
  const bloc = $('[data-effet="trajets-train"]');
  if (!bloc || !gsap) return;
  const trains = $$('.trajet-train', bloc);
  trains.forEach((t) => { const voie = t.parentElement; gsap.set(t, { x: -(voie.offsetWidth * (parseFloat(getComputedStyle(voie.parentElement).getPropertyValue('--l')) / 100) - 22) }); });
  enVue(bloc, () => gsap.to(trains, { x: 0, duration: 1.6, stagger: 0.18, ease: 'power2.inOut' }), 0.4);
}

function ondesDistances() {
  const bloc = $('[data-effet="ondes-distances"]');
  if (!bloc || !gsap) return;
  const anneaux = $$('.ondes-anneaux circle', bloc), points = $$('.ondes-point', bloc);
  gsap.set(points, { opacity: 0 });
  enVue(bloc, () => {
    gsap.to(points, { opacity: 1, duration: 0.4, stagger: 0.12 });
    boucle(bloc, (dt, t) => {
      anneaux.forEach((a, k) => {
        const p = ((t / 3.2) + k / 3) % 1;
        a.setAttribute('r', (12 + p * 178).toFixed(1));
        a.style.opacity = String(0.9 * (1 - p));
      });
    });
  }, 0.3);
}

function compteAvis() {
  const el = $('[data-effet="compte-avis"] .grand-chiffre-n');
  if (!el || !gsap) return;
  const fin = +el.textContent.trim() || 28;
  if (retour()) return;
  const o = { n: 0 };
  el.textContent = '0';
  gsap.to(o, { n: fin, duration: 1.6, delay: 1.7, ease: 'power2.out', onUpdate() { el.textContent = String(Math.round(o.n)); } });
}

function languesHotes() {
  const ul = $('[data-effet="langues-hotes"]');
  if (!ul) return;
  const li = $$('li', ul);
  boucle(ul, (dt, t) => {
    const k = Math.floor(t / 1.1) % li.length;
    li.forEach((x, i) => x.classList.toggle('allume', i === k));
  });
}

function filtresAvis() {
  const groupe = $('[data-filtres]');
  if (!groupe) return;
  const cartes = $$('[data-avis-liste] .avis-carte'), vide = $('[data-avis-vide]');
  const boutons = $$('button[data-filtre]', groupe);
  const appliquer = (f, maj = true) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
    let n = 0;
    cartes.forEach((c) => { const ok = f === 'tous' || c.dataset.plateforme === f; c.hidden = !ok; if (ok) n++; });
    if (vide) vide.hidden = n > 0;
    if (maj) {
      const u = new URL(location.href);
      if (f === 'tous') u.searchParams.delete('plateforme'); else u.searchParams.set('plateforme', f);
      history.replaceState(history.state, '', u);
      rafraichir && rafraichir();
      if (gsap) gsap.fromTo(cartes.filter((c) => !c.hidden), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.03, clearProps: 'transform,opacity' });
    }
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.filtre)));
  const depart = new URLSearchParams(location.search).get('plateforme');
  if (depart && boutons.some((b) => b.dataset.filtre === depart)) appliquer(depart, false);
}

function tableauSaisons() {
  const t = $('[data-effet="tableau-saisons"]');
  if (!t || !gsap) return;
  const lignes = $$('tbody tr', t);
  gsap.set(lignes, { opacity: 0, x: -24 });
  enVue(t, () => gsap.to(lignes, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out', clearProps: 'transform' }), 0.3);
}

function friseAnnulation() {
  const f = $('[data-effet="frise-annulation"]');
  if (!f || !gsap || !ST) return;
  const z = $$('.frise-zone', f);
  gsap.set(z, { scaleX: 0 });
  enVue(f, () => gsap.to(z, { scaleX: 1, duration: 0.8, stagger: 0.35, ease: 'power2.out' }), 0.5);
}

function recapResa() {
  const form = $('[data-formulaire]');
  const recap = $('[data-effet="recap-options"]');
  if (!form || !recap) return;
  const q = (s) => $(s, form);
  const lignes = $('[data-recap-lignes]', recap), total = $('[data-recap-total]', recap), sejour = $('[data-recap-sejour]', recap);
  const tr = [{ de: 4, a: 6, p: 25 }, { de: 6, a: 8, p: 20 }, { de: 8, a: 18, p: 15 }, { de: 18, a: 20, p: 20 }, { de: 20, a: 24, p: 25 }];
  const textes = { rien: lignes.textContent.trim() };
  let ancien = 0;
  const maj = () => {
    const a = q('[data-resa-arrivee]').value, d = q('[data-resa-depart]').value;
    const nuits = a && d ? Math.round((new Date(d) - new Date(a)) / 864e5) : 0;
    sejour.textContent = nuits > 0 ? `${nuits} ${nuits > 1 ? 'nuits' : 'nuit'}` : '—';
    const l = [];
    const animaux = +q('[data-resa-animaux]').value;
    if (animaux) l.push([`${animaux} animal${animaux > 1 ? 'ux' : ''}`, nuits ? Math.min(nuits * 5, 20) : 5]);
    if (q('[data-resa-bebe]').checked) l.push(['Équipement bébé', 0]);
    if (q('[data-resa-literie]').checked) l.push(['Literie bébé', 15]);
    if (q('[data-resa-transfert]').checked) {
      const h = +q('[data-resa-heure]').value;
      const b = tr.find((x) => h >= x.de && h < x.a);
      const offert = nuits > 7 && b && b.p === 15;
      l.push([`Transfert à ${h} h${offert ? ' (offert)' : ''}`, offert || !b ? 0 : b.p]);
    }
    if (q('[data-resa-bagagerie]').checked) l.push(['Bagagerie', 12]);
    lignes.replaceChildren(...(l.length ? l.map(([n, p]) => { const li = document.createElement('li'); li.innerHTML = `<span></span><strong></strong>`; li.firstChild.textContent = n; li.lastChild.textContent = p ? `${p} €` : 'gratuit'; return li; })
      : [Object.assign(document.createElement('li'), { textContent: textes.rien })]));
    const somme = l.reduce((s, [, p]) => s + p, 0);
    if (gsap && somme !== ancien) {
      const o = { n: ancien };
      gsap.to(o, { n: somme, duration: 0.5, onUpdate() { total.textContent = `${Math.round(o.n)} €`; } });
      gsap.fromTo(total, { scale: 1.2 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' });
    } else total.textContent = `${somme} €`;
    ancien = somme;
  };
  form.addEventListener('input', maj);
  form.addEventListener('change', maj);
  maj();
  /* Le récapitulatif s'allume quand on arrive sur la demande. */
  if (gsap) { gsap.set(recap, { y: 30, opacity: 0.4 }); enVue(recap, () => gsap.to(recap, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' }), 0.2); }
}

function tente404() {
  const t = $('[data-effet="tente-404"] .tente-corps');
  if (!t || !gsap) return;
  boucle(t, (dt, temps) => { t.style.transform = `rotate(${Math.sin(temps * 1.3) * 1.4}deg)`; t.style.transformOrigin = '300px 292px'; });
}

/* ---------- Intro : l'afficheur de l'ascenseur monte jusqu'au 7, puis le logo descend sur la page ---------- */
function jouerIntro() {
  if (!gsap) return null;
  const etg = $('.intro-etage');
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  const o = { n: 0 };
  tl.fromTo('.ouverture-logo', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.4 }, 0)
    .to(o, { n: 7, duration: 0.85, ease: 'power1.in', onUpdate() { if (etg) etg.textContent = String(Math.round(o.n)); } }, 0.05)
    .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.7 }, 0.1)
    .fromTo('.ouverture-nom', { scale: 1 }, { scale: 1.12, duration: 0.15, yoyo: true, repeat: 1 }, 0.9)
    .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 1.0);
  versObjet(tl, { a: 1.05 });
  ouvertureDePage(tl, 1.5);
  return tl;
}

/* Arrivée de chaque page : titre en lignes, côté et bande. */
const SELECTEURS = {
  lignes: '.oa-ligne > span, .po-ligne > span',
  blocs: '.oa-surtitre, .oa-cote, .po-surtitre, .po-cote, .po-bloc',
};
function ouvertureDePage(tl, a) {
  if ($$(SELECTEURS.lignes).length) tl.fromTo(SELECTEURS.lignes, { y: 0, yPercent: 112 }, { y: 0, yPercent: 0, duration: 0.85, stagger: 0.1 }, a);
  if ($$(SELECTEURS.blocs).length) tl.fromTo(SELECTEURS.blocs, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, a + 0.15);
  tl.call(() => document.documentElement.classList.add('lignes-ouvertes'), null, a + 1.2);
}

demarrer({
  preparer() {
    vaguesOuverture();
    vaguesDessins();
    moment();
    afficheurEtage();
    listeCochee();
    soleilLevant();
    tentesTarifs();
    tamponsNotes();
    barresApied();
    bienvenueLangues();
    codeSerrure();
    metreRuban();
    ruban24();
    trajetsTrain();
    ondesDistances();
    compteAvis();
    languesHotes();
    filtresAvis();
    tableauSaisons();
    friseAnnulation();
    recapResa();
    tente404();
    if (window.O7 && window.O7.preparer) window.O7.preparer();
  },
  jouer: jouerIntro,
  etatFinal() {
    if (!gsap) return;
    document.documentElement.classList.add('lignes-ouvertes');
    gsap.set([SELECTEURS.lignes, SELECTEURS.blocs].join(', '), { clearProps: 'transform,opacity' });
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });
    ouvertureDePage(tl, 0);
  },
});

export { gsap, $, $$, enVue, quand, rafraichir };
