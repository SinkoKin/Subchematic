import { useEffect, useState } from 'react';

function formatMarrakechTime() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Casablanca',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export function LocalTime({ className = '' }: { className?: string }) {
  const [time, setTime] = useState(formatMarrakechTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatMarrakechTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={`local-time ${className}`.trim()} aria-label={`Local time in Marrakech: ${time}`}>
      <span className="local-time__dot" aria-hidden="true" />
      MA {time}
    </span>
  );
}
