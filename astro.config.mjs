import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { existsSync, renameSync, rmdirSync } from 'node:fs';

const languages = ['en', 'hu'];

// Cloudflare answers a missing address with the nearest 404.html above it, so
// each language needs its own at /hu/404.html. Astro writes only the root one
// under that name, and the others as /hu/404/index.html: this moves them.
const localNotFoundPages = {
  name: 'local-not-found-pages',
  hooks: {
    'astro:build:done': ({ dir }) => {
      for (const code of languages) {
        const folder = new URL(`${code}/404/`, dir);
        if (!existsSync(new URL('index.html', folder))) continue;
        renameSync(new URL('index.html', folder), new URL(`${code}/404.html`, dir));
        rmdirSync(folder);
      }
    },
  },
};

export default defineConfig({
  site: 'https://jozsef.dev',
  output: 'static',
  trailingSlash: 'never',
  build: {
    // The content security policy in public/_headers allows no inline styles.
    inlineStylesheets: 'never',
  },
  // English is served at the root and Hungarian under /hu. The words of each
  // language are in src/i18n, and the pages in src/pages/[...locale].
  i18n: {
    locales: languages,
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  // The sitemap tells search engines which pages are the same in two languages.
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', hu: 'hu' } } }), localNotFoundPages],
  markdown: {
    // The highlighter colors code with style attributes, which the content
    // security policy forbids. Code blocks are set plain, in Geist Mono.
    syntaxHighlight: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
