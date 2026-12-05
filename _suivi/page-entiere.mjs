import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const [, , chemin = '/', w = '1440', h = '900', sortie = '_suivi/page.jpg'] = process.argv;
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch();
const tactile = +w < 800;
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, hasTouch: tactile, isMobile: tactile });
const err = []; p.on('pageerror', (e) => err.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') err.push(m.text()); });
await p.goto(srv.adresse + chemin, { waitUntil: 'load' }); await p.waitForTimeout(3500);
const H = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < H; y += 300) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(140); }
await p.waitForTimeout(2500); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(600);
await p.screenshot({ path: sortie, type: 'jpeg', quality: 70, fullPage: true });
console.log('hauteur', H, 'écrans', (H / +h).toFixed(1)); if (err.length) console.log('ERREURS', err.slice(0, 6));
await b.close(); await srv.fermer(); process.exit(0);
