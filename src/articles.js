import { getCollection } from 'astro:content';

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

// The languages an article is written in.
export const languagesOf = async (slug) => (await all()).filter((a) => a.slug === slug).map((a) => a.locale);
