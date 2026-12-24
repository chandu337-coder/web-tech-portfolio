import { Assignment } from '../types/assignment';
import { AssignmentCard } from './AssignmentCard';

interface AssignmentListProps {
  assignments: Assignment[];
}

export function AssignmentList({ assignments }: AssignmentListProps) {
  if (assignments.length === 0) {
    return (
      <div className="card">
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>No assignments match your current filter or search.</p>
      </div>
    );
  }

  return (
    <div className="grid-cards">
      {assignments.map((item) => (
        <AssignmentCard key={item.id} assignment={item} />
      ))}
    </div>
  );
}
