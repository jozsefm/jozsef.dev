// Makes the PDFs of the example case studies: `npm run pdf`.
//
// Builds the site into a temporary folder with one extra page per language
// (src/print/case-studies.astro), prints that page with Chromium, and writes
// the PDFs to public/, from where the site serves them. They are kept in the
// repository, because neither Cloudflare nor GitHub needs a browser that way.
//
// Needs Playwright with Chromium, which is not one of the site's packages:
//   npm install --no-save playwright && npx playwright install chromium
import { spawnSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fingerprint, pdfs, root } from './pdf-sources.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const out = mkdtempSync(join(tmpdir(), 'jozsef-pdf-'));
const types = { '.html': 'text/html', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg' };

try {
  const astro = fileURLToPath(new URL('../node_modules/astro/bin/astro.mjs', import.meta.url));
  const built = spawnSync(process.execPath, [astro, 'build', '--outDir', out], { cwd: root, env: { ...process.env, PRINT: '1' }, stdio: ['ignore', 'ignore', 'inherit'] });
  if (built.status !== 0) throw new Error('pdf: the build failed');

  const server = createServer((req, res) => {
    let file = join(out, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  });
  await new Promise((ready) => server.listen(0, '127.0.0.1', ready));

  const browser = await chromium.launch();
  for (const [locale, file] of Object.entries(pdfs)) {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}/print/${locale}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const target = join(root, 'public', file);
    mkdirSync(dirname(target), { recursive: true });
    await page.pdf({ path: target, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
    console.log(`${file}: ${Math.round(readFileSync(target).length / 1024)} kB`);
  }
  await browser.close();
  server.close();
  writeFileSync(new URL('./pdf-sources.json', import.meta.url), `${JSON.stringify(fingerprint(), null, 2)}\n`);
} finally {
  rmSync(out, { recursive: true, force: true });
}
