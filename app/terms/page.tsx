import StaticPage from '@/components/StaticPage';
export const metadata = { title: 'Terms of Use', description: 'Educational guidance, not official advice. Verify on official sources before acting or paying anyone.', alternates: { canonical: '/terms' } };
export default function Page() {
  return (
    <StaticPage title="Terms of Use" eyebrow="The rules" intro='Educational guidance, not official advice. Verify on official sources before acting or paying anyone.' current="/terms">
      <p>Content is educational guidance, not official admission, visa or legal advice. Dates, fees and requirements change — verify on official sources before acting or paying anyone.</p><h2>Using our content</h2><p>Do not copy our articles wholesale. Short quotes with a link back are welcome.</p>
    </StaticPage>
  );
}
