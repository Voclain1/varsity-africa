import { ImageResponse } from 'next/og';
import { logoDataUri } from '@/lib/logo-data';

export const alt = 'Varsity Africa — Nigeria & Africa Education Guide';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          background: '#004d38',
          color: '#ffffff',
          padding: '56px 64px',
          gap: '48px',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoDataUri} alt="" width={380} height={380} style={{ borderRadius: 36 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05 }}>Varsity Africa</div>
          <div style={{ fontSize: 31, lineHeight: 1.35, color: '#f2c14e' }}>
            Nigeria &amp; Africa Education Guide
          </div>
          <div style={{ fontSize: 25, lineHeight: 1.4, color: '#d9ece4' }}>
            Admissions, Scholarships, JAMB, WAEC &amp; Study Abroad
          </div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>varsityafrica.com</div>
        </div>
      </div>
    ),
    size,
  );
}
