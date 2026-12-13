import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const axeSource = await fs.readFile(axePath, 'utf8');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PREVIEW_PORT = 4325;
const BASE_URL = `http://127.0.0.1:${PREVIEW_PORT}`;
const DIST_DIR = path.resolve('dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const ROUTES = [
  '/',
  '/about',
  '/books',
  '/books/1600-mega-joules',
  '/journal',
  '/journal/essay-placeholder-01',
  '/poems',
  '/studio',
  '/404',
];

async function startPreviewServer() {
  const server = http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url || '/', BASE_URL);
    let relPath = decodeURIComponent(reqUrl.pathname);
    if (relPath === '/404') relPath = '/404.html';
    const candidates = [
      path.join(DIST_DIR, relPath),
      path.join(DIST_DIR, relPath, 'index.html'),
      path.join(DIST_DIR, `${relPath}.html`),
    ];
    for (const filePath of candidates) {
      try {
        const stat = await fs.stat(filePath);
        if (stat.isFile()) {
          const ext = path.extname(filePath);
          const data = await fs.readFile(filePath);
          const status = filePath.endsWith('404.html') ? 404 : 200;
          res.writeHead(status, {
            'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
            'Cache-Control':
              ext === '.woff2' || ext === '.js' || ext === '.css'
                ? 'public, max-age=31536000'
                : 'no-cache',
          });
          res.end(data);
          return;
        }
      } catch {}
    }
    const fallback404 = await fs.readFile(path.join(DIST_DIR, '404.html'));
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fallback404);
  });

  await new Promise((resolve) => server.listen(PREVIEW_PORT, '127.0.0.1', resolve));
  return server;
}

const server = await startPreviewServer();
console.log(`Preview server ready at ${BASE_URL}`);

let hasFailures = false;

