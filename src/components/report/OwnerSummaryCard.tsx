import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

interface OwnerSummaryCardProps {
  summary: string;
}

/** AI-drafted, forwardable blurb — always presented as a draft to edit, never
 * a finished verdict (PRD §8.2 demand report drafting). */
export function OwnerSummaryCard({ summary }: OwnerSummaryCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.head}>
        <Text style={styles.badge}>Drafted by SafePlate AI</Text>
        <Text style={styles.hint}>from the aggregates above — edit before forwarding</Text>
      </View>
      <Text style={styles.quote}>{summary}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: colors.line,
    borderLeftWidth: 4,
    borderLeftColor: colors.verdant,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  head: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.sm,
  },
  badge: {
    fontSize: 10,
    fontFamily: 'monospace',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.rust,
    borderWidth: 1,
    borderColor: colors.rust,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  hint: {
    fontSize: 11,
    color: colors.muted,
  },
  quote: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.ink,
  },
});
