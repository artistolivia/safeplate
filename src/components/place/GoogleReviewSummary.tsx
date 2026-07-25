import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { reviewCredibilityLabel } from '@/domain/googleReviews';
import { colors, radius, spacing } from '@/theme';
import type { GoogleReviewData } from '@/types';

const CONCERN_LABEL: Record<NonNullable<GoogleReviewData['foodQualityConcern']>, string> = {
  none: 'No recurring food quality complaints found',
  some: 'Some reviews raise food quality concerns',
  frequent: 'Reviews frequently raise food quality concerns',
};

interface GoogleReviewSummaryProps {
  reviews: GoogleReviewData;
}

/**
 * The human-readable Google review numbers behind two of the celiac fit
 * score's components (CeliacFitScoreCard shows the *points* those numbers
 * earned; this shows the numbers themselves) — general restaurant quality,
 * not celiac-specific, which is why it renders separately from the GF
 * research card above it.
 */
export function GoogleReviewSummary({ reviews }: GoogleReviewSummaryProps) {
  return (
    <View style={styles.container}>
      <View style={styles.headline}>
        <Text style={styles.rating}>★ {reviews.rating.toFixed(1)}</Text>
        <Text style={styles.count}>
          {reviews.reviewCount.toLocaleString()} reviews ·{' '}
          {reviewCredibilityLabel(reviews.reviewCount)}
        </Text>
      </View>
      {reviews.foodQualityConcern ? (
        <View style={styles.concernRow}>
          <Text style={styles.concernLabel}>{CONCERN_LABEL[reviews.foodQualityConcern]}</Text>
          {reviews.foodQualityNote ? (
            <Text style={styles.concernNote}>{reviews.foodQualityNote}</Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  headline: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  rating: {
    fontFamily: 'monospace',
    fontSize: 20,
    fontWeight: '700',
    color: colors.ink,
  },
  count: {
    fontSize: 12,
    color: colors.muted,
  },
  concernRow: {
    marginTop: spacing.xs,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    backgroundColor: colors.field,
    padding: spacing.sm,
    gap: 2,
  },
  concernLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.ink,
  },
  concernNote: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.muted,
  },
});
