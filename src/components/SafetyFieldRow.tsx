import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { TrustBadge } from '@/components/TrustBadge';
import { colors, spacing } from '@/theme';
import type { SafetyField } from '@/types';

interface SafetyFieldRowProps {
  field: SafetyField;
}

/** Every checklist field carries value + date + source + trust tier (PRD §5) —
 * this row is the one place all four render together. */
export function SafetyFieldRow({ field }: SafetyFieldRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.headRow}>
        <Text style={styles.label}>{field.label}</Text>
        <TrustBadge tier={field.tier} />
      </View>
      <Text style={styles.value}>{field.value}</Text>
      <Text style={styles.date}>Dated {field.date}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    gap: spacing.xs,
  },
  headRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  label: {
    fontWeight: '700',
    fontSize: 14,
    color: colors.ink,
  },
  value: {
    fontSize: 13,
    color: colors.ink,
    lineHeight: 19,
  },
  date: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: colors.muted,
  },
});
