import { useState } from 'react';

interface CopyCodeButtonProps {
  code: string;
}

export function CopyCodeButton({ code }: CopyCodeButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" className="btn btn-secondary" onClick={handleCopy} style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>
      {copied ? 'Copied!' : 'Copy Code'}
    </button>
  );
}
