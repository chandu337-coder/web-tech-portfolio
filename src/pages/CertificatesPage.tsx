export function CertificatesPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <section className="card">
        <span className="badge">Verified Achievements</span>
        <h1 style={{ margin: '0.75rem 0 0.5rem' }}>Certificates &amp; Achievements</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)', maxWidth: '68ch' }}>
          Completed learning milestones. Original certificate PDFs/images are not present in the local workspace, so
          these are listed as text-based achievement entries without fabricated IDs or dates.
        </p>
      </section>

      <section className="grid-cards">
        <article className="card">
          <span className="badge">Completed</span>
          <h2 style={{ margin: '0.75rem 0 0.5rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>
            freeCodeCamp — Responsive Web Design
          </h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Core curriculum covering semantic HTML5, CSS3 layout techniques, Flexbox, CSS Grid, and responsive
            principles.
          </p>
        </article>

        <article className="card">
          <span className="badge">Completed</span>
          <h2 style={{ margin: '0.75rem 0 0.5rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>
            The Odin Project — Foundations
          </h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Foundational web development track covering Git, HTML, CSS, JavaScript fundamentals, and problem-solving.
          </p>
        </article>
      </section>
    </div>
  );
}
