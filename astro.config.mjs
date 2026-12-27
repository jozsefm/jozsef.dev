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
});
