import StaticPage from '@/components/StaticPage';
export const metadata = { title: 'Editorial Policy', description: 'Dated, sourced, updated — and sponsored content is always labelled.', alternates: { canonical: '/editorial-policy' } };
export default function Page() {
  return (
    <StaticPage title="Editorial Policy" eyebrow="How we publish" intro='Dated, sourced, updated — and sponsored content is always labelled.' current="/editorial-policy">
      <p>Every guide is dated, sourced to official pages where possible, and updated when facts change. Sponsored content is labelled. We do not publish invented deadlines, fees or cut-off marks; unverified items are marked for verification.</p><h2>Corrections</h2><p>Corrections are welcomed and noted with an updated date.</p>
    </StaticPage>
  );
}
