import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { TRUST_TIER_COLOR, TRUST_TIER_LABEL } from '@/domain/trust';
import { radius, spacing } from '@/theme';
import type { TrustTier } from '@/types';

interface TrustBadgeProps {
  tier: TrustTier;
}

/** Trust tiers never merge (PRD §5) — always render the tier's own label, never
 * just a color, so the distinction survives for colorblind users too. */
export function TrustBadge({ tier }: TrustBadgeProps) {
  const color = TRUST_TIER_COLOR[tier];
  const label = TRUST_TIER_LABEL[tier];
  return (
    <View
      style={[styles.badge, { borderColor: color }]}
      accessible
      accessibilityRole="text"
      accessibilityLabel={`Trust tier: ${label}`}
    >
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    gap: spacing.xs,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
