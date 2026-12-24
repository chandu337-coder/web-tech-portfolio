interface ProjectLinksProps {
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
}

export function ProjectLinks({ liveUrl, liveLabel = 'Live Demo', githubUrl }: ProjectLinksProps) {
  if (!liveUrl && !githubUrl) return null;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
      {liveUrl && (
        <a href={liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
          {liveLabel}
        </a>
      )}
      {githubUrl && (
        <a href={githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
          View on GitHub
        </a>
      )}
    </div>
  );
}
