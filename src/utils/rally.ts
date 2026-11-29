import type { Rally } from '../services/teamService';

export const SEASON = 2027;

export type RallyStatus = 'open' | 'locked' | 'finished';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Selection locks at start_date; the rally counts as finished once its final day is over. */
export const getRallyStatus = (rally: Pick<Rally, 'start_date' | 'end_date'>, now = new Date()): RallyStatus => {
  const start = new Date(rally.start_date).getTime();
  const end = new Date(rally.end_date).getTime() + DAY_MS;
  const t = now.getTime();
  if (t < start) return 'open';
  if (t < end) return 'locked';
  return 'finished';
};

export const isRallyOpen = (rally: Pick<Rally, 'start_date' | 'end_date'>) => getRallyStatus(rally) === 'open';

/** The calendar date as stored by the backend (YYYY-MM-DD), independent of the viewer's timezone. */
export const toDateInput = (iso: string) => iso.slice(0, 10);

export const formatDate = (iso: string) =>
  new Date(`${toDateInput(iso)}T00:00:00Z`).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

export const formatDateRange = (start: string, end: string) => `${formatDate(start)} – ${formatDate(end)}`;

export const sortByStart = (rallies: Rally[]) =>
  [...rallies].sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime());
