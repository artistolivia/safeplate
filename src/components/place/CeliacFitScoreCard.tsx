import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  FIT_BAND_COLOR,
  FIT_BAND_LABEL,
  FIT_SCORE_CRITERIA,
  FIT_SCORE_MAX,
  type FitScoreResult,
} from '@/domain/celiacFitScore';
import { colors, radius, spacing } from '@/theme';

interface CeliacFitScoreCardProps {
  result: FitScoreResult;
}

/**
 * Full breakdown of the celiac fit score (domain/celiacFitScore.ts) — the
 * detail-screen counterpart to the compact FitScoreBadge on list cards.
 * Carries its own permanent disclaimer, same treatment as
 * PlaceResearchCard: this is a summary of evidence, never a safety rating,
 * and it never substitutes for the status pill above it on this screen.
 */
export function CeliacFitScoreCard({ result }: CeliacFitScoreCardProps) {
  const bandColor = FIT_BAND_COLOR[result.band];
  const isAvoid = result.band === 'avoid';

  return (
    <View style={styles.container}>
      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          This score summarizes how much evidence exists and how it leans — it is not a safety
          rating. It never sets this place&apos;s status, and it can never outweigh what the status
          pill above says.
        </Text>
      </View>

      <View style={styles.headline}>
        {!isAvoid ? (
          <Text style={[styles.score, { color: bandColor }]}>
            {result.score}
            <Text style={styles.scoreMax}>/{FIT_SCORE_MAX}</Text>
          </Text>
        ) : null}
        <Text style={[styles.band, { color: bandColor }]}>{FIT_BAND_LABEL[result.band]}</Text>
      </View>

      <View style={styles.breakdown}>
        {FIT_SCORE_CRITERIA.map((criterion) => (
          <View key={criterion.key} style={styles.criterionRow}>
            <View style={styles.criterionHead}>
              <Text style={styles.criterionLabel}>{criterion.label}</Text>
              <Text style={styles.criterionPoints}>
                {isAvoid ? 0 : result.breakdown[criterion.key]}
                <Text style={styles.criterionMax}>/{criterion.maxPoints}</Text>
              </Text>
            </View>
            <Text style={styles.criterionDescription}>{criterion.description}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  disclaimer: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.rust,
    borderRadius: radius.md,
    backgroundColor: '#FDF6F0',
    padding: spacing.sm,
  },
  disclaimerText: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.ink,
  },
  headline: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  score: {
    fontFamily: 'monospace',
    fontSize: 30,
    fontWeight: '700',
  },
  scoreMax: {
    fontSize: 16,
    fontWeight: '600',
  },
  band: {
    fontSize: 14,
    fontWeight: '700',
  },
  breakdown: {
    gap: spacing.sm,
  },
  criterionRow: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: spacing.sm,
    gap: 2,
  },
  criterionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  criterionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
  },
  criterionPoints: {
    fontFamily: 'monospace',
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
  },
  criterionMax: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.muted,
  },
  criterionDescription: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.muted,
  },
});
