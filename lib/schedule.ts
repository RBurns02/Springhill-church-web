import { events } from '@/lib/events';

// One schedule feeds the calendar, the "next service" line and the service times.
// Regular services come from the weekly pattern below. Special dates come from
// lib/events.ts. A date in OVERRIDES replaces that day's regular services.

export interface CalEvent {
  title: string;
  time: string;
  type: 'regular' | 'special';
  href?: string; // the event's own page, for special dates
}

const SPECIAL: Record<string, CalEvent[]> = {};
for (const event of events) {
  const key = event.expires.toISOString().slice(0, 10);
  (SPECIAL[key] ??= []).push({ title: event.title, time: event.time, type: 'special', href: event.detailsUrl ?? `/events/${event.slug}` });
}

function recurringFor(date: Date): CalEvent[] {
  const dow = date.getDay();
  const dom = date.getDate();
  const list: CalEvent[] = [];

  if (dow === 0) {
    if (dom <= 7) {
      list.push({ title: 'Friends & Family Service', time: '2:00 PM', type: 'regular' });
    } else {
      list.push({ title: 'Morning Service', time: '10:00 AM', type: 'regular' });
      list.push({ title: 'Evening Service', time: '6:00 PM', type: 'regular' });
    }
  }
  if (dow === 3) list.push({ title: 'Wednesday Service', time: '7:30 PM', type: 'regular' });

  return list;
}

// Overrides replace ALL recurring events for that date
const OVERRIDES: Record<string, CalEvent[]> = {
  '2026-06-21': [{ title: "Father's Day Service", time: '10:00 AM', type: 'special' }],
  '2026-06-28': [{ title: 'Sunday Service', time: '2:00 PM', type: 'special' }],
  '2026-07-05': [{ title: 'Lake Service', time: '10:00 AM', type: 'special' }],
  '2026-07-12': [{ title: 'Merge Service', time: '12:00 PM', type: 'special' }],
  // The November 25 Wednesday service is moved to Tuesday, November 24.
  '2026-11-25': [],
  // Confirmed special services replace the usual Sunday entries on these dates.
  '2026-12-06': SPECIAL['2026-12-06'] ?? recurringFor(new Date(2026, 11, 6)),
  '2026-12-13': SPECIAL['2026-12-13'] ?? recurringFor(new Date(2026, 11, 13)),
};

export function dateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function eventsFor(date: Date): CalEvent[] {
  const key = dateKey(date);
  // A special-service override takes the place of that day's recurring services.
  if (OVERRIDES[key]) return OVERRIDES[key];
  return [...recurringFor(date), ...(SPECIAL[key] ?? [])];
}

/* ── Next service ─────────────────────────────────────────────────────────── */

const TZ = 'America/Chicago';
const SERVICE_MINUTES = 90; // how long a gathering counts as "happening now"
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

type Wall = { y: number; m: number; d: number; h: number; min: number };

// The church's wall-clock time, whatever time zone the visitor is in.
function churchWall(now: Date): Wall {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find(part => part.type === type)?.value ?? 0);
  return { y: get('year'), m: get('month'), d: get('day'), h: get('hour'), min: get('minute') };
}

// The real moment a church wall-clock time happens, with daylight saving handled.
function churchInstant(y: number, m: number, d: number, h: number, min: number): number {
  const wanted = Date.UTC(y, m - 1, d, h, min);
  let guess = wanted;
  for (let i = 0; i < 2; i++) {
    const w = churchWall(new Date(guess));
    guess += wanted - Date.UTC(w.y, w.m - 1, w.d, w.h, w.min);
  }
  return guess;
}

function startOf(time: string): { h: number; min: number } | null {
  const match = time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return null;
  const pm = match[3].toUpperCase() === 'PM';
  const hour = Number(match[1]) % 12 + (pm ? 12 : 0);
  return { h: hour, min: Number(match[2]) };
}

export type ServiceRow = 'sunday' | 'first-sunday' | 'wednesday';

export interface NextService {
  kind: 'service' | 'event';
  row: ServiceRow | null;      // which line of the weekly times this is, if any
  status: 'now' | 'today' | 'tomorrow' | 'later';
  label: string;               // "Next service", "Coming up", "Happening now"
  headline: string;            // "Tomorrow at 7:30 PM", "Sunday at 10:00 AM", or the title while it is happening
  detail: string;              // "Wednesday, December 23", "in 2 hr 30 min", or a special event's title
}

