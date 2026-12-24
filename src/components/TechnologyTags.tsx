interface TechnologyTagsProps {
  technologies: string[];
}

export function TechnologyTags({ technologies }: TechnologyTagsProps) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
      {technologies.map((tech) => (
        <span
          key={tech}
          style={{
            padding: '0.25rem 0.65rem',
            borderRadius: '999px',
            fontSize: '0.78rem',
            fontFamily: 'var(--font-mono)',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}
        >
          {tech}
        </span>
      ))}
    </div>
  );
}
