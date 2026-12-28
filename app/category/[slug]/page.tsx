import Link from 'next/link';
import { notFound } from 'next/navigation';
import { categories, site } from '@/lib/site';
import { getPosts } from '@/lib/posts';
import { Breadcrumbs, GuideCard, CtaBand, PillarPills } from '@/components/Inner';
import { Icon } from '@/components/Icon';

export function generateStaticParams() { return categories.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) return {};
  const hasPosts = getPosts().some((p) => p.category === c.slug);
  const url = `${site.url}/category/${c.slug}`;
  const image = { url: '/opengraph-image', width: 1200, height: 630, alt: c.seoTitle };
  return {
    title: c.seoTitle,
    description: c.desc,
    alternates: { canonical: `/category/${c.slug}` },
    // Empty hubs stay out of the index (and sitemap) until first guides publish.
    robots: hasPosts ? undefined : { index: false, follow: true },
    openGraph: { type: 'website', url, siteName: site.name, locale: 'en_NG', title: c.seoTitle, description: c.desc, images: [image] },
    twitter: { card: 'summary_large_image', title: c.seoTitle, description: c.desc, images: [image] },
  };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) notFound();
  const posts = getPosts().filter((p) => p.category === slug);
  const others = categories.filter((x) => x.slug !== slug);
  const schema = {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    '@id': `${site.url}/category/${c.slug}#collection`,
    name: c.seoTitle, description: c.desc, url: `${site.url}/category/${c.slug}`,
    inLanguage: 'en-NG', isPartOf: { '@id': `${site.url}/#website` },
    mainEntity: {
      '@type': 'ItemList', numberOfItems: posts.length,
      itemListElement: posts.map((post, i) => ({
        '@type': 'ListItem', position: i + 1, name: post.title,
        url: `${site.url}/articles/${post.slug}`,
      })),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: c.name }]} />
          <p className="chip"><span className="chip-dot" /> Explore by goal</p>
          <h1>{c.name}</h1>
          <p className="page-hero-sub">{c.desc}</p>
          <div className="hero-stat-pills">
            <span>{posts.length} {posts.length === 1 ? 'guide' : 'guides'} published</span>
            <span>Checked against official sources</span>
            <span>Updated as facts change</span>
          </div>
          <PillarPills active={c.slug} />
        </div>
        <p className="page-hero-watermark" aria-hidden="true">{c.name}</p>
      </section>
      <section className="section inner-section">
        <div className="wrap">
          <p className="chip"><span className="chip-dot" /> Latest in {c.name}</p>
          <h2 className="section-title">Start with these <span className="grey">guides</span></h2>
          {posts.length ? (
            <div className="guide-grid">{posts.map((p, i) => <GuideCard key={p.slug} post={p} index={i} priority={i < 3} />)}</div>
          ) : (
            <div className="empty-card">
              <p className="empty-icon" aria-hidden="true"><Icon name={c.slug} size={56} /></p>
              <h3>Guides coming soon</h3>
              <p>We are preparing {c.name.toLowerCase()} guides checked against official sources. Join deadline alerts below and we will tell you when they land.</p>
            </div>
          )}
        </div>
      </section>
      <section className="section section-white inner-section">
        <div className="wrap">
          <p className="chip"><span className="chip-dot" /> Keep exploring</p>
          <h2 className="section-title">More ways to <span className="grey">move forward</span></h2>
          <div className="pillar-rows">
            {others.map((o, i) => (
              <Link key={o.slug} href={`/category/${o.slug}`} className="pillar-row">
                <span className="pillar-num">0{i + 1}</span>
                <span className="pillar-icon" aria-hidden="true"><Icon name={o.slug} size={28} /></span>
                <span className="pillar-text"><strong>{o.name}</strong><small>{o.desc}</small></span>
                <span className="pillar-arrow" aria-hidden="true"><Icon name="arrow" size={20} /></span>
              </Link>
            ))}
          </div>
          <div className="inner-cta-wrap"><CtaBand /></div>
        </div>
      </section>
    </>
  );
}
