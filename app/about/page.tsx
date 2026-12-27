import StaticPage from '@/components/StaticPage';
export const metadata = { title: 'About Varsity Africa', description: 'An independent education guide for Nigeria and Africa — plain language, official sources, no invented deadlines.', alternates: { canonical: '/about' } };
export default function Page() {
  return (
    <StaticPage title="About Varsity Africa" eyebrow="About us" intro='An independent education guide for Nigeria and Africa — plain language, official sources, no invented deadlines.' current="/about">
      <p>Varsity Africa is an independent education guide for Nigeria and Africa. We explain admissions, scholarships, JAMB, WAEC, study abroad, careers and skills in plain language, checked against official sources.</p><h2>What we are — and what we are not</h2><p>We are not a university, exam body or government agency. Always confirm final dates, fees and requirements on the official source linked in each guide.</p><h2>How we work</h2><ul><li>Every guide is dated and updated when facts change.</li><li>Official sources first; unverified items are marked for verification.</li><li>Sponsored content is always labelled.</li></ul>
    </StaticPage>
  );
}
