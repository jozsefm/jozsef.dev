// Addresses of pages in each language, built with Astro's i18n helpers.
import { getRelativeLocaleUrl } from 'astro:i18n';
import { locales, type Locale } from './index.ts';

// path: the page's address without a language, such as '/articles' or '/#talk'.
export function localUrl(locale: Locale, path = '/') {
  const [page, hash] = path.split('#');
  const url = getRelativeLocaleUrl(locale, page).replace(/(.)\/$/, '$1');
  return hash ? `${url}#${hash}` : url;
}

// The address without its language: '/hu/articles' gives '/articles'.
export function routeOf(pathname: string) {
  const parts = pathname.split('/').filter(Boolean);
  if ((locales as readonly string[]).includes(parts[0])) parts.shift();
  return `/${parts.join('/')}`;
}
