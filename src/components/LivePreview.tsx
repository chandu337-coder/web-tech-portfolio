import { Assignment } from '../types/assignment';

interface LivePreviewProps {
  assignment: Assignment;
}

function buildSrcDoc(assignment: Assignment): string {
  const htmlFile = assignment.sourceFiles.find((f) => f.filename.endsWith('.html'));
  const cssFiles = assignment.sourceFiles.filter((f) => f.filename.endsWith('.css'));
  const jsFiles = assignment.sourceFiles.filter((f) => f.filename.endsWith('.js'));

  let html = htmlFile?.content ?? '<p>No HTML file available for preview.</p>';

  if (cssFiles.length > 0) {
    const styles = cssFiles.map((c) => `<style>${c.content}</style>`).join('\n');
    html = html.includes('</head>') ? html.replace('</head>', `${styles}</head>`) : `${styles}\n${html}`;
  }

  if (jsFiles.length > 0) {
    const scripts = jsFiles.map((j) => `<script>${j.content}<\/script>`).join('\n');
    html = html.includes('</body>') ? html.replace('</body>', `${scripts}</body>`) : `${html}\n${scripts}`;
  }

  return html;
}

export function LivePreview({ assignment }: LivePreviewProps) {
  if (assignment.previewType !== 'iframe') {
    return (
      <div className="card" style={{ background: 'var(--bg-elevated)' }}>
        <h3 style={{ margin: '0 0 0.5rem', color: 'var(--accent-bright)', fontSize: '1rem' }}>
          Execution &amp; Preview Notes
        </h3>
        <p style={{ margin: '0 0 0.75rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          {assignment.previewType === 'backend-instructions'
            ? 'This is a server-side Node.js / Express program and cannot be executed directly inside a static browser.'
            : 'This is a multi-file Vite + React project. Run it locally to interact with the full application.'}
        </p>
        {assignment.setupInstructions && (
          <pre
            style={{
              margin: 0,
              padding: '0.75rem',
              borderRadius: 'var(--radius-sm)',
              background: '#070709',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: '#e4e4e7',
              overflowX: 'auto',
            }}
          >
            {assignment.setupInstructions}
          </pre>
        )}
      </div>
    );
  }

  return (
    <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: '#ffffff' }}>
      <iframe
        title={`Live preview for ${assignment.title}`}
        srcDoc={buildSrcDoc(assignment)}
        sandbox="allow-scripts"
        style={{ width: '100%', height: '380px', border: 'none', display: 'block' }}
      />
    </div>
  );
}
