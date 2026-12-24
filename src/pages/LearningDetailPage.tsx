import { Link, useParams } from 'react-router-dom';
import { LEARNING_TOPICS } from '../data/learnings';
import { ASSIGNMENTS } from '../data/assignments';
import { AssignmentList } from '../components/AssignmentList';

export function LearningDetailPage() {
  const { slug } = useParams();
  const topicIndex = LEARNING_TOPICS.findIndex((t) => t.slug === slug);
  const topic = topicIndex >= 0 ? LEARNING_TOPICS[topicIndex] : undefined;

  if (!topic) {
    return (
      <section className="card">
        <h1 style={{ margin: '0 0 0.5rem' }}>Topic Not Found</h1>
        <Link to="/learnings" className="btn btn-secondary">
          Back to Learnings
        </Link>
      </section>
    );
  }

  const related = ASSIGNMENTS.filter((a) => a.category === topic.category);
  const prev = topicIndex > 0 ? LEARNING_TOPICS[topicIndex - 1] : null;
  const next = topicIndex < LEARNING_TOPICS.length - 1 ? LEARNING_TOPICS[topicIndex + 1] : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <section className="card">
        <span className="badge">Learning Topic</span>
        <h1 style={{ margin: '0.75rem 0 0.5rem' }}>{topic.title}</h1>
        <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', maxWidth: '68ch' }}>{topic.summary}</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--text-secondary)', display: 'grid', gap: '0.35rem' }}>
          {topic.keyConcepts.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Related Programs ({related.length})</h2>
        <AssignmentList assignments={related} />
      </section>

      <nav style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem' }}>
        {prev ? (
          <Link to={`/learnings/${prev.slug}`} className="btn btn-secondary">
            ← {prev.title}
          </Link>
        ) : (
          <Link to="/learnings" className="btn btn-secondary">
            ← All Topics
          </Link>
        )}
        {next && (
          <Link to={`/learnings/${next.slug}`} className="btn btn-secondary">
            {next.title} →
          </Link>
        )}
      </nav>
    </div>
  );
}
