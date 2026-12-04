import { describe, expect, it } from 'vitest';
import { formatDate, relativeTime } from './workflowTime';

const NOW = Date.parse('2026-12-04T12:00:00Z');

describe('relativeTime', () => {
  it.each([undefined, null, '', 'never', 'None', 'not-a-date'])(
    'renders "--" for %s (B35: was "NaNd ago")',
    (value) => {
      expect(relativeTime(value as string | null | undefined, NOW)).toBe('--');
    },
  );

  it('formats recent and older times', () => {
    expect(relativeTime('2026-12-04T11:59:40Z', NOW)).toBe('just now');
    expect(relativeTime('2026-12-04T11:55:00Z', NOW)).toBe('5m ago');
    expect(relativeTime('2026-12-04T09:00:00Z', NOW)).toBe('3h ago');
    expect(relativeTime('2026-12-01T12:00:00Z', NOW)).toBe('3d ago');
  });

  it('accepts the agent format with a space and offset', () => {
    expect(relativeTime('2026-12-04 11:30:00+00:00', NOW)).toBe('30m ago');
  });
});

describe('formatDate', () => {
  it.each([undefined, null, '', 'never', 'None'])('renders "--" for %s', (value) => {
    expect(formatDate(value as string | null | undefined)).toBe('--');
  });

  it('formats a valid timestamp', () => {
    expect(formatDate('2026-12-04T11:34:00Z')).not.toBe('--');
  });
});
