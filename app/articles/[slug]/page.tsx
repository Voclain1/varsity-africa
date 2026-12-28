import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, getPosts, render } from '@/lib/posts';
import { categories, site } from '@/lib/site';
import { Breadcrumbs, GuideCard, CtaBand, fmtDate } from '@/components/Inner';
import { Icon } from '@/components/Icon';

export function generateStaticParams() { return getPosts().map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const cat = categories.find((c) => c.slug === p.category);
  const url = `${site.url}/articles/${p.slug}`;
  const image = { url: '/opengraph-image', width: 1200, height: 630, alt: p.title };
  return {
    title: p.title,
    description: p.description,
    keywords: p.tags,
    authors: [{ name: p.author }],
    alternates: { canonical: `/articles/${p.slug}` },
    openGraph: {
      type: 'article', url, siteName: site.name, locale: 'en_NG',
      title: p.title, description: p.description, images: [image],
      publishedTime: p.date, modifiedTime: p.updated,
      authors: [p.author], section: cat?.name ?? p.category, tags: p.tags,
    },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [image] },
  };
}
function slugify(s: string) { return s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const cat = categories.find((c) => c.slug === p.category);
  let html = await render(p.content);
  // External links: keep trust, don't hand out followed backlinks.
  html = html.replace(/<a href="(https?:\/\/[^"]+)"/g, (m, href) =>
    href.includes('varsityafrica.com') ? m : `<a href="${href}" rel="nofollow noopener noreferrer external" target="_blank"`);
  // Collapse the Sources section into a compact, muted disclosure.
  html = html.replace(/<h2>(Sources[^<]*)<\/h2>([\s\S]*?)(?=<h2>|$)/i,
    (_m, title, body) => `<details class="sources"><summary>${title}</summary><div class="sources-body">${body}</div></details>`);
  const toc: { id: string; text: string }[] = [];
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner) => {
    const text = inner.replace(/<[^>]+>/g, '');
    const id = slugify(text);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  // Featured image is first in the body: reserve its 8/5 box and load it
  // first so the article never shifts while it arrives.
  html = html.replace(/<img /, '<img width="1920" height="1200" fetchpriority="high" decoding="async" ');
  const words = p.content.split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 200));
  const related = [...getPosts().filter((x) => x.slug !== p.slug && x.category === p.category),
                   ...getPosts().filter((x) => x.slug !== p.slug && x.category !== p.category)].slice(0, 3);
  const isOrgAuthor = !p.author || p.author === site.name;
  const schema = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: p.title, description: p.description,
    image: [{ '@type': 'ImageObject', url: `${site.url}/opengraph-image`, width: 1200, height: 630 }],
    inLanguage: 'en-NG', articleSection: cat?.name ?? p.category,
    keywords: (p.tags ?? []).join(', '), wordCount: words,
    datePublished: p.date, dateModified: p.updated,
    author: isOrgAuthor
      ? { '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.name, url: site.url }
      : { '@type': 'Person', name: p.author },
    publisher: { '@id': `${site.url}/#organization` },
    isPartOf: { '@id': `${site.url}/#website` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${site.url}/articles/${p.slug}` },
  };
  return (
    <>
      <section className="page-hero article-hero">
        <div className="wrap narrow">
          <Breadcrumbs trail={[{ label: 'Home', href: '/' }, ...(cat ? [{ label: cat.name, href: `/category/${cat.slug}` }] : []), { label: p.title }]} />
          <h1>{p.title}</h1>
          <p className="page-hero-sub">{p.description}</p>
          <p className="article-meta">
            <span>By {p.author}</span>
            <span>Published <time dateTime={p.date}>{fmtDate(p.date)}</time></span>
            <span>Updated <time dateTime={p.updated}>{fmtDate(p.updated)}</time></span>
            <span>{mins} min read</span>
          </p>
        </div>
      </section>
      <section className="section inner-section">
        <div className="wrap article-layout">
          <article className="article-card">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <div className="prose-body" dangerouslySetInnerHTML={{ __html: html }} />
            <aside className="verify-note">
              <strong>Verify before you act.</strong> Dates, fees and requirements change. Confirm on the official source linked in this guide before paying anyone or submitting an application.
            </aside>
            {p.tags?.length > 0 && (
              <p className="tag-row">{p.tags.map((t) => <span key={t} className="tag">#{t}</span>)}</p>
            )}
          </article>
          <aside className="article-side">
            {toc.length > 1 && (
              <nav className="toc-card" aria-label="In this guide">
                <p className="toc-title">In this guide</p>
                <ol>{toc.map((t, i) => <li key={t.id}><a href={`#${t.id}`}><span>0{i + 1}</span>{t.text}</a></li>)}</ol>
              </nav>
            )}
            <div className="side-card side-dark">
              <p className="side-icon" aria-hidden="true"><Icon name={p.category} size={48} /></p>
              <h3>More on {cat?.name ?? 'Varsity Africa'}</h3>
              <p>{cat?.desc}</p>
              {cat && <Link className="btn btn-amber" href={`/category/${cat.slug}`}>Browse {cat.name}</Link>}
            </div>
          </aside>
        </div>
        <div className="wrap">
          <div className="inner-cta-wrap"><CtaBand /></div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section section-white inner-section">
          <div className="wrap">
            <p className="chip"><span className="chip-dot" /> Keep reading</p>
            <h2 className="section-title">Related <span className="grey">guides</span></h2>
            <div className="guide-grid">{related.map((r, i) => <GuideCard key={r.slug} post={r} index={i} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
