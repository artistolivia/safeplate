import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';
import type { DemandReport } from '@/types';

interface MenuDepthListProps {
  items: NonNullable<DemandReport['menuDepthList']>;
}

/** Confirmed-safe menu items with when each was added/piloted — "depth is what
 * turns a safe stop into a favorite" (docs/mockups/demand-report-verified-mockup.html). */
export function MenuDepthList({ items }: MenuDepthListProps) {
  return (
    <View>
      {items.map((item, index) => (
        <View key={item.name} style={[styles.row, index === items.length - 1 && styles.rowLast]}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.meta}>{item.meta}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    borderStyle: 'dashed',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  name: {
    flex: 1,
    fontSize: 13,
    color: colors.ink,
  },
  meta: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: colors.verdant,
  },
});
