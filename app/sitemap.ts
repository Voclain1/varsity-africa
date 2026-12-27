import type { MetadataRoute } from 'next';
import { site, categories } from '@/lib/site';
import { getPosts } from '@/lib/posts';

// Real content dates only — no build-date freshness. Update static dates when those pages change.
const staticPages: { slug: string; lastModified: string }[] = [
  { slug: 'about', lastModified: '2026-12-27' },
  { slug: 'contact', lastModified: '2026-12-27' },
  { slug: 'privacy', lastModified: '2026-12-27' },
  { slug: 'terms', lastModified: '2026-12-27' },
  { slug: 'editorial-policy', lastModified: '2026-12-27' },
  { slug: 'advertise', lastModified: '2026-12-27' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const latest = posts.reduce((max, p) => (p.updated > max ? p.updated : max), posts[0]?.updated ?? '2026-12-27');
  return [
    { url: site.url, lastModified: new Date(latest) },
    // Empty hubs (e.g. Careers until first guides) stay out of the sitemap and are noindexed.
    ...categories.flatMap((c) => {
      const inCat = posts.filter((p) => p.category === c.slug);
      if (!inCat.length) return [];
      const catLatest = inCat.reduce((max, p) => (p.updated > max ? p.updated : max), inCat[0].updated);
      return [{ url: `${site.url}/category/${c.slug}`, lastModified: new Date(catLatest) }];
    }),
    ...posts.map((p) => ({ url: `${site.url}/articles/${p.slug}`, lastModified: new Date(p.updated) })),
    ...staticPages.map((s) => ({ url: `${site.url}/${s.slug}`, lastModified: new Date(s.lastModified) })),
  ];
}
