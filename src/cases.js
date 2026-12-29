import { getCollection } from 'astro:content';
import { unbroken } from './i18n/index.ts';

// The example case studies of a language, in their order. The language is the
// folder and the address is the file name, as with the articles.
export async function casesOf(locale) {
  const entries = await getCollection('cases', ({ id }) => id.startsWith(`${locale}/`));
  return entries
    .map((c) => ({ ...c, slug: c.id.slice(locale.length + 1), data: locale === 'hu' ? unbroken(c.data) : c.data }))
    .sort((a, b) => a.data.order - b.data.order);
}

// The text of a case study in pieces: HTML, and the names of the infographics
// that stand between them. A line such as {{steps}} in the Markdown marks one.
/** @param {string} html @returns {{ figure?: string, html?: string }[]} */
export function piecesOf(html) {
  return html.split(/<p>\{\{(\w+)\}\}<\/p>/).map((part, i) => (i % 2 ? { figure: part } : { html: part }));
}

// The same text cut at its second-level headings, for the pages of the PDF.
/** @param {string} html @returns {string[]} */
export const sectionsOf = (html) => html.split(/(?=<h2)/).filter((s) => s.trim());
