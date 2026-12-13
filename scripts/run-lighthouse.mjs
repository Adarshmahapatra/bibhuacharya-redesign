import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawn } from 'node:child_process';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PREVIEW_PORT = 4326;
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

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || '/', BASE_URL);
  let relPath = decodeURIComponent(reqUrl.pathname);
  if (relPath === '/404') relPath = '/404.html';
  for (const filePath of [
    path.join(DIST_DIR, relPath),
    path.join(DIST_DIR, relPath, 'index.html'),
    path.join(DIST_DIR, `${relPath}.html`),
  ]) {
    try {
      const stat = await fs.stat(filePath);
      if (stat.isFile()) {
        const ext = path.extname(filePath);
        const data = await fs.readFile(filePath);
        const compressible = ext === '.html' || ext === '.css' || ext === '.js' || ext === '.svg' || ext === '.xml';
        const acceptsGzip = (req.headers['accept-encoding'] || '').includes('gzip');
        const headers = {
          'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
          'Cache-Control':
            ext === '.woff2' || ext === '.js' || ext === '.css'
              ? 'public, max-age=31536000'
              : 'no-cache',
        };
        if (compressible && acceptsGzip) {
          headers['Content-Encoding'] = 'gzip';
          res.writeHead(filePath.endsWith('404.html') ? 404 : 200, headers);
          res.end(zlib.gzipSync(data));
        } else {
          res.writeHead(filePath.endsWith('404.html') ? 404 : 200, headers);
          res.end(data);
        }
        return;
      }
    } catch {}
  }
  const fallback404 = await fs.readFile(path.join(DIST_DIR, '404.html'));
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(fallback404);
});

await new Promise((resolve) => server.listen(PREVIEW_PORT, '127.0.0.1', resolve));

const lhBin = path.resolve('node_modules/lighthouse/cli/index.js');
const tmpDir = path.resolve('.tmp-lighthouse');
await fs.mkdir(tmpDir, { recursive: true });

try {
  for (const preset of ['desktop', 'mobile']) {
    const outFile = path.join(tmpDir, `lh-${preset}.json`);
    const args = [
      lhBin,
      `${BASE_URL}/`,
      '--output=json',
      `--output-path=${outFile}`,
      '--only-categories=performance,accessibility,best-practices,seo',
      '--quiet',
      `--chrome-flags=--headless=new --no-sandbox`,
    ];
    if (preset === 'desktop') args.push('--preset=desktop');

    const exitCode = await new Promise((resolve) => {
      const child = spawn(process.execPath, args, {
        env: { ...process.env, CHROME_PATH },
        stdio: 'inherit',
      });
      child.on('exit', (code) => resolve(code ?? 1));
    });
    if (exitCode !== 0) {
      console.error(`Lighthouse (${preset}) exited with code ${exitCode}`);
      process.exitCode = 1;
      continue;
    }

    const report = JSON.parse(await fs.readFile(outFile, 'utf8'));
    const cats = report.categories;
    const scores = {
      performance: Math.round((cats.performance.score ?? 0) * 100),
      accessibility: Math.round((cats.accessibility.score ?? 0) * 100),
      bestPractices: Math.round((cats['best-practices'].score ?? 0) * 100),
      seo: Math.round((cats.seo.score ?? 0) * 100),
    };
    console.log(`Lighthouse (${preset}):`, JSON.stringify(scores));

    for (const [catKey, catVal] of Object.entries(cats)) {
      if ((catVal.score ?? 0) < 1) {
        const failing = catVal.auditRefs
          .map((r) => report.audits[r.id])
          .filter((a) => a && a.score !== null && a.score < 0.9);
        for (const a of failing.slice(0, 6)) {
          console.log(`  [${catKey}] ${a.id} (${a.score}): ${a.title}${a.displayValue ? ' — ' + a.displayValue : ''}`);
        }
      }
    }
  }
} finally {
  await fs.rm(tmpDir, { recursive: true, force: true });
  server.closeAllConnections?.();
  server.close();
}
