import StaticPage from '@/components/StaticPage';
export const metadata = { title: 'Advertise With Us', description: 'Reach Nigerian and African students, parents and young professionals deciding on admissions, scholarships and study abroad.', alternates: { canonical: '/advertise' } };
export default function Page() {
  return (
    <StaticPage title="Advertise With Us" eyebrow="Reach students" intro='Reach Nigerian and African students, parents and young professionals deciding on admissions, scholarships and study abroad.' current="/advertise">
      <p>Reach Nigerian and African students, parents and young professionals deciding on admissions, scholarships and study abroad.</p><h2>Options at launch</h2><ul><li>Labelled sponsored guides</li><li>Newsletter placements</li><li>Social campaigns across Instagram, Facebook, YouTube and TikTok</li></ul><p>Contact us via our social channels for the media pack.</p>
    </StaticPage>
  );
}
