import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';
import type { DemandReport } from '@/types';

interface FeedbackThemesProps {
  themes: NonNullable<DemandReport['themes']>;
}

/** Private feedback clustered into themes, k >= 5 before a theme surfaces
 * (PRD §8.2 feedback synthesis, FR-37). */
export function FeedbackThemes({ themes }: FeedbackThemesProps) {
  return (
    <View style={styles.grid}>
      {themes.map((theme) => (
        <View key={theme.name} style={styles.card}>
          <View style={styles.head}>
            <Text style={styles.count}>{theme.count} notes</Text>
            <Text style={styles.name}>{theme.name}</Text>
          </View>
          <Text style={styles.example}>“{theme.example}” — paraphrased</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: spacing.md,
  },
  card: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    padding: spacing.md,
    gap: spacing.xs,
  },
  head: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  count: {
    fontSize: 10,
    fontFamily: 'monospace',
    color: colors.verdant,
    borderWidth: 1,
    borderColor: colors.verdant,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 1,
  },
  name: {
    fontWeight: '600',
    fontSize: 14,
    color: colors.ink,
  },
  example: {
    fontSize: 13,
    fontStyle: 'italic',
    color: colors.muted,
  },
});
