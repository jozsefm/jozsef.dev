// Checks on the built site that the type check cannot see. Run after `npm run build`.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fingerprint, pdfs } from './pdf-sources.mjs';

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
// Every language has its own homepage, drawing and not-found page.
const languages = { en: '', hu: 'hu/' };
for (const [lang, at] of Object.entries(languages)) {
  if (!/--k:/.test(read(`${at}home-motion.css`))) fail(`${at}home-motion.css has no animation values`);
  const home = read(`${at}index.html`);
  if (!home.includes(`<html lang="${lang}"`)) fail(`${at}index.html is not marked as ${lang}`);
  if (!home.includes(`href="/${at}home-motion.css"`)) fail(`${at}index.html does not load its own drawing values`);
  for (const other of Object.keys(languages)) if (!home.includes(`hreflang="${other}"`)) fail(`${at}index.html does not point to its ${other} version`);
  if (!read(`${at}404.html`).includes(`<html lang="${lang}"`)) fail(`${at}404.html is not marked as ${lang}`);
}
// Scroll motion may only hide a part while public/motion.js is running: every
// such rule has to sit behind the "motion" class that the script sets.
if (!read('index.html').includes('src="/motion.js"')) fail('the homepage does not load motion.js');
if (/\[data-reveal\]:not\(\.is-in\)/.test(css.replace(/html\.motion \[data-reveal\]:not\(\.is-in\)/g, ''))) fail('a waiting state does not depend on the motion class');
// Every link in an article's table of contents leads to a heading that exists.
for (const page of pages) {
  const html = read(page);
  for (const [, id] of html.matchAll(/data-section="([^"]+)"/g)) if (!html.includes(`<h2 id="${id}"`)) fail(`${page} has no section "${id}"`);
}
// The PDF of the case studies is there in each language, is linked, and has the text of today's pages.
const printed = JSON.parse(readFileSync(new URL('./pdf-sources.json', import.meta.url), 'utf8'));
for (const [lang, now] of Object.entries(fingerprint())) {
  if (!existsSync(new URL(`../dist/${pdfs[lang]}`, import.meta.url))) fail(`${pdfs[lang]} is missing`);
  if (!read(`${languages[lang]}index.html`).includes(`href="/${pdfs[lang]}"`)) fail(`the ${lang} homepage does not link to ${pdfs[lang]}`);
  if (printed[lang] !== now) fail(`the ${lang} case studies changed after their PDF was made: run "npm run pdf"`);
}
// The page the PDF is printed from is not published, and no figure is left out of the text.
for (const page of pages) {
  if (page.startsWith('print')) fail(`${page} must not be published`);
  if (/\{\{\w+\}\}/.test(read(page))) fail(`${page} shows the mark of an infographic instead of the infographic`);
}
// The blend between pages, and the header that stays still during it.
if (!/@view-transition\s*{\s*navigation:\s*auto/.test(css)) fail('the stylesheet does not turn on the transition between pages');
if (!/view-transition-name:\s*site-header/.test(css)) fail('the header is not kept still during a page change');
if (!read('_headers').includes('/speculation-rules.json') || !JSON.parse(read('speculation-rules.json')).prefetch) fail('the rules for fetching pages early are missing');
if (!read('_headers').includes('Content-Security-Policy')) fail('_headers has no content security policy');

if (!process.exitCode) console.log(`check-build: ${pages.length} pages pass`);
