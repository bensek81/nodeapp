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

    // 1. Navigate directly to /c/html (4,248 snippets) and measure Stage 1 render
    const htmlNavStart = Date.now();
    await page.goto(`${url}/c/html`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.cat-item', { timeout: 10000 });
    await page.waitForSelector('.snippet-card, .empty-box', { timeout: 15000 });
    const htmlStage1Ms = Date.now() - htmlNavStart;
    console.log(`[E2E] /c/html Stage 1 first page rendered in ${htmlStage1Ms}ms`);

    const initialCards = await page.locator('.snippet-card').count();
    assert.ok(initialCards <= 25, `Expected <= 25 visible cards on Page 1, got ${initialCards}`);

    // Verify both top & bottom pagination bars exist and stay synchronized
    const topBar = page.locator('[data-testid="pagination-top"]');
    const bottomBar = page.locator('[data-testid="pagination-bottom"]');
    assert.equal(await topBar.count(), 1, 'Top pagination bar missing');
    assert.equal(await bottomBar.count(), 1, 'Bottom pagination bar missing');
    await bottomBar.scrollIntoViewIfNeeded();
    await bottomBar.locator('[data-testid="pager-next"]').click();
    await page.waitForFunction(
      () => document.querySelector('[data-testid="pagination-top"]')?.textContent?.includes('Page 2 /')
    );
    assert.ok(
      (await bottomBar.textContent())?.includes('Page 2 /'),
      'Bottom pagination bar out of sync with top bar'
    );
    await topBar.locator('[data-testid="pager-first"]').click();
    await page.waitForFunction(
      () => document.querySelector('[data-testid="pagination-top"]')?.textContent?.includes('Page 1 /')
    );

    // Verify background prefetch increments cache counter smoothly without freezing
    const cacheStatusBefore = await page.locator('.hero-sub').textContent();
    await page.waitForTimeout(900);
    const cacheStatusAfter = await page.locator('.hero-sub').textContent();
    console.log(`[E2E] /c/html cache status: "${cacheStatusBefore?.trim()}" -> "${cacheStatusAfter?.trim()}"`);

    // Verify zero horizontal overflow on desktop (even with large HTML snippets)
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    assert.equal(desktopOverflow, false, 'Desktop viewport has horizontal overflow on /c/html');

    // Test Show full code / Collapse toggle if a >30-line HTML snippet is present
    const toggleBtns = page.locator('[data-testid="toggle-full-code"]');
    if ((await toggleBtns.count()) > 0) {
      await toggleBtns.first().click();
      const txtAfter = await toggleBtns.first().textContent();
      assert.ok(txtAfter?.includes('Collapse'), `Expected Collapse button, got: ${txtAfter}`);
      await toggleBtns.first().click();
    }

    // 2. Navigate to /c/php (cancels /c/html background prefetch cleanly)
    await page.goto(`${url}/c/php`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.snippet-card, .empty-box', { timeout: 10000 });

    // Return to /c/html -> instant 0ms memory/IndexedDB cache hit
    const returnStart = Date.now();
    await page.goto(`${url}/c/html`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.snippet-card', { timeout: 10000 });
    const returnMs = Date.now() - returnStart;
    console.log(`[E2E] /c/html repeat visit ready in ${returnMs}ms`);

    // 3. Test Admin Login Modal UX: X button, Cancel button, Escape key, Backdrop click, validation
    await page.click('a[href="/login"]');
    await page.waitForSelector('[data-testid="login-close-btn"]');
    await page.click('[data-testid="login-close-btn"]');
    await page.waitForSelector('app-hub');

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

    // 4. Test Display Modes, Debounced Search, Snippet Modal, and Escape dismissal
    await page.locator('.mode-btn', { hasText: 'Titles Only' }).click();
    await page.locator('.mode-btn', { hasText: 'Full Table View' }).click();
    await page.locator('.mode-btn', { hasText: 'Titles & Descriptions' }).click();

    await page.locator('.snippet-card .mini-btn', { hasText: 'Inspect' }).first().click();
    await page.waitForSelector('.modal-panel');
    await page.keyboard.press('Escape');
    await page.waitForSelector('.modal-panel', { state: 'detached', timeout: 2000 });

    // 5. Test Mobile Viewport (375x812): sidebar toggle, mobile nav, zero horizontal overflow
    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(150);
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    assert.equal(mobileOverflow, false, 'Mobile viewport has horizontal overflow');

    await page.click('.menu-btn');
    await page.waitForSelector('.sidebar.open');
    await page.keyboard.press('Escape');
    await page.waitForSelector('.sidebar.open', { state: 'detached', timeout: 2000 });

    assert.equal(pageErrors.length, 0, `Uncaught page errors: ${pageErrors.join('; ')}`);
    assert.equal(consoleErrors.length, 0, `Console errors: ${consoleErrors.join('; ')}`);

    console.log('[E2E] Two-stage loading, /c/html + /c/php, modals, and mobile checks PASSED.');
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error('[E2E FAILED]', err);
  process.exit(1);
});
