import Link from 'next/link';
import type { Metadata } from 'next';
import { categories } from '@/lib/site';
import { PillarPills } from '@/components/Inner';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'That page does not exist on Varsity Africa. Browse admissions, scholarships, study abroad, exams and careers guides instead.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap narrow">
        <p className="chip"><span className="chip-dot" /> 404</p>
        <h1>Page not found</h1>
        <p className="page-hero-sub">
          That link may have moved. Start from a pillar below — admissions, scholarships,
          study abroad, exams or careers — or head back home.
        </p>
        <div className="hero-ctas">
          <Link className="btn btn-black" href="/">Back to homepage</Link>
          <Link className="btn btn-white" href="/category/scholarships">Find scholarships</Link>
        </div>
        <PillarPills />
        <nav aria-label="Browse by topic">
          <ul>
            {categories.map((c) => (
              <li key={c.slug}><Link href={`/category/${c.slug}`}>{c.name} — {c.desc}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="page-hero-watermark" aria-hidden="true">VarsityAfrica</p>
    </section>
  );
}
