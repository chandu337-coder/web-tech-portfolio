import { Link, useParams } from 'react-router-dom';
import { ASSIGNMENTS } from '../data/assignments';
import { CodeViewer } from '../components/CodeViewer';
import { LivePreview } from '../components/LivePreview';

export function AssignmentDetailPage() {
  const { slug } = useParams();
  const index = ASSIGNMENTS.findIndex((a) => a.slug === slug);
  const assignment = index >= 0 ? ASSIGNMENTS[index] : undefined;

  if (!assignment) {
    return (
      <section className="card">
        <h1 style={{ margin: '0 0 0.5rem' }}>Assignment Not Found</h1>
        <p style={{ color: 'var(--text-secondary)' }}>No assignment matched "{slug}".</p>
        <Link to="/assignments" className="btn btn-secondary">
          Back to Assignments
        </Link>
      </section>
    );
  }

  const prev = index > 0 ? ASSIGNMENTS[index - 1] : null;
  const next = index < ASSIGNMENTS.length - 1 ? ASSIGNMENTS[index + 1] : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <section className="card">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.75rem' }}>
          <span className="badge">{assignment.category}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {assignment.programNumber}
          </span>
        </div>
        <h1 style={{ margin: '0 0 0.75rem' }}>{assignment.title}</h1>
        <p style={{ margin: '0 0 0.5rem', color: 'var(--text-primary)' }}>
          <strong>Objective:</strong> {assignment.objective}
        </p>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{assignment.explanation}</p>
        {assignment.relatedAssets && assignment.relatedAssets.length > 0 && (
          <p style={{ margin: '0.75rem 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Related document(s) in archive: {assignment.relatedAssets.join(', ')}
          </p>
        )}
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
          {assignment.previewType === 'iframe' ? 'Live Preview' : 'Setup & Execution'}
        </h2>
        <LivePreview assignment={assignment} />
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Complete Source Code</h2>
        <CodeViewer files={assignment.sourceFiles} />
      </section>

      <nav
        aria-label="Assignment navigation"
        style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem' }}
      >
        {prev ? (
          <Link to={`/assignments/${prev.slug}`} className="btn btn-secondary">
            ← {prev.programNumber}: {prev.title}
          </Link>
        ) : (
          <Link to="/assignments" className="btn btn-secondary">
            ← All Assignments
          </Link>
        )}
        {next && (
          <Link to={`/assignments/${next.slug}`} className="btn btn-secondary">
            {next.programNumber}: {next.title} →
          </Link>
        )}
      </nav>
    </div>
  );
}
