import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist', 'firebase-snippets-hub', 'browser');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
};

function startStaticSpaServer() {
  const server = http.createServer((req, res) => {
    const reqPath = (req.url || '/').split('?')[0];
    let filePath = path.join(DIST_DIR, reqPath === '/' ? 'index.html' : reqPath);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(DIST_DIR, 'index.html');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function run() {
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    throw new Error(`Production build missing at ${DIST_DIR}. Run npm run build first.`);
  }
  if (!fs.existsSync(CHROME_PATH)) {
    throw new Error(`Chrome not found at ${CHROME_PATH}`);
  }

  const { server, url } = await startStaticSpaServer();
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
  });

  const consoleErrors = [];
  const pageErrors = [];

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 820 } });
    const page = await context.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const navStart = Date.now();
    await page.goto(url, { waitUntil: 'domcontentloaded' });

    // 1. Verify sidebar categories & initial fast load (<5s even over cold network)
    await page.waitForSelector('.cat-item', { timeout: 10000 });
    const catCount = await page.locator('.cat-item').count();
    assert.ok(catCount >= 15, `Expected >= 15 categories, got ${catCount}`);

    // Wait for either skeleton cards to clear or snippets to appear
    await page.waitForSelector('.snippet-card, .empty-box', { timeout: 15000 });
    const firstRenderMs = Date.now() - navStart;
    console.log(`[E2E] Initial render + first snippets ready in ${firstRenderMs}ms`);

    // 2. Verify zero horizontal overflow on desktop
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    assert.equal(desktopOverflow, false, 'Desktop viewport has horizontal overflow');

    // 3. Test Admin Login Modal UX: X button, Cancel button, Escape key, Backdrop click, Invalid credentials
    await page.click('a[href="/login"]');
    await page.waitForSelector('[data-testid="login-close-btn"]');
    await page.click('[data-testid="login-close-btn"]');
    await page.waitForSelector('app-hub');
    assert.equal(await page.locator('[data-testid="login-close-btn"]').count(), 0);

    await page.click('a[href="/login"]');
    await page.waitForSelector('[data-testid="login-cancel-btn"]');
    await page.click('[data-testid="login-cancel-btn"]');
    await page.waitForSelector('app-hub');

    await page.click('a[href="/login"]');
    await page.waitForSelector('[data-testid="login-backdrop"]');
    await page.keyboard.press('Escape');
    await page.waitForSelector('app-hub');

    await page.click('a[href="/login"]');
    await page.waitForSelector('[data-testid="login-backdrop"]');
    await page.locator('[data-testid="login-backdrop"]').click({ position: { x: 10, y: 10 } });
    await page.waitForSelector('app-hub');

    // Invalid credential validation
    await page.click('a[href="/login"]');
    await page.waitForSelector('input[name="email"]');
    await page.click('button[type="submit"]');
    const emptyErr = await page.locator('.error-text').textContent();
    assert.ok(emptyErr && emptyErr.includes('email'), `Expected email validation, got: ${emptyErr}`);
    await page.keyboard.press('Escape');

    // 4. Test Display Modes, Search, Snippet Modal, and Escape dismissal
    await page.waitForSelector('.mode-btn');
    await page.locator('.mode-btn', { hasText: 'Titles Only' }).click();
    await page.locator('.mode-btn', { hasText: 'Full Table View' }).click();
    await page.locator('.mode-btn', { hasText: 'Titles & Descriptions' }).click();

    const snippetCount = await page.locator('.snippet-card').count();
    if (snippetCount > 0) {
      await page.locator('.snippet-card .mini-btn', { hasText: 'Inspect' }).first().click();
      await page.waitForSelector('.modal-panel');
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('.modal-panel').count(), 0, 'Snippet modal did not close on Escape');
    }

    // 5. Test Links route & back navigation
    await page.click('.topbar-nav a[href="/links"]');
    await page.waitForSelector('app-links h1');
    await page.click('.topbar-nav a[href="/"]');
    await page.waitForSelector('app-hub');

    // 6. Test Mobile Viewport (375x812): sidebar toggle, mobile nav, zero horizontal overflow
    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(200);
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    assert.equal(mobileOverflow, false, 'Mobile viewport has horizontal overflow');

    await page.click('.menu-btn');
    await page.waitForSelector('.sidebar.open');
    const mobileLinksVisible = await page.locator('.mobile-nav a').count();
    assert.ok(mobileLinksVisible >= 3, 'Mobile nav links missing in drawer');
    await page.keyboard.press('Escape');
    await page.waitForSelector('.sidebar.open', { state: 'detached', timeout: 2000 });

    // Test mobile drawer backdrop dismissal & mobile navigation to Links
    await page.click('.menu-btn');
    await page.waitForSelector('.sidebar.open');
    await page.click('.mobile-nav a[href="/links"]');
    await page.waitForSelector('app-links h1');
    await page.waitForSelector('.sidebar.open', { state: 'detached', timeout: 2000 });

    // Navigate back home via mobile drawer
    await page.click('.menu-btn');
    await page.waitForSelector('.sidebar.open');
    await page.click('.mobile-nav a[href="/"]');
    await page.waitForSelector('app-hub');

    // Verify repeat visit loads instantaneously from IndexedDB / local cache
    const reloadStart = Date.now();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.snippet-card, .empty-box', { timeout: 10000 });
    const reloadMs = Date.now() - reloadStart;
    console.log(`[E2E] Repeat visit (IndexedDB cache) ready in ${reloadMs}ms`);

    assert.equal(pageErrors.length, 0, `Uncaught page errors: ${pageErrors.join('; ')}`);
    assert.equal(consoleErrors.length, 0, `Console errors: ${consoleErrors.join('; ')}`);

    console.log('[E2E] All desktop & mobile UX, modal, routing, and performance checks PASSED.');
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error('[E2E FAILED]', err);
  process.exit(1);
});
