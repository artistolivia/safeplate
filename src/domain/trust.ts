import type { TrustTier } from '@/types';
import { colors } from '@/theme/colors';

/**
 * Trust tiers on every safety fact, low → high (PRD §5):
 * self-reported < ally-researched < celiac-confirmed < community-verified.
 * "Tiers render distinctly and never merge" — each tier gets its own label
 * and color; nothing here ever collapses two tiers into one badge.
 */
export const TRUST_TIER_ORDER: TrustTier[] = [
  'self-reported',
  'ally-researched',
  'celiac-confirmed',
  'community-verified',
];

export const TRUST_TIER_LABEL: Record<TrustTier, string> = {
  'self-reported': 'Self-reported',
  'ally-researched': 'Ally-researched (draft)',
  'celiac-confirmed': 'Celiac-confirmed',
  'community-verified': 'Community-verified',
};

export const TRUST_TIER_COLOR: Record<TrustTier, string> = {
  'self-reported': colors.rust,
  'ally-researched': colors.yolk,
  'celiac-confirmed': colors.verdant,
  'community-verified': colors.verdant,
};

export function trustTierRank(tier: TrustTier): number {
  return TRUST_TIER_ORDER.indexOf(tier);
}

export function isAtLeastTier(tier: TrustTier, minimum: TrustTier): boolean {
  return trustTierRank(tier) >= trustTierRank(minimum);
}
