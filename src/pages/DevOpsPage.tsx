import { Link } from 'react-router-dom';

export function DevOpsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <section className="card">
        <span className="badge">DevOps &amp; Tooling</span>
        <h1 style={{ margin: '0.75rem 0 0.5rem' }}>DevOps</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)', maxWidth: '68ch' }}>
          Version control, build tooling, and deployment practices used across my Web Technology coursework and
          projects.
        </p>
      </section>

      <section className="grid-cards">
        <article className="card">
          <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', color: 'var(--accent-bright)' }}>
            Git &amp; GitHub Workflow
          </h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Source code is versioned and hosted on GitHub (
            <a
              href="https://github.com/Chandu337coder"
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--accent-bright)', textDecoration: 'underline' }}
            >
              Chandu337coder
            </a>
            ) across repositories including <code>mlfq-sim</code>, <code>mlfq-simulation</code>, and{' '}
            <code>dbm-connectivity</code>.
          </p>
        </article>

        <article className="card">
          <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', color: 'var(--accent-bright)' }}>
            Build &amp; Deployment
          </h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            React + Vite applications are bundled for production with TypeScript type-checking (
            <code>tsc -b &amp;&amp; vite build</code>). Live deployments include CivicFix on Vercel with an Express
            API on Render.
          </p>
        </article>

        <article className="card">
          <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', color: 'var(--accent-bright)' }}>
            DevOps Certificates
          </h2>
          <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            No DevOps certificate files or terminal evidence were included in the supplied coursework archive. Verified
            DevOps certificates will be added here if supplied later.
          </p>
          <Link to="/certificates" className="btn btn-secondary">
            View Certificates
          </Link>
        </article>
      </section>
    </div>
  );
}
