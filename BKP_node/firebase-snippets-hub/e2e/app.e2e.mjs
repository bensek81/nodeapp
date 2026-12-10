/**
 * ============================================================================
 * FICHIER : e2e/app.e2e.mjs
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Test bout-en-bout (E2E) dans Chrome headless via `playwright-core` sur le
 *    build de production (`dist/firebase-snippets-hub/browser`). Vérifie `/c/html`,
 *    le chargement en 2 étapes, les deux barres de pagination, la fermeture du
 *    modal Admin Login, les 4 modes d'affichage et le responsive mobile.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Lancé via `npm run e2e` après `npm run build`.
 * ============================================================================
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const DOSSIER_DIST = path.resolve(
  import.meta.dirname,
  '..',
  'dist',
  'firebase-snippets-hub',
  'browser'
);
const CHEMIN_CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const TYPES_MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
};

function demarrerServeurSpa() {
  const serveur = http.createServer((req, res) => {
    const cheminReq = (req.url || '/').split('?')[0];
    let fichier = path.join(DOSSIER_DIST, cheminReq === '/' ? 'index.html' : cheminReq);
    if (!fs.existsSync(fichier) || fs.statSync(fichier).isDirectory()) {
      fichier = path.join(DOSSIER_DIST, 'index.html');
    }
    const ext = path.extname(fichier).toLowerCase();
    res.writeHead(200, { 'Content-Type': TYPES_MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(fichier).pipe(res);
  });

  return new Promise((resoudre) => {
    serveur.listen(0, '127.0.0.1', () => {
      const adresse = serveur.address();
      resoudre({ serveur, url: `http://127.0.0.1:${adresse.port}` });
    });
  });
}

async function executerTestsE2E() {
  if (!fs.existsSync(path.join(DOSSIER_DIST, 'index.html'))) {
    throw new Error(`Build introuvable dans ${DOSSIER_DIST}. Lancez npm run build d'abord.`);
  }
  if (!fs.existsSync(CHEMIN_CHROME)) {
    throw new Error(`Chrome introuvable : ${CHEMIN_CHROME}`);
  }

  const { serveur, url } = await demarrerServeurSpa();
  const navigateur = await chromium.launch({
    executablePath: CHEMIN_CHROME,
    headless: true,
  });

  const erreursConsole = [];
  const erreursPage = [];

  try {
    const contexte = await navigateur.newContext({ viewport: { width: 1280, height: 820 } });
    const page = await contexte.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') erreursConsole.push(msg.text());
    });
    page.on('pageerror', (err) => erreursPage.push(err.message));

    // 1. Ouvrir /c/html (4 248 snippets) et mesurer l'étape 1
    const debutHtml = Date.now();
    await page.goto(`${url}/c/html`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.cat-item', { timeout: 10000 });
    await page.waitForSelector('.snippet-card, .empty-box', { timeout: 15000 });
    const dureeEtape1 = Date.now() - debutHtml;
    console.log(`[E2E] /c/html Étape 1 affichée en ${dureeEtape1}ms`);

    const nbCartes = await page.locator('.snippet-card').count();
    assert.ok(nbCartes <= 25, `Attendu <= 25 cartes en Page 1, reçu ${nbCartes}`);

    // 2. Vérifier les deux barres de pagination synchronisées
    const barreHaut = page.locator('[data-testid="pagination-top"]');
    const barreBas = page.locator('[data-testid="pagination-bottom"]');
    assert.equal(await barreHaut.count(), 1, 'Barre de pagination du haut manquante');
    assert.equal(await barreBas.count(), 1, 'Barre de pagination du bas manquante');

    await barreBas.scrollIntoViewIfNeeded();
    await barreBas.locator('[data-testid="pager-next"]').click();
    await page.waitForFunction(
      () => document.querySelector('[data-testid="pagination-top"]')?.textContent?.includes('Page 2 /')
    );
    assert.ok(
      (await barreBas.textContent())?.includes('Page 2 /'),
      'La barre du bas n’est pas synchronisée avec celle du haut'
    );
    await barreHaut.locator('[data-testid="pager-first"]').click();
    await page.waitForFunction(
      () => document.querySelector('[data-testid="pagination-top"]')?.textContent?.includes('Page 1 /')
    );

    // 3. Vérifier l'absence de débordement horizontal sur bureau
    const debordementBureau = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    assert.equal(debordementBureau, false, 'Débordement horizontal détecté sur bureau');

    // 4. Vérifier le repli > 30 lignes si un snippet long est présent
    const boutonsRepli = page.locator('[data-testid="toggle-full-code"]');
    if ((await boutonsRepli.count()) > 0) {
      await boutonsRepli.first().click();
      const texteBouton = await boutonsRepli.first().textContent();
      assert.ok(texteBouton?.includes('Réduire'), `Bouton Réduire attendu, reçu : ${texteBouton}`);
      await boutonsRepli.first().click();
    }

    // 5. Tester le passage à /c/php puis le retour rapide sur /c/html
    await page.goto(`${url}/c/php`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.snippet-card, .empty-box', { timeout: 15000 });

    const debutRetour = Date.now();
    await page.goto(`${url}/c/html`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.snippet-card', { timeout: 10000 });
    console.log(`[E2E] /c/html second chargement prêt en ${Date.now() - debutRetour}ms`);

    // 6. Tester les 4 fermetures de la modale de connexion Admin
    await page.click('a[href="/login"]');
    await page.waitForSelector('[data-testid="login-close-btn"]');
    await page.click('[data-testid="login-close-btn"]');
    await page.waitForSelector('app-accueil');

    await page.click('a[href="/login"]');
    await page.waitForSelector('[data-testid="login-cancel-btn"]');
    await page.click('[data-testid="login-cancel-btn"]');
    await page.waitForSelector('app-accueil');

    await page.click('a[href="/login"]');
    await page.waitForSelector('[data-testid="login-backdrop"]');
    await page.keyboard.press('Escape');
    await page.waitForSelector('app-accueil');

    await page.click('a[href="/login"]');
    await page.waitForSelector('[data-testid="login-backdrop"]');
    await page.locator('[data-testid="login-backdrop"]').click({ position: { x: 10, y: 10 } });
    await page.waitForSelector('app-accueil');

    // 7. Tester les 4 modes d'affichage et la modale d'aperçu
    await page.locator('.mode-btn', { hasText: 'Titres seuls' }).click();
    await page.locator('.mode-btn', { hasText: 'Tableau complet' }).click();
    await page.locator('.mode-btn', { hasText: 'Titres & Code' }).click();

    await page.locator('.snippet-card .mini-btn', { hasText: 'Voir' }).first().click();
    await page.waitForSelector('.modal-panel');
    await page.keyboard.press('Escape');
    await page.waitForSelector('.modal-panel', { state: 'detached', timeout: 2000 });

    // 8. Vérifier la vue mobile (375x812)
    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(150);
    const debordementMobile = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    assert.equal(debordementMobile, false, 'Débordement horizontal détecté sur mobile');

    await page.click('.menu-btn');
    await page.waitForSelector('.sidebar.open');
    await page.keyboard.press('Escape');
    await page.waitForSelector('.sidebar.open', { state: 'detached', timeout: 2000 });

    assert.equal(erreursPage.length, 0, `Erreurs non interceptées : ${erreursPage.join('; ')}`);
    assert.equal(erreursConsole.length, 0, `Erreurs console : ${erreursConsole.join('; ')}`);

    console.log('[E2E] Tous les tests (chargement 2 étapes, double pagination, modales, mobile) ONT RÉUSSI.');
  } finally {
    await navigateur.close();
    serveur.close();
  }
}

executerTestsE2E().catch((erreur) => {
  console.error('[E2E ÉCHOUÉ]', erreur);
  process.exit(1);
});
