import { Link, useParams } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import { TechnologyTags } from '../components/TechnologyTags';
import { FeatureList } from '../components/FeatureList';
import { ProjectLinks } from '../components/ProjectLinks';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="card">
        <h1 style={{ margin: '0 0 0.5rem' }}>Project Not Found</h1>
        <p style={{ color: 'var(--text-secondary)' }}>No project matched "{slug}".</p>
        <Link to="/projects" className="btn btn-secondary">
          Back to Projects
        </Link>
      </section>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <span className="badge">{project.classification}</span>
          <h1 style={{ margin: '0.75rem 0 0.4rem' }}>{project.title}</h1>
          <p style={{ margin: 0, color: 'var(--accent-bright)', fontWeight: 500 }}>{project.tagline}</p>
        </div>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{project.overview}</p>
        <TechnologyTags technologies={project.technologies} />
        <ProjectLinks liveUrl={project.liveUrl} liveLabel={project.liveLabel} githubUrl={project.githubUrl} />
      </section>

      <section className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        <article className="card">
          <h2 style={{ margin: '0 0 0.6rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>Problem Statement</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{project.problemStatement}</p>
        </article>

        <article className="card">
          <h2 style={{ margin: '0 0 0.6rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>Objectives</h2>
          <FeatureList items={project.objectives} />
        </article>
      </section>

      <section className="card">
        <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>Verified Features</h2>
        <FeatureList items={project.features} />
      </section>

      <section className="card">
        <h2 style={{ margin: '0 0 0.6rem', fontSize: '1.15rem', color: 'var(--accent-bright)' }}>
          Implementation &amp; Architecture
        </h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{project.architecture}</p>
        {project.setupInstructions && (
          <pre
            style={{
              margin: '1rem 0 0',
              padding: '0.85rem',
              borderRadius: 'var(--radius-sm)',
              background: '#070709',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: '#e4e4e7',
              overflowX: 'auto',
            }}
          >
            {project.setupInstructions}
          </pre>
        )}
      </section>

      <div>
        <Link to="/projects" className="btn btn-secondary">
          ← Back to Projects
        </Link>
      </div>
    </div>
  );
}
