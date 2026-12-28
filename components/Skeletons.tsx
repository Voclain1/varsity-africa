/** Loading skeletons that mirror the real layouts, so nothing shifts
 *  when content arrives. Used by the loading.tsx route files. */

function Bar({ w, h = 16, style }: { w: string; h?: number; style?: React.CSSProperties }) {
  return <span className="skel-bar" style={{ width: w, height: h, ...style }} aria-hidden="true" />;
}

export function ArticleSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading guide">
      <section className="page-hero article-hero">
        <div className="wrap narrow">
          <Bar w="220px" h={14} />
          <div style={{ marginTop: 22 }}><Bar w="92%" h={44} /></div>
          <div style={{ marginTop: 12 }}><Bar w="68%" h={44} /></div>
          <div style={{ marginTop: 24 }}><Bar w="80%" h={20} /></div>
          <div style={{ marginTop: 10 }}><Bar w="55%" h={20} /></div>
          <div style={{ marginTop: 26 }}><Bar w="340px" h={14} /></div>
        </div>
      </section>
      <section className="section inner-section">
        <div className="wrap article-layout">
          <div className="article-card">
            <span className="skel-media" aria-hidden="true" />
            {[96, 100, 88, 100, 72].map((w, i) => (
              <div key={i} style={{ marginTop: i === 0 ? 28 : 12 }}><Bar w={`${w}%`} /></div>
            ))}
            <div style={{ marginTop: 34 }}><Bar w="46%" h={28} /></div>
            {[100, 94, 100, 80].map((w, i) => (
              <div key={i} style={{ marginTop: 12 }}><Bar w={`${w}%`} /></div>
            ))}
          </div>
          <aside className="article-side" style={{ width: '100%' }} aria-hidden="true">
            <div className="toc-card" style={{ width: '100%' }}>
              <Bar w="120px" h={14} />
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} style={{ marginTop: 16 }}><Bar w={`${88 - i * 6}%`} /></div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export function ListingSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading guides">
      <section className="page-hero">
        <div className="wrap">
          <Bar w="200px" h={14} />
          <div style={{ marginTop: 22 }}><Bar w="min(560px,86%)" h={52} /></div>
          <div style={{ marginTop: 24 }}><Bar w="min(680px,92%)" h={20} /></div>
          <div style={{ marginTop: 10 }}><Bar w="min(460px,70%)" h={20} /></div>
        </div>
      </section>
      <section className="section inner-section">
        <div className="wrap">
          <div className="guide-grid">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="guide-card" aria-hidden="true">
                <span className="guide-art skel-media" />
                <span className="guide-body">
                  <Bar w="92%" h={22} />
                  <Bar w="74%" h={22} />
                  <Bar w="100%" h={15} />
                  <Bar w="86%" h={15} />
                  <Bar w="150px" h={14} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
