import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FIT_BAND_COLOR, FIT_BAND_LABEL, type FitBand } from '@/domain/celiacFitScore';
import { spacing } from '@/theme';

interface FitScoreBadgeProps {
  score: number;
  band: FitBand;
}

/**
 * Compact "how well does the evidence fit a celiac diet" line for list
 * cards — deliberately plain text, not a solid pill like StatusPill, so it
 * never visually competes with the actual safety signal. `avoid` hides the
 * number entirely (0 there means "frozen by a reaction report," not "scored
 * zero," and showing "0/100" next to that would blur the two).
 */
export function FitScoreBadge({ score, band }: FitScoreBadgeProps) {
  const color = FIT_BAND_COLOR[band];
  const label = FIT_BAND_LABEL[band];
  const showScore = band !== 'avoid';

  return (
    <View
      style={styles.row}
      accessible
      accessibilityRole="text"
      accessibilityLabel={`Celiac fit score: ${showScore ? `${score} out of 100, ` : ''}${label}`}
    >
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.label, { color }]}>
        {showScore ? `${score}/100 · ` : ''}
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
  },
});
