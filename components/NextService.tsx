'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getNextService, type NextService, type ServiceRow } from '@/lib/schedule';

// Worked out in the browser so it is always current, even on pages built ahead of time.
function useNextService(): NextService | null {
  const [next, setNext] = useState<NextService | null>(null);
  useEffect(() => {
    const tick = () => setNext(getNextService());
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);
  return next;
}

/** The live line at the top of the home page: what is next on the church calendar. */
export function NextServiceLine() {
  const next = useNextService();
  return (
    <div className="sh-next-slot">
      {next && (
        <Link href="/events" className="sh-next" data-status={next.status}>
          <span className="sh-next-dot" aria-hidden="true" />
          <span className="sh-next-label">{next.label}</span>
          <strong>{next.headline}</strong>
          {next.detail && <span className="sh-next-detail">{next.detail}</span>}
        </Link>
      )}
    </div>
  );
}

/** A small marker on the weekly times row that comes next. */
export function NextMarker({ row }: { row: ServiceRow }) {
  const next = useNextService();
  if (!next || next.row !== row) return null;
  const text = next.status === 'now' ? 'Happening now' : next.status === 'today' ? 'Next, today' : next.status === 'tomorrow' ? 'Next, tomorrow' : 'Next';
  return <em className="sh-times-next" data-status={next.status}>{text}</em>;
}
