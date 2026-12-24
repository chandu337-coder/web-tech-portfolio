export function ContactPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <section className="card">
        <span className="badge">Get in Touch</span>
        <h1 style={{ margin: '0.75rem 0 0.5rem' }}>Contact</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)', maxWidth: '68ch' }}>
          Reach out directly via email or explore my repositories on GitHub.
        </p>
      </section>

      <section className="grid-cards">
        <article className="card">
          <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>Email</h2>
          <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            teluguthirta@gmail.com
          </p>
          <a href="mailto:teluguthirta@gmail.com" className="btn btn-primary">
            Send Email
          </a>
        </article>

        <article className="card">
          <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>GitHub</h2>
          <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            github.com/Chandu337coder
          </p>
          <a
            href="https://github.com/Chandu337coder"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            Visit GitHub Profile
          </a>
        </article>

        <article className="card">
          <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>
            Academic Details
          </h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            T. Thirta Chandra · KLE Technological University · School of Computer Science and Engineering · 3rd
            Semester, Division F · Roll No. 629
          </p>
        </article>
      </section>
    </div>
  );
}
