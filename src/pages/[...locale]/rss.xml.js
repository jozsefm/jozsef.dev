import rss from '@astrojs/rss';
import { publishedArticles } from '../../articles.js';
import { localePaths, plain, toLocale, useCopy } from '../../i18n/index.ts';
import { localUrl } from '../../i18n/urls.ts';
import { site } from '../../site.js';

export const getStaticPaths = localePaths;

// One feed per language, with that language's articles.
export async function GET(context) {
  const locale = toLocale(context.params.locale);
  const copy = useCopy(locale);
  const articles = await publishedArticles(locale);
  return rss({
    title: site.name,
    description: plain(copy.site.lead),
    site: context.site,
    customData: `<language>${copy.lang}</language>`,
    items: articles
      .filter((a) => !a.data.draft)
      .map((a) => ({ title: a.data.title, description: a.data.description, pubDate: a.data.date, link: localUrl(locale, `/articles/${a.slug}`) })),
  });
}
