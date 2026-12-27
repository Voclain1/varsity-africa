import Link from 'next/link';
import { categories } from '@/lib/site';
import type { Post } from '@/lib/posts';

export const icons: Record<string, string> = {
  admissions: '🎓',
  scholarships: '🏆',
  'study-abroad': '🌍',
  exams: '📝',
  careers: '💼',
};

export function fmtDate(d: string) {
  const dt = new Date(d + 'T00:00:00');
  return isNaN(dt.getTime()) ? d : dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function Breadcrumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  const schema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.label, ...(t.href ? { item: `https://www.varsityafrica.com${t.href}` } : {}) })),
  };
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ol>
        {trail.map((t, i) => (
          <li key={i}>
            {t.href ? <Link href={t.href}>{t.label}</Link> : <span aria-current="page">{t.label}</span>}
            {i < trail.length - 1 && <span className="crumb-sep" aria-hidden="true">›</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function GuideCard({ post, index = 0 }: { post: Post; index?: number }) {
  const cat = categories.find((c) => c.slug === post.category);
  return (
    <Link href={`/articles/${post.slug}`} className="guide-card">
      <span className={`guide-art art-${index % 3}`} aria-hidden="true">
        <span className="guide-art-icon">{icons[post.category] ?? '📚'}</span>
        <span className="guide-art-tag">{cat?.name ?? post.category}</span>
      </span>
      <span className="guide-body">
        <strong>{post.title}</strong>
        <small>{post.description}</small>
        <span className="meta">Updated {fmtDate(post.updated)} · Read guide →</span>
      </span>
    </Link>
  );
}

export function CtaBand() {
  return (
    <section className="inner-cta">
      <div>
        <p className="chip chip-dark"><span className="chip-dot" /> Deadline alerts</p>
        <h2>Never miss an admission or scholarship deadline</h2>
        <p>One clear alert when it matters — JAMB, WAEC, scholarships and study abroad, checked against official sources.</p>
      </div>
      <form className="cta-form inner-cta-form" action="/contact">
        <label className="sr-only" htmlFor="inner-cta-email">Email address</label>
        <input id="inner-cta-email" type="email" name="email" placeholder="Your email address" required />
        <button type="submit">Get alerts</button>
      </form>
      <p className="inner-cta-watermark" aria-hidden="true">VarsityAfrica</p>
    </section>
  );
}

export function PillarPills({ active }: { active?: string }) {
  return (
    <div className="pillar-pills" aria-label="Explore topics">
      {categories.map((c) => (
        <Link key={c.slug} href={`/category/${c.slug}`} className={c.slug === active ? 'pillar-pill is-active' : 'pillar-pill'} aria-current={c.slug === active ? 'page' : undefined}>
          <span aria-hidden="true">{icons[c.slug]}</span> {c.name}
        </Link>
      ))}
    </div>
  );
}
