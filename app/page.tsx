import Link from 'next/link';
import { categories, site } from '@/lib/site';
import { getPosts } from '@/lib/posts';
import { Icon } from '@/components/Icon';

const faqs = [
  {
    q: 'Is Varsity Africa an official JAMB, WAEC or university website?',
    a: 'No. Varsity Africa is an independent education guide. We explain processes in plain language and point you to official sources — always confirm dates, fees and deadlines there before you pay or apply.',
  },
  {
    q: 'Who is Varsity Africa for?',
    a: 'Students and parents in Nigeria first, and across Africa: secondary-school leavers preparing for JAMB and WAEC, applicants chasing scholarships and admission, and graduates planning study abroad or careers.',
  },
  {
    q: 'How do I know a guide is current?',
    a: 'Every guide shows when it was updated and links its official sources. Where a date or fee changes each cycle, the guide says so instead of inventing a figure.',
  },
  {
    q: 'Does Varsity Africa charge for admission or scholarship help?',
    a: 'Reading our guides is free. We never ask for payment to secure admission or a scholarship — anyone who does, using our name, is not us.',
  },
  {
    q: 'How can schools or education brands work with you?',
    a: 'See our Advertise page for sponsored placements and partnerships. Sponsored content is always labelled, and it never changes what our guides recommend.',
  },
];

