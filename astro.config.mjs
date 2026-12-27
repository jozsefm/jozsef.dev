import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jozsef.dev',
  output: 'static',
  trailingSlash: 'never',
  build: {
    // The content security policy in public/_headers allows no inline styles.
    inlineStylesheets: 'never',
  },
  integrations: [sitemap()],
  vite: {
    build: {
      // The default minifier rewrites the brand kit's `animation: 14s ...`
      // shorthand, which names no keyframes, to `animation: none`. That
      // drops the timing and the homepage drawing stops moving.
      cssMinify: 'esbuild',
    },
  },
});
