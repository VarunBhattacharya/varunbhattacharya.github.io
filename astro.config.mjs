import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/*
 * Clean addresses in the browser bar, while the files keep their names:
 *   /loading    -> loadPage.html
 *   /portfolio  -> mainPage.html
 * (Netlify and GitHub Pages both serve  /portfolio  from  portfolio.html  without the ".html".)
 * To change an address, edit this list, netlify.toml and the links in src/pages.
 */
const CLEAN_URLS = { '/loading': 'loadPage.html', '/portfolio': 'mainPage.html' };

const cleanUrls = {
  name: 'clean-urls',
  hooks: {
    // `npm run dev`: answer /portfolio with the main page.
    'astro:server:setup': ({ server }) => {
      server.middlewares.use((req, _res, next) => {
        const path = (req.url || '').split('?')[0].replace(/\/$/, '');
        if (CLEAN_URLS[path]) req.url = '/' + CLEAN_URLS[path].replace('.html', '') + (req.url || '').slice(path.length);
        next();
      });
    },
    // `npm run build`: also write portfolio.html / loading.html next to the originals.
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const [url, file] of Object.entries(CLEAN_URLS)) copyFileSync(root + file, root + url.slice(1) + '.html');
    },
  },
};

/*
 * The public address of the site. It feeds the canonical URL, sitemap,
 * robots.txt and social-preview tags (see docs/SEO.md).
 *   - Netlify sets `URL` automatically on every build, so nothing to do there.
 *   - Override with SITE_URL if you ever need to (e.g. a custom domain).
 *   - Anywhere else (e.g. a local build) it falls back to the Netlify address below.
 */
const site = process.env.SITE_URL || process.env.URL || 'https://varunbhattacharya.netlify.app';

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [react(), cleanUrls],
  // Hides the Astro bar that appears at the bottom in `npm run dev`.
  devToolbar: { enabled: false },
  build: {
    // Keeps the existing URLs working: /index.html, /loadPage.html, /mainPage.html
    format: 'file',
  },
});
