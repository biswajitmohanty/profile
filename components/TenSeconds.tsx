'use client';

import { useEffect, useState } from 'react';

export default function TenSeconds() {
  const [elapsed, setElapsed] = useState<number | null>(null);
  const running = elapsed !== null && elapsed < 10;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setElapsed((s) => (s ?? 0) + 1), 1000);
    return () => clearTimeout(id);
  }, [running, elapsed]);

  return (
    <div>
      <div className="h-16 overflow-hidden bg-empty sm:h-20" aria-hidden="true">
        {elapsed !== null && <div className="fill h-full origin-left bg-sun" />}
      </div>
      <div className="mt-3 flex items-center justify-between gap-4">
        <p className="text-muted" role="status">
          {elapsed === null && 'The time a SEPA Instant payment has to arrive.'}
          {running && 'The payment is on its way.'}
          {elapsed === 10 && 'Time’s up. The money should be there.'}
        </p>
        <button
          onClick={() => setElapsed(0)}
          disabled={running}
          className="button shrink-0 border-2 border-ink tabular-nums disabled:border-line"
        >
          {elapsed === null ? 'Run 10 seconds' : running ? `${elapsed} s` : 'Run again'}
        </button>
      </div>
    </div>
  );
}
