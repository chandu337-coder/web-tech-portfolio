import { PROJECTS } from '../data/projects';
import { ProjectGrid } from '../components/ProjectGrid';

export function ProjectsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <section className="card">
        <span className="badge">Projects Showcase ({PROJECTS.length})</span>
        <h1 style={{ margin: '0.75rem 0 0.5rem' }}>Projects</h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)', maxWidth: '68ch' }}>
          Full-stack and systems projects, clearly separated from Web Technology lab assignments.
        </p>
      </section>

      <ProjectGrid projects={PROJECTS} />
    </div>
  );
}
