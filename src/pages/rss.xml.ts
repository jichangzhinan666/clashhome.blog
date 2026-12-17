import type { APIRoute } from 'astro';
import { ENTRIES, SECTION_META } from '../lib/content';
import { SITE, abs } from '../lib/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = () => {
  const items = [...ENTRIES].sort((a, b) => b.fm.updated.localeCompare(a.fm.updated) || a.slug.localeCompare(b.slug));
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n` +
    `<title>${esc(SITE.name)}</title>\n<link>${SITE.url}/</link>\n<description>${esc(SITE.description)}</description>\n<language>zh-CN</language>\n` +
    `<atom:link href="${abs('/rss.xml')}" rel="self" type="application/rss+xml" />\n` +
    items
      .map(
        (e) =>
          `<item><title>${esc(e.fm.title)}</title><link>${abs(e.url)}</link><guid isPermaLink="true">${abs(e.url)}</guid>` +
          `<pubDate>${new Date(e.fm.date + 'T08:00:00+08:00').toUTCString()}</pubDate><category>${esc(SECTION_META[e.section].label)}</category>` +
          `<description>${esc(e.fm.description)}</description></item>`,
      )
      .join('\n') +
    `\n</channel>\n</rss>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
