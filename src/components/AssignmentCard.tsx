import { Link } from 'react-router-dom';
import { Assignment } from '../types/assignment';

interface AssignmentCardProps {
  assignment: Assignment;
}

export function AssignmentCard({ assignment }: AssignmentCardProps) {
  return (
    <Link to={`/assignments/${assignment.slug}`} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
        <span className="badge">{assignment.category}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {assignment.programNumber}
        </span>
      </div>
      <h3 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--text-primary)' }}>{assignment.title}</h3>
      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', flex: 1 }}>{assignment.objective}</p>
      <div style={{ fontSize: '0.8rem', color: 'var(--accent-bright)', fontWeight: 600 }}>
        {assignment.sourceFiles.length} {assignment.sourceFiles.length === 1 ? 'file' : 'files'} →
      </div>
    </Link>
  );
}
