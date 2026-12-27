import { getCollection } from 'astro:content';

// Drafts show while working locally and never in the published site.
export async function publishedArticles() {
  const all = await getCollection('articles', ({ data }) => (import.meta.env.PROD ? !data.draft : true));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const day = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
