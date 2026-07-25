import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { STATUS_LABEL } from '@/domain/status';
import { colors, radius, spacing } from '@/theme';
import type { PlaceStatus } from '@/types';

const STATUS_COLOR: Record<PlaceStatus, string> = {
  unknown: colors.rust,
  verified: colors.verdant,
  stale: colors.yolk,
  avoid: colors.avoid,
};

/** A symbol per status, not just a color, so the state reads without relying on
 * color perception (PRD §10: "trust tiers are always distinguishable at a
 * glance, including to colorblind users" — applied here to status too). */
const STATUS_SYMBOL: Record<PlaceStatus, string> = {
  unknown: '?',
  verified: '✓',
  stale: '⏳',
  avoid: '✕',
};

interface StatusPillProps {
  status: PlaceStatus;
  communityVerified?: boolean;
}

export function StatusPill({ status, communityVerified }: StatusPillProps) {
  const color = STATUS_COLOR[status];
  const label =
    status === 'verified' && communityVerified ? 'Community-verified' : STATUS_LABEL[status];

  return (
    <View
      style={[styles.pill, { backgroundColor: color }]}
      accessible
      accessibilityRole="text"
      accessibilityLabel={`Status: ${label}`}
    >
      <Text style={styles.symbol}>{STATUS_SYMBOL[status]}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    gap: spacing.xs,
  },
  symbol: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 12,
  },
  label: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
});