export default function Home() {
  const posts = getPosts();
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* HERO */}
      <section className="hero">
        <div className="hero-swirl" aria-hidden="true" />
        <div className="wrap hero-inner">
          <p className="chip"><span className="chip-dot" /> Nigeria &amp; Africa education guide</p>
          <h1>
            Your route to admission,
            <span className="hero-line2">
              <span className="inline-pill">
                scholarships
                <span className="float-tile t1" aria-hidden="true"><Icon name="admissions" size={24} /></span>
                <span className="float-tile t2" aria-hidden="true"><Icon name="study-abroad" size={24} /></span>
                <span className="float-tile t3" aria-hidden="true"><Icon name="scholarships" size={24} /></span>
              </span>{' '}
              <span className="hero-amp">&amp; beyond</span>
            </span>
          </h1>
          <p className="hero-sub">
            JAMB, WAEC, cut-off marks, fully-funded scholarships and study-abroad routes —
            explained clearly, checked against official sources, built for Nigerian and African students.
          </p>
          <div className="hero-ctas">
            <Link className="btn btn-black" href="/category/admissions">Start with Admissions</Link>
            <Link className="btn btn-white" href="/category/scholarships">Find Scholarships</Link>
          </div>
          <p className="hero-proof">Independent guide · Official sources linked · Updated dates on every guide</p>
        </div>
        <a className="scroll-tab" href="#why">Scroll for more ↓</a>
      </section>

      {/* BENTO PROOF */}
      <section className="section" id="why">
        <div className="wrap">
          <p className="chip"><span className="chip-dot" /> Why Varsity Africa</p>
          <h2 className="section-title">Clear guidance, <span className="grey">checked at the source</span></h2>
          <div className="bento">
            <article className="bento-card bento-dark bento-wide">
              <div className="bento-globe" aria-hidden="true"><Icon name="study-abroad" size={64} /></div>
              <h3>Based in <span className="amber">Nigeria</span>, written for Africa</h3>
              <p>Admissions, exams and scholarships explained the way they actually work here — subject combinations, aggregates, merit lists, proof of funds and all.</p>
              <Link className="btn btn-amber" href="/about">About us ↗</Link>
            </article>
            <article className="bento-card">
              <p className="bento-kicker">Five pillars, one guide</p>
              <p className="giant-num" aria-hidden="true">5</p>
              <p>Admissions, scholarships, study abroad, exams and careers — the full journey from secondary school to work.</p>
            </article>
            <article className="bento-card bento-quote">
              <p className="quote-mark" aria-hidden="true">“</p>
              <p className="quote-text">No invented deadlines. No fake fees. If a figure changes each cycle, we say so — and show you where to confirm it.</p>
              <p className="quote-by">— Our editorial promise</p>
            </article>
            <article className="bento-card">
              <p className="bento-kicker">Official sources</p>
              <h3>Every guide links its source</h3>
              <p>JAMB, WAEC, universities and scholarship bodies — read our plain-language version, then verify on the official page.</p>
            </article>
            <article className="bento-card bento-amber">
              <p className="bento-kicker dark">Deadline discipline</p>
              <h3>Prepare before it opens</h3>
              <p>Checklists and preparation guides so you apply in days when a window opens — not in a panic at the deadline.</p>
            </article>
          </div>
          <p className="topic-strip" aria-label="Topics covered">
            <span>JAMB / UTME</span><span>WAEC &amp; NECO</span><span>Cut-off marks</span><span>Direct Entry</span>
            <span>Chevening</span><span>Commonwealth</span><span>DAAD</span><span>Mastercard Foundation</span>
            <span>IELTS</span><span>Study visas</span><span>NYSC</span>
          </p>
        </div>
      </section>

      {/* NUMBERED PILLARS */}
      <section className="section section-white">
        <div className="wrap">
          <p className="chip"><span className="chip-dot" /> Explore by goal</p>
          <h2 className="section-title">Everything you need, <span className="grey">in five pillars</span></h2>
          <div className="pillar-layout">
            <div className="pillar-rows">
              {categories.map((c, i) => (
                <Link key={c.slug} href={`/category/${c.slug}`} className={i === 0 ? 'pillar-row pillar-featured' : 'pillar-row'}>
                  <span className="pillar-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="pillar-icon" aria-hidden="true"><Icon name={c.slug} size={28} /></span>
                  <span className="pillar-text">
                    <strong>{c.name}</strong>
                    <small>{c.desc}</small>
                  </span>
                  <span className="pillar-arrow" aria-hidden="true"><Icon name="arrow" size={20} /></span>
                </Link>
              ))}
            </div>
            <aside className="pillar-visual" aria-hidden="true">
              <div className="visual-card v1"><span className="visual-icon"><Icon name="admissions" size={34} /></span><p>Admission, step by step</p></div>
              <div className="visual-card v2"><span className="visual-icon"><Icon name="scholarships" size={34} /></span><p>Scholarships you can win</p></div>
              <div className="visual-card v3"><span className="visual-icon"><Icon name="study-abroad" size={34} /></span><p>Study routes worldwide</p></div>
              <p className="visual-vertical">Start exploring ↗</p>
            </aside>
          </div>
        </div>
      </section>

      {/* GUIDE CARDS */}
      <section className="section">
        <div className="wrap">
          <p className="chip"><span className="chip-dot" /> Latest guides</p>
          <h2 className="section-title">Start reading, <span className="grey">start preparing</span></h2>
          <div className="guide-grid">
            {posts.map((p, i) => (
              <Link key={p.slug} href={`/articles/${p.slug}`} className="guide-card">
                <span className={`guide-art art-${i % 3}`} aria-hidden="true">
                  <span className="guide-art-icon"><Icon name={p.category} size={76} /></span>
                  <span className="guide-art-tag">{categories.find((c) => c.slug === p.category)?.name ?? p.category}</span>
                </span>
                <span className="guide-body">
                  <strong>{p.title}</strong>
                  <small>{p.description}</small>
                  <span className="meta">Updated {p.updated} · Read guide ↗</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — BLACK */}
      <section className="section section-black">
        <div className="wrap">
          <p className="chip chip-dark"><span className="chip-dot" /> How it works</p>
          <h2 className="section-title light">From confusion <span className="grey-dark">to a clear plan</span></h2>
          <div className="steps">
            <article className="step-card">
              <p className="step-top"><span>01 / 03</span><span className="step-chip">Pick your goal</span></p>
              <h3>Choose your pillar</h3>
              <p>Admission, a scholarship, an exam or a study-abroad route — start where you are, not where the rumours are.</p>
            </article>
            <article className="step-card">
              <p className="step-top"><span>02 / 03</span><span className="step-chip">Read &amp; prepare</span></p>
              <h3>Follow the checklist</h3>
              <p>Documents, subject combinations, aggregates and budgets — prepared early, in plain language, with sources linked.</p>
            </article>
            <article className="step-card">
              <p className="step-top"><span>03 / 03</span><span className="step-chip">Verify &amp; apply</span></p>
              <h3>Confirm, then submit</h3>
              <p>Check the date, fee or deadline on the official page we link, then apply with confidence — before the window closes.</p>
            </article>
          </div>
        </div>
      </section>

      {/* FEATURES BENTO */}
      <section className="section section-white">
        <div className="wrap">
          <p className="chip"><span className="chip-dot" /> Built for students</p>
          <h2 className="section-title">All the help, <span className="grey">in one place</span></h2>
          <div className="bento bento-features">
            <article className="bento-card">
              <h3 className="feature-title"><Icon name="calendar" size={26} /> Deadline-first guides</h3>
              <p>Preparation checklists timed to real application windows, so nothing important sneaks up on you.</p>
              <div className="mini-ui" aria-hidden="true"><span style={{ width: '82%' }} /><span style={{ width: '64%' }} /><span style={{ width: '45%' }} /></div>
            </article>
            <article className="bento-card">
              <h3 className="feature-title"><Icon name="nodes" size={26} /> Numbers explained</h3>
              <p>Cut-off marks, aggregates and budgets broken down with worked examples — no maths degree required.</p>
              <div className="mini-sliders" aria-hidden="true">
                <label>Aggregate <i><b style={{ left: '70%' }} /></i></label>
                <label>Budget <i><b style={{ left: '45%' }} /></i></label>
                <label>Readiness <i><b style={{ left: '85%' }} /></i></label>
              </div>
            </article>
            <article className="bento-card">
              <h3 className="feature-title"><Icon name="verify" size={26} /> Source-checked</h3>
              <p>Claims traced to JAMB, WAEC, universities and scholarship bodies. If we cannot verify it, we do not publish it as fact.</p>
            </article>
            <article className="bento-card bento-dark">
              <h3 className="feature-title"><Icon name="shield" size={26} /> Scam-aware</h3>
              <p>We flag the traps — fake admission agents, invented fees, “guaranteed” scholarships — before they cost you money.</p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="wrap narrow">
          <p className="chip"><span className="chip-dot" /> Questions</p>
          <h2 className="section-title">Frequently asked <span className="grey">questions</span></h2>
          <div className="faq-list">
            {faqs.map((f) => (
              <details key={f.q} className="faq-item">
                <summary>{f.q}<span className="faq-plus" aria-hidden="true">+</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — GREEN GRADIENT */}
      <section className="cta-section">
        <div className="wrap cta-inner">
          <h2>Never miss a deadline again</h2>
          <p>Get scholarship, JAMB, WAEC and admission deadline alerts. Email capture is being connected — join the launch list.</p>
          <form className="cta-form" action="/contact">
            <label className="sr-only" htmlFor="alert-email">Email address</label>
            <input id="alert-email" type="email" required placeholder="Your email address" autoComplete="email" />
            <button type="submit">Get alerts</button>
          </form>
          <p className="cta-socials">
            Follow along:{' '}
            <a href={site.socials.instagram} target="_blank" rel="noopener">Instagram</a> ·{' '}
            <a href={site.socials.facebook} target="_blank" rel="noopener">Facebook</a> ·{' '}
            <a href={site.socials.youtube} target="_blank" rel="noopener">YouTube</a> ·{' '}
            <a href={site.socials.tiktok} target="_blank" rel="noopener">TikTok</a>
          </p>
        </div>
        <p className="cta-watermark" aria-hidden="true">VarsityAfrica</p>
      </section>
    </>
  );
}
