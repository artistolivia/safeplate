import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

export interface Metric {
  value: string;
  label: string;
}

interface MetricGridProps {
  metrics: Metric[];
}

/** Shared layout for "How you compare" and "The table effect" grids in the
 * report mockups — both are just labeled figures in a wrapping row. */
export function MetricGrid({ metrics }: MetricGridProps) {
  return (
    <View style={styles.grid}>
      {metrics.map((metric, index) => (
        <View key={`${metric.label}-${index}`} style={styles.cell}>
          <Text style={styles.value}>{metric.value}</Text>
          <Text style={styles.label}>{metric.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  cell: {
    flexGrow: 1,
    flexBasis: 150,
    backgroundColor: colors.field,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: 4,
  },
  value: {
    fontFamily: 'monospace',
    fontSize: 22,
    fontWeight: '700',
    color: colors.ink,
  },
  label: {
    fontSize: 12,
    color: colors.muted,
    lineHeight: 17,
  },
});
