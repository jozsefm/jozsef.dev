// Draws page headlines with the brand kit at build time.
//
// Every screen gets the same picture: each word is a block, the focus words
// carry a building, thin lines run from the other words into the buildings and
// thick lines join the buildings. Only the arrangement changes with the width.
//
// The kit writes per-element animation values as style attributes. The site's
// content security policy forbids inline styles, so they are moved into class
// rules that the page serves from a stylesheet.
import kit from './kit/headlines.cjs';

const STYLE = /(?: class="([^"]*)")? style="([^"]*)"/g;
const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function withoutStyleAttributes(html) {
  const rules = new Map();
  const out = html.replace(STYLE, (_, cls, decl) => {
    if (!rules.has(decl)) rules.set(decl, `jz-v${rules.size}`);
    return ` class="${cls ? `${cls} ` : ''}${rules.get(decl)}"`;
  });
  if (out.includes(' style=')) throw new Error('headline: a style attribute was left in the markup');
  const css = [...rules].map(([decl, name]) => `.${name}{${decl}}`).join('\n');
  return { html: out, css };
}

// The sentence once for screen readers, then one drawing per range of widths.
const assemble = (title, drawings) =>
  `<span class="sr-only">${escape(title)}</span>` + drawings.map(([show, svg]) => `<span class="${show}" aria-hidden="true">${svg}</span>`).join('');

// The homepage headline, which moves.
//   from 1200px: one row, with the labels, the saved time and a caption under each building
//   600 to 1199px: the same row without the small labels, which would be too small to read
//   under 600px: one building to a row, stepping down the page
export function homeHeadline(title, focus, steps) {
  const base = { live: true, vars: true };
  return withoutStyleAttributes(
    assemble(title, [
      ['hidden story:block', kit.scene(title, focus, { ...base, fit: true, width: 1280, story: true, steps })],
      ['hidden sm:block story:hidden', kit.scene(title, focus, { ...base, fit: true, width: 1280 })],
      ['block sm:hidden', kit.scene(title, focus, { ...base, width: 342, size: 40, min: 22 })],
    ]),
  );
}

// An article's headline, which does not move. A title too long to draw with
// buildings is set as highlighted words, as the kit does for article images.
export function articleHeadline(title, focus) {
  const draw = (options) => {
    try {
      return kit.scene(title, focus, { vars: true, ...options });
    } catch {
      return kit.scene(title, focus, { vars: true, ...options, plain: true, min: 12 });
    }
  };
  const { html, css } = withoutStyleAttributes(
    assemble(title, [
      ['hidden sm:block', draw({ width: 1280, size: 96, min: 48 })],
      ['block sm:hidden', draw({ width: 342, size: 40, min: 24 })],
    ]),
  );
  if (css) throw new Error('articleHeadline: a still drawing carried animation values');
  return html;
}

// A small still drawing of an article's title, for the cards on the homepage.
export function cardHeadline(title, focus) {
  const options = { width: 1072, size: 92, height: 440, min: 60, vars: true };
  let svg;
  try {
    svg = kit.scene(title, focus, options);
  } catch {
    svg = kit.scene(title, focus, { ...options, plain: true, min: 12 });
  }
  const { html, css } = withoutStyleAttributes(svg);
  if (css) throw new Error('cardHeadline: a still drawing carried animation values');
  return html;
}

// One building on its own. mode: map, run or result.
export function tower(mode, width, height) {
  const html = kit.tower(mode, width, height);
  if (html.includes(' style=')) throw new Error('tower: a style attribute was left in the markup');
  return html;
}

export const home = homeHeadline('AI that fits the work, and proves it.', ['work', 'proves', 'fits'], [
  ['Find the steps', 'that suit AI.'],
  ['AI takes those steps.', 'A person still decides.'],
  ['Time the same process', 'again, and show the gap.'],
]);
