import rss from '@astrojs/rss';
import { publishedArticles } from '../articles.js';
import { site } from '../site.js';

export async function GET(context) {
  const articles = await publishedArticles();
  return rss({
    title: site.name,
    description: site.lead,
    site: context.site,
    items: articles
      .filter((a) => !a.data.draft)
      .map((a) => ({ title: a.data.title, description: a.data.description, pubDate: a.data.date, link: `/articles/${a.id}` })),
  });
}
