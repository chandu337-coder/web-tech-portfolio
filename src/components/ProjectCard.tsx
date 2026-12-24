import { Link } from 'react-router-dom';
import { Project } from '../data/projects';
import { TechnologyTags } from './TechnologyTags';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div>
        <span className="badge">{project.classification}</span>
        <h2 style={{ margin: '0.75rem 0 0.35rem', fontSize: '1.25rem', color: 'var(--text-primary)' }}>
          {project.title}
        </h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{project.tagline}</p>
      </div>

      <TechnologyTags technologies={project.technologies} />

      <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '0.6rem', paddingTop: '0.5rem' }}>
        <Link to={`/projects/${project.slug}`} className="btn btn-secondary">
          View Case Study
        </Link>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
            {project.liveLabel ?? 'Live Demo'}
          </a>
        )}
      </div>
    </article>
  );
}
