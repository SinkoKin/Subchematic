import { useState } from 'react';

export function ShareButton({ title, className = '' }: { title: string; className?: string }) {
  const [status, setStatus] = useState('SHARE');

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setStatus('LINK COPIED');
        window.setTimeout(() => setStatus('SHARE'), 2200);
      }
    } catch {
      setStatus('SHARE');
    }
  };

  return (
    <button type="button" className={`action action--outline ${className}`.trim()} onClick={share}>
      <span className="action__label">{status}</span>
      <span aria-hidden="true">↗</span>
    </button>
  );
}
