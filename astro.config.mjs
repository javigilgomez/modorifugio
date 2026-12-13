// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://modorifugio.it',
  trailingSlash: 'always',
  redirects: { '/indispensabili/filtri-acqua/': '/indispensabili/filtri-acqua-emergenza/' },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/stampa/') && !page.includes('/og/'),
      i18n: { defaultLocale: 'it', locales: { it: 'it-IT' } },
    }),
  ],
  image: { responsiveStyles: true },
  build: { inlineStylesheets: 'auto' },
});
