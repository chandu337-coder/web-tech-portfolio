import { useState } from 'react';
import { SourceFile } from '../types/assignment';
import { CopyCodeButton } from './CopyCodeButton';

interface CodeViewerProps {
  files: SourceFile[];
}

export function CodeViewer({ files }: CodeViewerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = files[activeIndex] ?? files[0];

  if (!current) return null;

  return (
    <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: '#070709' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          padding: '0.6rem 0.9rem',
          background: 'var(--bg-elevated)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {files.map((file, idx) => (
            <button
              key={file.filename}
              type="button"
              onClick={() => setActiveIndex(idx)}
              style={{
                padding: '0.3rem 0.7rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid',
                borderColor: idx === activeIndex ? 'var(--border-accent)' : 'transparent',
                background: idx === activeIndex ? 'rgba(245, 158, 11, 0.14)' : 'transparent',
                color: idx === activeIndex ? 'var(--accent-bright)' : 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              {file.filename}
            </button>
          ))}
        </div>
        <CopyCodeButton code={current.content} />
      </div>

      <pre
        style={{
          margin: 0,
          padding: '1rem',
          overflowX: 'auto',
          maxHeight: '520px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.84rem',
          lineHeight: 1.55,
          color: '#e4e4e7',
        }}
      >
        <code>{current.content}</code>
      </pre>
    </div>
  );
}
