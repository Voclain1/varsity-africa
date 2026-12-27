import Link from 'next/link';
import { Breadcrumbs, CtaBand, PillarPills } from '@/components/Inner';
import { Icon } from '@/components/Icon';

const company = [
  { href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' },
  { href: '/editorial-policy', label: 'Editorial policy' }, { href: '/advertise', label: 'Advertise' },
  { href: '/privacy', label: 'Privacy' }, { href: '/terms', label: 'Terms' },
];
export default function StaticPage({ title, eyebrow = 'Varsity Africa', intro, current, children }: {
  title: string; eyebrow?: string; intro?: string; current?: string; children: React.ReactNode;
}) {
  return (
    <>
      <section className="page-hero">
        <div className="wrap narrow">
          <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: title }]} />
          <p className="chip"><span className="chip-dot" /> {eyebrow}</p>
          <h1>{title}</h1>
          {intro && <p className="page-hero-sub">{intro}</p>}
        </div>
        <p className="page-hero-watermark" aria-hidden="true">VarsityAfrica</p>
      </section>
      <section className="section inner-section">
        <div className="wrap article-layout">
          <div className="article-card prose-body static-body">{children}</div>
          <aside className="article-side">
            <nav className="toc-card" aria-label="Company pages">
              <p className="toc-title">Varsity Africa</p>
              <ol>{company.map((c, i) => (
                <li key={c.href}><Link href={c.href} aria-current={c.href === current ? 'page' : undefined} className={c.href === current ? 'is-current' : undefined}><span>0{i + 1}</span>{c.label}</Link></li>
              ))}</ol>
            </nav>
            <div className="side-card side-dark">
              <p className="side-icon" aria-hidden="true"><Icon name="admissions" size={48} /></p>
              <h3>Start with a guide</h3>
              <p>Admissions, scholarships, exams and study abroad — in plain language.</p>
              <PillarPills />
            </div>
          </aside>
        </div>
        <div className="wrap"><div className="inner-cta-wrap"><CtaBand /></div></div>
      </section>
    </>
  );
}
