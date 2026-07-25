import {
  computePartyMath,
  aggregateWishes,
  kAnonymize,
  isDashboardUnlocked,
  formatCurrencyShort,
  clampPartySize,
  isSameWishMonth,
  findWishThisMonth,
  MIN_K_ANONYMITY,
  DEFAULT_DENSITY_GATE,
  MAX_PLAUSIBLE_PARTY_SIZE,
  MIN_PARTY_SIZE,
} from './partyMath';
import type { Wish } from '@/types';

describe('computePartyMath', () => {
  it('matches the June 2026 report figures (41 parties x 3.4 seats)', () => {
    const result = computePartyMath(41, 3.4, 22);
    expect(result.parties).toBe(41);
    expect(result.covers).toBe(139); // Math.round(41 * 3.4) = 139
    expect(result.estRevenue).toBe(139 * 22);
  });

  it('rounds covers to the nearest whole party', () => {
    expect(computePartyMath(10, 3.05, 20).covers).toBe(31);
  });
});

describe('aggregateWishes', () => {
  function wish(partySize: number): Wish {
    return { id: 'w', placeId: 'p', userId: 'u', partySize, date: '2027-01-01' };
  }

  it('returns zeros for an empty list', () => {
    expect(aggregateWishes([])).toEqual({ parties: 0, covers: 0, avgSeats: 0, estRevenue: 0 });
  });

  it('sums covers and averages seats per party', () => {
    const result = aggregateWishes([wish(2), wish(4), wish(3)]);
    expect(result.parties).toBe(3);
    expect(result.covers).toBe(9);
    expect(result.avgSeats).toBeCloseTo(3);
  });
});

describe('kAnonymize', () => {
  it('hides counts below the k threshold', () => {
    expect(kAnonymize(4)).toBeNull();
    expect(kAnonymize(0)).toBeNull();
  });

  it('shows counts at or above the k threshold', () => {
    expect(kAnonymize(MIN_K_ANONYMITY)).toBe(MIN_K_ANONYMITY);
    expect(kAnonymize(41)).toBe(41);
  });

  it('respects a custom minimum', () => {
    expect(kAnonymize(3, 3)).toBe(3);
    expect(kAnonymize(2, 3)).toBeNull();
  });
});

describe('isDashboardUnlocked', () => {
  it('is locked below the density gate', () => {
    expect(isDashboardUnlocked(149)).toBe(false);
  });

  it('is unlocked at or above the density gate', () => {
    expect(isDashboardUnlocked(DEFAULT_DENSITY_GATE)).toBe(true);
    expect(isDashboardUnlocked(690)).toBe(true);
  });

  it('respects a custom gate', () => {
    expect(isDashboardUnlocked(50, 50)).toBe(true);
    expect(isDashboardUnlocked(49, 50)).toBe(false);
  });
});

describe('clampPartySize', () => {
  it('floors below the minimum', () => {
    expect(clampPartySize(0)).toBe(MIN_PARTY_SIZE);
    expect(clampPartySize(-3)).toBe(MIN_PARTY_SIZE);
  });

  it('caps above the plausible maximum', () => {
    expect(clampPartySize(12)).toBe(MAX_PLAUSIBLE_PARTY_SIZE);
    expect(clampPartySize(999)).toBe(MAX_PLAUSIBLE_PARTY_SIZE);
  });

  it('passes through values already in range', () => {
    expect(clampPartySize(4)).toBe(4);
  });

  it('rounds fractional input', () => {
    expect(clampPartySize(3.6)).toBe(4);
  });
});

describe('isSameWishMonth', () => {
  it('is true for two dates in the same UTC month', () => {
    expect(isSameWishMonth('2027-03-01', '2027-03-28')).toBe(true);
  });

  it('is false across a month boundary', () => {
    expect(isSameWishMonth('2027-03-31', '2027-04-01')).toBe(false);
  });

  it('is false across a year boundary in the same numeric month', () => {
    expect(isSameWishMonth('2026-04-01', '2027-04-01')).toBe(false);
  });
});

describe('findWishThisMonth', () => {
  const wishes: Wish[] = [
    { id: 'w1', placeId: 'p1', userId: 'u1', partySize: 2, date: '2027-03-15' },
    { id: 'w2', placeId: 'p1', userId: 'u2', partySize: 4, date: '2027-04-01' },
    { id: 'w3', placeId: 'p2', userId: 'u1', partySize: 3, date: '2027-04-01' },
  ];

  it('finds an existing wish by the same user, for the same place, this month', () => {
    expect(findWishThisMonth(wishes, 'u2', 'p1', '2027-04-02')?.id).toBe('w2');
  });

  it('returns undefined when the only match is from a different month', () => {
    expect(findWishThisMonth(wishes, 'u1', 'p1', '2027-04-02')).toBeUndefined();
  });

  it('returns undefined for a different place or a different user', () => {
    expect(findWishThisMonth(wishes, 'u1', 'p3', '2027-04-02')).toBeUndefined();
    expect(findWishThisMonth(wishes, 'u3', 'p1', '2027-04-02')).toBeUndefined();
  });
});

describe('formatCurrencyShort', () => {
  it('formats sub-thousand amounts plainly', () => {
    expect(formatCurrencyShort(500)).toBe('$500');
  });

  it('formats thousands with one decimal and a K suffix', () => {
    expect(formatCurrencyShort(3058)).toBe('$3.1K');
    expect(formatCurrencyShort(6500)).toBe('$6.5K');
  });

  it('formats an exact thousand without a trailing .0 ambiguity', () => {
    expect(formatCurrencyShort(1000)).toBe('$1K');
  });
});
