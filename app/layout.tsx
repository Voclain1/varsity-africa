import './globals.css';
import Link from 'next/link';
import type { Metadata } from 'next';
import { site, categories } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: '/' },
  title: { default: `Varsity Africa — ${site.tagline}`, template: '%s | Varsity Africa' },
  description: site.description,
  openGraph: { siteName: site.name, type: 'website', url: site.url, title: `Varsity Africa — ${site.tagline}`, description: site.description },
  twitter: { card: 'summary_large_image', title: `Varsity Africa — ${site.tagline}`, description: site.description },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/logo.svg', type: 'image/svg+xml' }], shortcut: '/favicon.svg', apple: '/logo.svg' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const schema = { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url, logo: `${site.url}/logo.svg`, sameAs: Object.values(site.socials) };
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <header className="site-header">
          <div className="wrap">
            <div className="pill-nav">
              <Link className="brand" href="/" aria-label="Varsity Africa home">
                <img src="/logo.svg" alt="" width={40} height={40} />
                <span>Varsity<em>Africa</em></span>
              </Link>
              <nav aria-label="Main">
                {categories.map((c) => (
                  <Link key={c.slug} href={`/category/${c.slug}`}>{c.name}</Link>
                ))}
              </nav>
              <Link className="nav-cta" href="/category/scholarships">Find scholarships</Link>
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <div className="footer-top">
              <div>
                <p className="footer-brand"><img src="/logo.svg" alt="" width={44} height={44} /> Varsity Africa</p>
                <p className="footer-tag">{site.tagline}</p>
                <p className="footer-note">Independent education guide. Always confirm dates, fees and deadlines on official sources.</p>
              </div>
              <nav className="footer-links" aria-label="Footer">
                {categories.map((c) => <Link key={c.slug} href={`/category/${c.slug}`}>{c.name}</Link>)}
              </nav>
              <nav className="footer-links" aria-label="Company">
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/editorial-policy">Editorial policy</Link>
                <Link href="/advertise">Advertise</Link>
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
              </nav>
              <div className="footer-links">
                <a href={site.socials.instagram} rel="me noopener" target="_blank">Instagram</a>
                <a href={site.socials.facebook} rel="me noopener" target="_blank">Facebook</a>
                <a href={site.socials.youtube} rel="me noopener" target="_blank">YouTube</a>
                <a href={site.socials.tiktok} rel="me noopener" target="_blank">TikTok</a>
              </div>
            </div>
            <p className="giant-wordmark" aria-hidden="true">VarsityAfrica</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
