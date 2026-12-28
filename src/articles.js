import { getCollection } from 'astro:content';
import { defaultLocale } from './i18n/index.ts';

// An article's language is its folder: src/content/articles/en, /hu. The same
// file name in two folders is one article in two languages.
const split = (id) => {
  const at = id.indexOf('/');
  return { locale: id.slice(0, at), slug: id.slice(at + 1) };
};

// Drafts show while working locally and never in the published site.
async function all() {
  const entries = await getCollection('articles', ({ data }) => (import.meta.env.PROD ? !data.draft : true));
  return entries.map((a) => ({ ...a, ...split(a.id) })).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const publishedArticles = async (locale) => (await all()).filter((a) => a.locale === locale);

// What a language's pages list: its own articles, and those written only in
// the default language. Such an article keeps its own `locale`, so its link
// leads to the page in the language it is written in.
export async function listedArticles(locale) {
  const every = await all();
  const own = new Set(every.filter((a) => a.locale === locale).map((a) => a.slug));
  return every.filter((a) => a.locale === locale || (a.locale === defaultLocale && !own.has(a.slug)));
}

// Minutes to read an article, at 220 words a minute. Link addresses and table
// rules are not words.
export function minutesToRead(article) {
  const text = (article.body ?? '').replace(/\]\([^)]*\)/g, ']').replace(/[|\-:]{3,}/g, ' ');
  return Math.max(1, Math.round(text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length / 220));
}

// The languages an article is written in.
export const languagesOf = async (slug) => (await all()).filter((a) => a.slug === slug).map((a) => a.locale);
