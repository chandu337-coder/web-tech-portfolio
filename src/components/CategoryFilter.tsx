import { AssignmentCategory } from '../types/assignment';

export type CategoryOption = 'All' | AssignmentCategory;

const CATEGORIES: CategoryOption[] = ['All', 'HTML', 'CSS & Bootstrap', 'JavaScript', 'Node.js & Express', 'React'];

interface CategoryFilterProps {
  selected: CategoryOption;
  onSelect: (category: CategoryOption) => void;
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }} role="group" aria-label="Filter by category">
      {CATEGORIES.map((cat) => {
        const active = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            className={active ? 'btn btn-primary' : 'btn btn-secondary'}
            style={{ padding: '0.45rem 0.9rem', fontSize: '0.84rem' }}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
