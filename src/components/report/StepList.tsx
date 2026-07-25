import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';
import type { DemandReport } from '@/types';

interface StepListProps {
  steps: NonNullable<DemandReport['nextSteps']>;
}

/** "Three ways to convert this demand" — numbered action cards from the
 * unverified report mockup. CTAs are inert in this demo (no backend). */
export function StepList({ steps }: StepListProps) {
  return (
    <View style={styles.list}>
      {steps.map((step, index) => (
        <View key={step.title} style={styles.step}>
          <View style={styles.number}>
            <Text style={styles.numberLabel}>{index + 1}</Text>
          </View>
          <View style={styles.body}>
            <Text style={styles.title}>{step.title}</Text>
            <Text style={styles.description}>{step.body}</Text>
          </View>
          <Pressable style={styles.cta} accessibilityRole="button" accessibilityLabel={step.cta}>
            <Text style={styles.ctaLabel}>{step.cta}</Text>
          </Pressable>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
  step: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    padding: spacing.md,
    gap: spacing.sm,
  },
  number: {
    width: 26,
    height: 26,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.yolk,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberLabel: {
    color: colors.yolk,
    fontWeight: '700',
  },
  body: {
    gap: 4,
  },
  title: {
    fontWeight: '700',
    fontSize: 14,
    color: colors.ink,
  },
  description: {
    fontSize: 13,
    color: colors.muted,
    lineHeight: 18,
  },
  cta: {
    alignSelf: 'flex-start',
    backgroundColor: colors.ink,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  ctaLabel: {
    color: colors.paper,
    fontWeight: '600',
    fontSize: 12,
  },
});
