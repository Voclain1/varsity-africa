import StaticPage from '@/components/StaticPage';
export const metadata = { title: 'Privacy Policy', description: 'Only the data needed to run this site and send alerts you request. We do not sell personal data.', alternates: { canonical: '/privacy' } };
export default function Page() {
  return (
    <StaticPage title="Privacy Policy" eyebrow="Your data" intro='Only the data needed to run this site and send alerts you request. We do not sell personal data.' current="/privacy">
      <p>We collect only the data needed to run this site and send alerts you request. We do not sell personal data. Analytics and advertising partners may use cookies; you can control cookies in your browser.</p><h2>Deadline alerts</h2><p>If you sign up for alerts, we use your email only to send those alerts. You can unsubscribe at any time.</p><p>This policy will be updated before public launch with the exact tools in use.</p>
    </StaticPage>
  );
}
