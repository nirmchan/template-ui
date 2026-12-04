/**
 * Date helpers for the Workflows page.
 *
 * The agent sends timestamps as ISO strings, but also placeholders such as
 * "never" or "None" when a schedule has not run yet. Anything that does not
 * parse as a date renders as "--" instead of "Invalid Date" / "NaNd ago".
 */

const EMPTY = '--';

function parse(d?: string | null): Date | null {
  if (!d) return null;
  const date = new Date(d);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(d?: string | null): string {
  const date = parse(d);
  return date ? date.toLocaleString() : EMPTY;
}

export function relativeTime(d?: string | null, now: number = Date.now()): string {
  const date = parse(d);
  if (!date) return EMPTY;
  const mins = Math.floor((now - date.getTime()) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}
