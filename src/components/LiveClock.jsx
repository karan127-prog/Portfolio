import { useEffect, useState } from 'react';

function formatIST(showSeconds) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    ...(showSeconds ? { second: '2-digit' } : {}),
    hour12: true,
  })
    .format(new Date())
    .toUpperCase();
}

export default function LiveClock({ compact = false, className = '' }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => setTime(formatIST(!compact));
    update();
    const timer = setInterval(update, compact ? 15000 : 1000);
    return () => clearInterval(timer);
  }, [compact]);

  if (!time) return null;

  return (
    <span
      className={`inline-flex items-center gap-2 font-mono tabular-nums ${className}`}
      title="Local time in Rewari, Haryana (IST)"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#c084fc] shadow-[0_0_8px_rgba(192,132,252,0.95)] animate-pulse" />
      <span>
        {compact ? `IN · ${time} IST` : `Rewari, IN · ${time} IST`}
      </span>
    </span>
  );
}
