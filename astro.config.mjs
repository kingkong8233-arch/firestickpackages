// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ---------------------------------------------------------------------------
// Rendering strategy (SEO-first):
//   * SSG (static site generation) is the default: every page is pre-rendered
//     to plain HTML at build time, so crawlers and users get full content
//     instantly with zero server work. This is the best default for SEO.
//   * SSR-ready: if a page ever needs per-request rendering (personalised
//     pricing, live availability, A/B tests), uncomment the Vercel adapter
//     below, switch `output` to 'server' (or 'hybrid' on Astro 4), and add
//     `export const prerender = false;` to just that page. Everything else
//     stays pre-rendered static HTML.
// ---------------------------------------------------------------------------
// import vercel from '@astrojs/vercel';

export default defineConfig({
  // Canonical production URL — drives canonical tags, Open Graph URLs
  // and the generated sitemap. Update this if the domain changes.
  site: 'https://firestickpackages.vercel.app',

  // 'static' = SSG for every route (default, best for SEO + Core Web Vitals).
  output: 'static',
  // adapter: vercel(), // <- enable together with output: 'server' for SSR

  integrations: [
    // Generates /sitemap-index.xml + /sitemap-0.xml at build time.
    sitemap(),
  ],

  // Clean, consistent URLs: /blog/<slug>/ with a trailing slash everywhere.
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Inline small stylesheets to cut render-blocking requests.
    inlineStylesheets: 'auto',
  },

  vite: {
    build: {
      // Keep the Three.js hero in its own lazy chunk (loaded only when the
      // hero island scrolls into view) so it never blocks first paint.
      chunkSizeWarningLimit: 900,
    },
  },
});
