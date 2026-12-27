import StaticPage from '@/components/StaticPage';
export const metadata = { title: 'Contact', description: 'Corrections, tips and partnerships — reach us on social, we read everything.', alternates: { canonical: '/contact' } };
export default function Page() {
  return (
    <StaticPage title="Contact" eyebrow="Get in touch" intro='Corrections, tips and partnerships — reach us on social, we read everything.' current="/contact">
      <p>Corrections, tips and partnerships: reach us through our social channels — Instagram and Facebook <strong>@thevarsityafrica</strong>, YouTube and TikTok <strong>@varsityafrica</strong>.</p><h2>Spotted an error?</h2><p>Tell us the guide and what changed, with the official source if you have it. Corrections are noted with an updated date.</p><p>A contact email will be published here at launch.</p>
    </StaticPage>
  );
}
