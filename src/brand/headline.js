// Draws a page headline with the brand kit at build time.
// The kit writes per-element animation values as style attributes. The site's
// content security policy forbids inline styles, so they are moved into
// class rules that the page serves from a stylesheet.
import kit from './kit/headlines.cjs';

const STYLE = /(?: class="([^"]*)")? style="([^"]*)"/g;

export function headline(title, focus, options) {
  const rules = new Map();
  const html = kit.headline(title, focus, options).replace(STYLE, (_, cls, decl) => {
    if (!rules.has(decl)) rules.set(decl, `jz-v${rules.size}`);
    return ` class="${cls ? `${cls} ` : ''}${rules.get(decl)}"`;
  });
  if (html.includes(' style=')) throw new Error('headline: a style attribute was left in the markup');
  const css = [...rules].map(([decl, name]) => `.${name}{${decl}}`).join('\n');
  return { html, css };
}

// A headline that does not move, for article pages. It needs no extra stylesheet.
export function stillHeadline(title, focus) {
  const html = kit.headline(title, focus, { live: false });
  if (html.includes(' style=')) throw new Error('stillHeadline: a style attribute was left in the markup');
  return html;
}

// One building on its own. mode: map, run or result.
export function tower(mode, width, height) {
  const html = kit.tower(mode, width, height);
  if (html.includes(' style=')) throw new Error('tower: a style attribute was left in the markup');
  return html;
}

export const home = headline('AI that fits the work, and proves it.', ['work', 'proves', 'fits'], {
  steps: [
    ['Find the steps', 'that suit AI.'],
    ['AI takes those steps.', 'A person still decides.'],
    ['Time the same process', 'again, and show the gap.'],
  ],
});
