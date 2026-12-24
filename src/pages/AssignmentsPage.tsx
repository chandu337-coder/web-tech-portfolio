import { useMemo, useState } from 'react';
import { ASSIGNMENTS } from '../data/assignments';
import { CategoryFilter, CategoryOption } from '../components/CategoryFilter';
import { SearchBar } from '../components/SearchBar';
import { AssignmentList } from '../components/AssignmentList';

export function AssignmentsPage() {
  const [category, setCategory] = useState<CategoryOption>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ASSIGNMENTS.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.programNumber.toLowerCase().includes(q) ||
        item.sourceFiles.some((f) => f.filename.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <section className="card">
        <span className="badge">Complete Coursework ({ASSIGNMENTS.length} items)</span>
        <h1 style={{ margin: '0.75rem 0 0.5rem' }}>Assignments &amp; Lab Programs</h1>
        <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)', maxWidth: '68ch' }}>
          Browse all inventoried HTML, CSS &amp; Bootstrap, JavaScript, Node.js &amp; Express, and React coursework
          with complete original source code and live previews where supported.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <SearchBar value={query} onChange={setQuery} />
          <CategoryFilter selected={category} onSelect={setCategory} />
        </div>
      </section>

      <AssignmentList assignments={filtered} />
    </div>
  );
}
