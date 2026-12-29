// The site's languages. Routing is Astro's own (the `i18n` block in
// astro.config.mjs): English at the root, every other language under its code.
// To add a language: add its code there and here, and write its file here.
import en from './en.ts';
import hu from './hu.ts';

export const defaultLocale = 'en';
export const locales = ['en', 'hu'] as const;
export type Locale = (typeof locales)[number];
export type Copy = typeof en;

// A line may not break at a hyphen inside a word: "AI-t" and "pipeline-ban"
// stay whole. An invisible word joiner after the hyphen does that. The words
// the brand kit draws are left alone, because the kit measures every character.
// Addresses keep their hyphens too.
const DRAWN = new Set(['slogan', 'focus', 'story', 'labels', 'lang', 'dates', 'openGraph', 'file', 'url']);
const JOINER = '\u2060';
export function unbroken<T>(value: T): T {
  if (typeof value === 'string') return value.replace(/(?<=[\p{L}\p{N}%])-(?=\p{L})/gu, `-${JOINER}`) as T;
  if (Array.isArray(value)) return value.map(unbroken) as T;
  if (value && typeof value === 'object' && !(value instanceof Date)) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, DRAWN.has(k) ? v : unbroken(v)])) as T;
  return value;
}
// For text outside the page, such as a description for search engines.
export const plain = (text: string) => text.replaceAll(JOINER, '');

const copy: Record<Locale, Copy> = { en: unbroken(en), hu: unbroken(hu) };

// Astro.currentLocale, or the page's `locale` parameter, as a known language.
export const toLocale = (value?: string): Locale => (locales as readonly string[]).includes(value ?? '') ? (value as Locale) : defaultLocale;

export const useCopy = (locale?: string): Copy => copy[toLocale(locale)];

// For getStaticPaths of a page in src/pages/[...locale]: one page per language.
export const localePaths = () => locales.map((locale) => ({ params: { locale: locale === defaultLocale ? undefined : locale } }));

export const day = (d: Date, locale?: string) =>
  d.toLocaleDateString(useCopy(locale).dates, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
