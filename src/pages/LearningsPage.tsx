import { Link } from 'react-router-dom';
import { LEARNING_TOPICS } from '../data/learnings';
import { ASSIGNMENTS } from '../data/assignments';

export function LearningsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <section className="card">
        <span className="badge">Web Technology Curriculum</span>
        <h1 style={{ margin: '0.75rem 0 0.5rem' }}>Learnings</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)', maxWidth: '68ch' }}>
          Core Web Technology topics studied during 3rd Semester CSE, linked directly to their executed lab programs.
        </p>
      </section>

      <section className="grid-cards">
        {LEARNING_TOPICS.map((topic) => {
          const count = ASSIGNMENTS.filter((a) => a.category === topic.category).length;
          return (
            <Link key={topic.slug} to={`/learnings/${topic.slug}`} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge">{topic.title}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{count} items</span>
              </div>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem', flex: 1 }}>{topic.summary}</p>
              <span style={{ fontSize: '0.82rem', color: 'var(--accent-bright)', fontWeight: 600 }}>
                Explore topic →
              </span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
