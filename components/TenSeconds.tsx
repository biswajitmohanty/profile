'use client';

import { useEffect, useState } from 'react';

export default function TenSeconds() {
  const [run, setRun] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!run) return;
    const started = performance.now();
    const id = setInterval(() => {
      const seconds = Math.min(10, Math.floor((performance.now() - started) / 1000));
      setElapsed(seconds);
      if (seconds === 10) clearInterval(id);
    }, 100);
    return () => clearInterval(id);
  }, [run]);

  const start = () => {
    setElapsed(0);
    setRun((n) => n + 1);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <p className="figure-number" aria-hidden="true">
          {run ? elapsed : 10} {(run ? elapsed : 10) === 1 ? 'second' : 'seconds'}
        </p>
        <button onClick={start} className="button needs-js min-w-36 border-2 border-ink">
          {run ? 'Restart' : 'Start the clock'}
        </button>
      </div>
      <div key={run} className="cells" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="relative h-16 bg-empty sm:h-24">
            {run > 0 && <div className="fill absolute inset-0 bg-sun" style={{ animationDelay: `${i}s` }} />}
            <span className={`relative block p-1.5 text-sm tabular-nums sm:p-2.5 sm:text-base ${run && elapsed >= i ? 'text-on-sun' : ''}`}>
              {i + 1}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-lg" role="status">
        {!run && 'How long a SEPA Instant transfer has to arrive. Run it in real time.'}
        {run > 0 && elapsed < 10 && 'The money is on its way.'}
        {run > 0 && elapsed === 10 && 'Time’s up. The money should be there by now.'}
      </p>
    </div>
  );
}
