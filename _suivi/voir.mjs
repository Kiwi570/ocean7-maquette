/* Captures de travail : node _suivi/voir.mjs /chemin largeur hauteur sortie.jpg [defilement en px | #ancre] [attente ms] [clic selecteur] */
import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const [, , chemin = '/', w = '1440', h = '900', sortie = '_suivi/voir.jpg', ou = '0', attente = '3800', clic = ''] = process.argv;
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch();
const tactile = +w < 800;
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, hasTouch: tactile, isMobile: tactile });
const erreurs = [];
p.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
p.on('pageerror', (e) => erreurs.push(String(e)));
await p.goto(`${srv.adresse}${chemin}`, { waitUntil: 'load' });
await p.waitForTimeout(3200);
if (ou.startsWith('#')) await p.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: 'start' }), ou);
else await p.evaluate((y) => window.scrollTo(0, y), +ou);
await p.waitForTimeout(+attente - 3200 > 0 ? +attente - 3200 : 600);
if (clic) { await p.click(clic); await p.waitForTimeout(2200); }
await p.screenshot({ path: sortie, type: 'jpeg', quality: 80 });
if (erreurs.length) console.log('ERREURS', erreurs.slice(0, 8));
await b.close(); await srv.fermer();
process.exit(0);
