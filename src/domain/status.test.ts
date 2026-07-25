import { computeStatus, isCommunityVerified, STATUS_LABEL, DEFAULT_DECAY_MONTHS } from './status';
import type { Place } from '@/types';

const NOW = '2027-04-02';

function place(
  overrides: Partial<Pick<Place, 'confirmations' | 'decayMonths'>>,
): Pick<Place, 'confirmations' | 'decayMonths'> {
  return {
    confirmations: [],
    decayMonths: DEFAULT_DECAY_MONTHS,
    ...overrides,
  };
}

describe('computeStatus', () => {
  it('returns unknown when there are no confirmations', () => {
    expect(computeStatus(place({ confirmations: [] }), NOW)).toBe('unknown');
  });

  it('returns verified for a single confirmation within the decay window', () => {
    const p = place({ confirmations: [{ userId: 'u1', date: '2027-01-10' }] });
    expect(computeStatus(p, NOW)).toBe('verified');
  });

  it('returns stale when the newest confirmation is older than the decay window', () => {
    const p = place({ confirmations: [{ userId: 'u1', date: '2026-03-01' }] });
    expect(computeStatus(p, NOW)).toBe('stale');
  });

  it('returns stale exactly at the decay boundary (>= decayMonths months old)', () => {
    // NOW - 9 months exactly
    const p = place({ confirmations: [{ userId: 'u1', date: '2026-07-02' }] });
    expect(computeStatus(p, NOW)).toBe('stale');
  });

  it('returns verified just inside the decay boundary', () => {
    const p = place({ confirmations: [{ userId: 'u1', date: '2026-07-03' }] });
    expect(computeStatus(p, NOW)).toBe('verified');
  });

  it('returns avoid when any confirmation carries reacted, even if otherwise fresh', () => {
    const p = place({
      confirmations: [
        { userId: 'u1', date: '2027-03-01' },
        { userId: 'u2', date: '2027-03-15', reacted: true },
      ],
    });
    expect(computeStatus(p, NOW)).toBe('avoid');
  });

  it('avoid overrides even multiple fresh independent confirmations', () => {
    const p = place({
      confirmations: [
        { userId: 'u1', date: '2027-03-01' },
        { userId: 'u2', date: '2027-03-15' },
        { userId: 'u1', date: '2026-06-01', reacted: true },
      ],
    });
    expect(computeStatus(p, NOW)).toBe('avoid');
  });

  it('picks the newest confirmation when determining decay, regardless of array order', () => {
    const p = place({
      confirmations: [
        { userId: 'u1', date: '2027-03-01' },
        { userId: 'u2', date: '2025-01-01' },
      ],
    });
    expect(computeStatus(p, NOW)).toBe('verified');
  });

  it('defaults asOfIso to now when not provided', () => {
    const p = place({ confirmations: [{ userId: 'u1', date: new Date().toISOString() }] });
    expect(computeStatus(p)).toBe('verified');
  });
});

describe('isCommunityVerified', () => {
  it('is false when status is not verified', () => {
    expect(isCommunityVerified(place({ confirmations: [] }), NOW)).toBe(false);
    const stale = place({ confirmations: [{ userId: 'u1', date: '2026-01-01' }] });
    expect(isCommunityVerified(stale, NOW)).toBe(false);
  });

  it('is false with only one independent confirmer, even if fresh', () => {
    const p = place({
      confirmations: [
        { userId: 'u1', date: '2027-01-01' },
        { userId: 'u1', date: '2027-02-01' },
      ],
    });
    expect(isCommunityVerified(p, NOW)).toBe(false);
  });

  it('is true with >= 2 independent confirmers and at least one fresh', () => {
    const p = place({
      confirmations: [
        { userId: 'u1', date: '2026-09-01' },
        { userId: 'u2', date: '2027-02-01' },
      ],
    });
    expect(isCommunityVerified(p, NOW)).toBe(true);
  });

  it('is false when both independent confirmers are stale', () => {
    const p = place({
      confirmations: [
        { userId: 'u1', date: '2025-01-01' },
        { userId: 'u2', date: '2025-02-01' },
      ],
    });
    expect(isCommunityVerified(p, NOW)).toBe(false);
  });
});

describe('STATUS_LABEL', () => {
  it('has a human label for every status', () => {
    expect(STATUS_LABEL.unknown).toBe('Not yet confirmed');
    expect(STATUS_LABEL.verified).toBe('Verified');
    expect(STATUS_LABEL.stale).toContain('Stale');
    expect(STATUS_LABEL.avoid).toBe('Avoid');
  });
});
