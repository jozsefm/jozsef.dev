import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jozsef.dev',
  output: 'static',
  trailingSlash: 'never',
  build: {
    // The content security policy in public/_headers allows no inline styles.
    inlineStylesheets: 'never',
  },
  integrations: [sitemap()],
  markdown: {
    // The highlighter colors code with style attributes, which the content
    // security policy forbids. Code blocks are set plain, in Geist Mono.
    syntaxHighlight: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
