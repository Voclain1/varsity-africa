import { site, categories } from '@/lib/site';
import { getPosts } from '@/lib/posts';

export const dynamic = 'force-static';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export function GET() {
  const posts = getPosts();
  const lastBuild = posts.length
    ? new Date(posts.reduce((max, p) => (p.updated > max ? p.updated : max), posts[0].updated)).toUTCString()
    : new Date('2026-12-27').toUTCString();
  const items = posts
    .map((p) => {
      const url = `${site.url}/articles/${p.slug}`;
      const cat = categories.find((c) => c.slug === p.category)?.name ?? p.category;
      return `<item><title>${esc(p.title)}</title><link>${esc(url)}</link><guid isPermaLink="true">${esc(url)}</guid><description>${esc(p.description)}</description><category>${esc(cat)}</category><author>${esc(p.author)}</author><pubDate>${new Date(p.date).toUTCString()}</pubDate></item>`;
    })
    .join('');
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>` +
    `<title>${esc(site.name)}</title><link>${esc(site.url)}</link><description>${esc(site.description)}</description>` +
    `<language>en-NG</language><lastBuildDate>${lastBuild}</lastBuildDate>` +
    `<atom:link href="${esc(site.url)}/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
  });
}
