import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// "npm run build:concept" makes the version that lives inside Zenith Dubai's website: plain files, no server of its own.
const concept = process.env.PUBLIC_CONCEPT === 'true';

const host = process.env.PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  || 'http://localhost:4321';

const privatePages = /\/(bag|checkout|order|wishlist|account)\/?$/;

/** The shop's own server: orders, the return from PayPal, letters and the mailing list. */
const desk = {
  name: 'ophrys-desk',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      for (const route of ['checkout', 'paid', 'enquiry', 'newsletter']) injectRoute({ pattern: `/api/${route}`, entrypoint: new URL(`./src/api/${route}.ts`, import.meta.url), prerender: false });
    },
  },
};

export default defineConfig({
  output: 'static',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  ...(concept
    ? { site: 'https://zenithdubaicv.com', base: '/showcase/ophrys', trailingSlash: 'always', outDir: './dist-concept', integrations: [preact()], build: { assets: 'assets' } }
    : { site: host, adapter: vercel(), integrations: [preact(), desk, sitemap({ filter: (page) => !privatePages.test(page) })] }),
});
