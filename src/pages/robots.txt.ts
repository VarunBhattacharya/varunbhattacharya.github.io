import type { APIRoute } from 'astro';
import { NOINDEX } from '../config/site';

// Generated at build time -> /robots.txt
export const GET: APIRoute = ({ site }) => {
  const base = new URL('/', site!).href;
  const lines = NOINDEX
    // Duplicate copy (GitHub Pages): pages carry a "noindex" tag; crawlers must be
    // allowed in to see it, so we do NOT block them here.
    ? ['User-agent: *', 'Allow: /']
    : [
        'User-agent: *',
        'Allow: /',
        // (/loading is kept out of search results by its own "noindex" tag.
        // It must stay crawlable so Google can actually see that tag.)
        '',
        `Sitemap: ${base}sitemap.xml`,
      ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
