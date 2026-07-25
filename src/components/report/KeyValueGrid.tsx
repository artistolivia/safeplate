import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';

export interface KeyValueItem {
  label: string;
  value: string;
  valueColor?: string;
}

interface KeyValueGridProps {
  items: KeyValueItem[];
  accentColor?: string;
}

/** "Your listing today" (unverified) / "Your safety record" (verified) — a row
 * of labeled facts, each cell topped with a rule in the accent color. */
export function KeyValueGrid({ items, accentColor = colors.ink }: KeyValueGridProps) {
  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <View key={item.label} style={[styles.cell, { borderTopColor: accentColor }]}>
          <Text style={styles.label}>{item.label}</Text>
          <Text style={[styles.value, item.valueColor ? { color: item.valueColor } : null]}>
            {item.value}
          </Text>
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
    flexBasis: 130,
    borderTopWidth: 2,
    paddingTop: spacing.sm,
    gap: 4,
  },
  label: {
    fontSize: 10,
    fontFamily: 'monospace',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  value: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
  },
});
