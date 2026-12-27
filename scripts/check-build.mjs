// Checks on the built site that the type check cannot see. Run after `npm run build`.
import { readFileSync, readdirSync } from 'node:fs';

const fail = (msg) => {
  console.error(`check-build: ${msg}`);
  process.exitCode = 1;
};
const read = (p) => readFileSync(new URL(`../dist/${p}`, import.meta.url), 'utf8');

const pages = readdirSync(new URL('../dist/', import.meta.url), { recursive: true }).filter((f) => f.endsWith('.html'));
for (const page of pages) {
  const html = read(page);
  // The content security policy allows neither of these.
  if (/\sstyle="/.test(html)) fail(`${page} has a style attribute`);
  if (/<style[\s>]/.test(html)) fail(`${page} has an inline style element`);
  if (/<script(?![^>]*\ssrc=)/.test(html)) fail(`${page} has an inline script`);
  if (/https?:\/\/(?!jozsef\.dev)[^"']+\.(css|js|woff2?)/.test(html)) fail(`${page} loads a file from another origin`);
}

// The homepage drawing only moves if the animation timing survives minification.
const css = readdirSync(new URL('../dist/_astro/', import.meta.url)).filter((f) => f.endsWith('.css')).map((f) => read(`_astro/${f}`)).join('');
if (!/animation(-duration)?:\s*14s/.test(css)) fail('the animation timing of the homepage drawing is missing from the stylesheet');
if (!/--k:/.test(read('home-motion.css'))) fail('home-motion.css has no animation values');
if (!read('_headers').includes('Content-Security-Policy')) fail('_headers has no content security policy');

if (!process.exitCode) console.log(`check-build: ${pages.length} pages pass`);