try {
  // Part A: Playwright + axe-core + contrast + 320px + keyboard + 4-placement email + WebGL guards
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox'],
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: 'dark',
  });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`${page.url()}: ${msg.text()}`);
  });
  page.on('pageerror', (err) => consoleErrors.push(`${page.url()}: ${err.message}`));

  for (const theme of ['dark', 'light']) {
    console.log(`\n=== AXE + CONTRAST + OVERFLOW SWEEP (${theme.toUpperCase()}) ===`);
    for (const route of ROUTES) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
      await page.evaluate((t) => {
        document.documentElement.setAttribute('data-theme', t);
      }, theme);
      await page.waitForTimeout(380);

      await page.addScriptTag({ content: axeSource });
      const axeResults = await page.evaluate(async () => {
        return await window.axe.run(document, {
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'],
          },
        });
      });

      if (axeResults.violations.length > 0) {
        hasFailures = true;
        console.log(`FAIL [axe ${theme}] ${route}:`);
        for (const v of axeResults.violations) {
          console.log(
            `  - ${v.id} (${v.impact}): ${v.help} -> ${v.nodes.map((n) => n.target.join(' ')).join('; ')}`
          );
        }
      } else {
        console.log(
          `PASS [axe ${theme}] ${route}: 0 violations (${axeResults.passes.length} rules passed)`
        );
      }

      await page.setViewportSize({ width: 320, height: 640 });
      await page.waitForTimeout(100);
      const overflow320 = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      if (overflow320.scrollWidth > overflow320.innerWidth) {
        hasFailures = true;
        console.log(
          `FAIL [320px overflow] ${route}: scrollWidth=${overflow320.scrollWidth} > ${overflow320.innerWidth}`
        );
      }
    }
  }

  console.log('\n=== KEYBOARD WALKTHROUGH ===');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  const firstFocused = await page.evaluate(() => document.activeElement?.className || '');
  console.log(`First Tab focused: "${firstFocused}"`);
  if (!firstFocused.includes('skip-link')) {
    hasFailures = true;
    console.log('FAIL: First Tab did not focus skip-link');
  }

  await page.goto(`${BASE_URL}/poems`, { waitUntil: 'networkidle' });
  await page.locator('#poems-wheel').focus();
  await page.keyboard.press('ArrowRight');
  const hubThemeAfterArrow = await page.locator('#poems-hub-theme').textContent();
  await page.keyboard.press('Enter');
  const overlayVisible = await page.locator('#poem-reader-overlay').isVisible();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  const overlayClosed = !(await page.locator('#poem-reader-overlay').isVisible());
  console.log(
    `Poems keyboard: ArrowRight -> "${hubThemeAfterArrow?.trim()}", Enter opens=${overlayVisible}, Escape closes=${overlayClosed}`
  );
  if (hubThemeAfterArrow?.trim() !== 'Thought' || !overlayVisible || !overlayClosed) {
    hasFailures = true;
  }

  console.log('\n=== FOUR-PLACEMENT EMAIL CAPTURE ===');
  const emailChecks = [
    {
      url: '/',
      formSel: '#lighthouse [data-newsletter-form]',
      statusSel: '#lighthouse [data-newsletter-status]',
    },
    {
      url: '/books/1600-mega-joules',
      formSel: 'main [data-newsletter-form]',
      statusSel: 'main [data-newsletter-status]',
    },
    {
      url: '/journal/essay-placeholder-01',
      formSel: 'main [data-newsletter-form]',
      statusSel: 'main [data-newsletter-status]',
    },
    {
      url: '/',
      formSel: '[data-footer-newsletter]',
      statusSel: '[data-footer-status]',
    },
  ];
  for (const check of emailChecks) {
    await page.goto(`${BASE_URL}${check.url}`, { waitUntil: 'networkidle' });
    await page.locator(`${check.formSel} input[type="email"]`).fill('audit@example.com');
    await page.locator(`${check.formSel} button[type="submit"]`).click();
    await page.waitForTimeout(100);
    const statusText = (await page.locator(check.statusSel).textContent())?.trim() ?? '';
    const ok = statusText.includes('reserved');
    console.log(`${ok ? 'PASS' : 'FAIL'} [${check.url} -> ${check.formSel}]: ${statusText}`);
    if (!ok) hasFailures = true;
  }

  console.log('\n=== WEBGL FALLBACKS (REAL CHROME) ===');
  const rmCtx = await browser.newContext({ reducedMotion: 'reduce' });
  const rmPage = await rmCtx.newPage();
  await rmPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  await rmPage.waitForTimeout(400);
  const rmStatus = await rmPage.locator('#hero-webgl-mount').getAttribute('data-webgl-status');
  const rmCanvasCount = await rmPage.locator('canvas.hero__webgl-canvas').count();
  console.log(`Reduced Motion: status="${rmStatus}", canvasCount=${rmCanvasCount}`);
  if (rmStatus !== 'disabled-reduced-motion' || rmCanvasCount !== 0) hasFailures = true;
  await rmCtx.close();

  const sdCtx = await browser.newContext();
  await sdCtx.addInitScript(() => {
    Object.defineProperty(navigator, 'connection', {
      value: { saveData: true },
      configurable: true,
    });
  });
  const sdPage = await sdCtx.newPage();
  await sdPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  await sdPage.waitForTimeout(400);
  const sdStatus = await sdPage.locator('#hero-webgl-mount').getAttribute('data-webgl-status');
  const sdCanvasCount = await sdPage.locator('canvas.hero__webgl-canvas').count();
  console.log(`Save-Data: status="${sdStatus}", canvasCount=${sdCanvasCount}`);
  if (sdStatus !== 'disabled-save-data' || sdCanvasCount !== 0) hasFailures = true;
  await sdCtx.close();

  // Ignore expected 404 console error only for /404 route check; assert 0 JS errors
  const realErrors = consoleErrors.filter((e) => !e.includes('/404: Failed to load resource'));
  console.log(`\nConsole/Page JS errors observed: ${realErrors.length}`);
  if (realErrors.length > 0) {
    hasFailures = true;
    realErrors.forEach((e) => console.log('  ERROR:', e));
  }

  await context.close();
  await browser.close();
} finally {
  server.closeAllConnections?.();
  server.close();
}

if (hasFailures) {
  process.exitCode = 1;
}
