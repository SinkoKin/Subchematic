type EmblemProps = {
  className?: string;
  title?: string;
};

function Star() {
  return (
    <g className="emblem__star">
      <path d="M0 -6V-2M0 2V6M-6 0H-2M2 0H6" stroke="currentColor" strokeWidth="1.1" />
    </g>
  );
}

export function Emblem({ className = '', title }: EmblemProps) {
  return (
    <span
      className={`emblem ${className}`.trim()}
      role="img"
      aria-label={title ?? 'Subschematic seal — a ring of figures holding hands, bursts between them'}
    >
      <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="94" stroke="currentColor" strokeOpacity="0.24" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="79" stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.6" />
        {Array.from({ length: 8 }).map((_, index) => (
          <g key={index} transform={`rotate(${index * 45} 100 100)`}>
            <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
              <circle cx="100" cy="31" r="4.2" fill="currentColor" stroke="none" />
              <path d="M100 36v17" />
              <path d="M90.5 42.5h19" />
              <path d="M100 53l-6 12M100 53l6 12" />
            </g>
            <g transform="rotate(22.5 100 100)" style={{ color: 'var(--lime)' }}>
              <g transform="translate(100 12)">
                <Star />
              </g>
            </g>
          </g>
        ))}
        <circle cx="100" cy="100" r="2.4" fill="var(--lime)" />
        <path d="M100 8v5M100 187v5M8 100h5M187 100h5" stroke="currentColor" strokeOpacity="0.5" strokeWidth="0.8" />
      </svg>
    </span>
  );
}