const ROWS: Record<string, ServiceRow> = {
  'Morning Service': 'sunday', 'Evening Service': 'sunday',
  'Friends & Family Service': 'first-sunday', 'Wednesday Service': 'wednesday',
};

function countdown(minutes: number): string {
  if (minutes < 60) return `in ${Math.max(1, minutes)} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 || hours >= 6 ? `in ${hours} hr` : `in ${hours} hr ${rest} min`;
}

/** The next gathering on the church calendar, in church local time. Looks three weeks ahead. */
export function getNextService(now: Date = new Date()): NextService | null {
  const wall = churchWall(now);
  const nowMs = now.getTime();

  for (let offset = 0; offset < 21; offset++) {
    const day = new Date(wall.y, wall.m - 1, wall.d + offset);
    const candidates = eventsFor(day)
      .map(event => ({ event, start: startOf(event.time) }))
      .filter((c): c is { event: CalEvent; start: { h: number; min: number } } => c.start !== null)
      .sort((a, b) => a.start.h * 60 + a.start.min - (b.start.h * 60 + b.start.min));

    for (const { event, start } of candidates) {
      const startMs = churchInstant(day.getFullYear(), day.getMonth() + 1, day.getDate(), start.h, start.min);
      if (nowMs >= startMs + SERVICE_MINUTES * 60000) continue;

      const live = nowMs >= startMs;
      const minutes = Math.round((startMs - nowMs) / 60000);
      const clock = `${start.h % 12 || 12}:${String(start.min).padStart(2, '0')} ${start.h >= 12 ? 'PM' : 'AM'}`;
      const dayName = DAYS[day.getDay()];
      const monthDay = `${MONTHS[day.getMonth()]} ${day.getDate()}`;
      const status = live ? 'now' : offset === 0 ? 'today' : offset === 1 ? 'tomorrow' : 'later';
      const kind = event.type === 'regular' || /service/i.test(event.title) ? 'service' : 'event';
      const special = event.type === 'special';

      return {
        kind,
        row: event.type === 'regular' ? ROWS[event.title] ?? null : null,
        status,
        label: live ? 'Happening now' : kind === 'service' ? 'Next service' : 'Coming up',
        headline: live ? event.title
          : status === 'today' ? `Today at ${clock}`
          : status === 'tomorrow' ? `Tomorrow at ${clock}`
          : `${dayName} at ${clock}`,
        detail: live ? ''
          : special ? event.title
          : status === 'today' ? countdown(minutes)
          : status === 'tomorrow' ? `${dayName}, ${monthDay}`
          : monthDay,
      };
    }
  }
  return null;
}

/* ── Coming up ────────────────────────────────────────────────────────────── */

export interface GatheringDay {
  key: string;       // 2026-12-23
  weekday: string;   // Wednesday
  month: string;     // December
  day: number;       // 23
  items: { title: string; time: string; special: boolean; href?: string }[];
}

/** The next few days with a gathering on the calendar, in church local time. Finished gatherings drop off. */
export function getGatheringDays(now: Date = new Date(), count = 3): GatheringDay[] {
  const wall = churchWall(now);
  const nowMs = now.getTime();
  const days: GatheringDay[] = [];

  for (let offset = 0; offset < 28 && days.length < count; offset++) {
    const day = new Date(wall.y, wall.m - 1, wall.d + offset);
    const items = eventsFor(day)
      .map(event => ({ event, start: startOf(event.time) }))
      .filter(({ start }) => {
        if (!start) return true; // an all-day entry stays listed for its day
        const startMs = churchInstant(day.getFullYear(), day.getMonth() + 1, day.getDate(), start.h, start.min);
        return nowMs < startMs + SERVICE_MINUTES * 60000;
      })
      .sort((a, b) => (a.start ? a.start.h * 60 + a.start.min : -1) - (b.start ? b.start.h * 60 + b.start.min : -1))
      .map(({ event }) => ({ title: event.title, time: event.time, special: event.type === 'special', href: event.href }));

    if (items.length > 0) {
      days.push({ key: dateKey(day), weekday: DAYS[day.getDay()], month: MONTHS[day.getMonth()], day: day.getDate(), items });
    }
  }
  return days;
}
