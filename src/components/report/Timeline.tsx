import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';
import type { DemandReport } from '@/types';

interface TimelineProps {
  items: NonNullable<DemandReport['timeline']>;
}

/** "Your year on SafePlate" — the claimed → piloted → verified → deepened arc. */
export function Timeline({ items }: TimelineProps) {
  return (
    <View>
      {items.map((item) => (
        <View key={`${item.date}-${item.what}`} style={styles.row}>
          <Text style={styles.date}>{item.date}</Text>
          <View style={styles.rail}>
            <View style={styles.dot} />
          </View>
          <Text style={styles.what}>{item.what}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  date: {
    width: 56,
    fontSize: 11,
    fontFamily: 'monospace',
    color: colors.muted,
    paddingTop: 2,
  },
  rail: {
    width: 12,
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.verdant,
    marginTop: 4,
  },
  what: {
    flex: 1,
    fontSize: 13,
    color: colors.ink,
    lineHeight: 18,
  },
});
