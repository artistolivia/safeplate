import {
  TRUST_TIER_ORDER,
  TRUST_TIER_LABEL,
  TRUST_TIER_COLOR,
  trustTierRank,
  isAtLeastTier,
} from './trust';
import type { TrustTier } from '@/types';

describe('trust tier ordering', () => {
  it('orders tiers low to high', () => {
    expect(TRUST_TIER_ORDER).toEqual([
      'self-reported',
      'ally-researched',
      'celiac-confirmed',
      'community-verified',
    ]);
  });

  it('has a label and color for every tier', () => {
    TRUST_TIER_ORDER.forEach((tier) => {
      expect(TRUST_TIER_LABEL[tier]).toBeTruthy();
      expect(TRUST_TIER_COLOR[tier]).toBeTruthy();
    });
  });

  it('gives every tier a distinct label (tiers never merge)', () => {
    const labels = TRUST_TIER_ORDER.map((tier) => TRUST_TIER_LABEL[tier]);
    expect(new Set(labels).size).toBe(labels.length);
  });
});

describe('trustTierRank', () => {
  it('ranks self-reported lowest and community-verified highest', () => {
    expect(trustTierRank('self-reported')).toBe(0);
    expect(trustTierRank('community-verified')).toBe(3);
    expect(trustTierRank('self-reported')).toBeLessThan(trustTierRank('community-verified'));
  });
});

describe('isAtLeastTier', () => {
  const cases: [TrustTier, TrustTier, boolean][] = [
    ['community-verified', 'celiac-confirmed', true],
    ['celiac-confirmed', 'celiac-confirmed', true],
    ['ally-researched', 'celiac-confirmed', false],
    ['self-reported', 'ally-researched', false],
  ];

  it.each(cases)('isAtLeastTier(%s, %s) === %s', (tier, minimum, expected) => {
    expect(isAtLeastTier(tier, minimum)).toBe(expected);
  });
});
