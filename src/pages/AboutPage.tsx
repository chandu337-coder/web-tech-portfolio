export function AboutPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <section className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-lg)', alignItems: 'center' }}>
        <div
          aria-label="Profile image placeholder"
          style={{
            width: '112px',
            height: '112px',
            borderRadius: '50%',
            border: '2px solid var(--border-accent)',
            background: 'var(--bg-elevated)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            fontWeight: 700,
            color: 'var(--accent-bright)',
            boxShadow: 'var(--accent-glow)',
            flexShrink: 0,
          }}
        >
          TC
        </div>

        <div style={{ flex: 1, minWidth: '240px' }}>
          <span className="badge">Aspiring Full Stack Developer</span>
          <h1 style={{ margin: '0.75rem 0 0.35rem', fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}>
            T. Thirta Chandra
          </h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            KLE Technological University · School of Computer Science and Engineering · 3rd Semester, Division F · Roll
            Number: 629
          </p>
        </div>
      </section>

      <section className="grid-cards">
        <article className="card">
          <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>
            Academic Profile
          </h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            I am a 3rd Semester Computer Science and Engineering student at KLE Technological University (Division F,
            Roll No. 629), building a strong foundation in web technologies and full-stack software development.
          </p>
        </article>

        <article className="card">
          <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>
            Technical Interests
          </h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Frontend interfaces with HTML5, CSS3, JavaScript, and React; backend APIs with Node.js and Express; and
            relational database integration with SQLite and SQL.
          </p>
        </article>

        <article className="card">
          <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>
            Learning Journey
          </h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Alongside university Web Technology lab coursework, I have completed{' '}
            <strong style={{ color: 'var(--text-primary)' }}>freeCodeCamp Responsive Web Design</strong> and{' '}
            <strong style={{ color: 'var(--text-primary)' }}>The Odin Project Foundations</strong>.
          </p>
        </article>
      </section>
    </div>
  );
}
