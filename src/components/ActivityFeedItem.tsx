import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';
import type { ActivityItem } from '@/types';

const ACTION_ICON: Record<ActivityItem['action'], string> = {
  'added-evidence': '📎',
  'confirmed-field': '✓',
  'added-place': '📍',
  'created-plan': '🗓️',
  voted: '🗳️',
};

interface ActivityFeedItemProps {
  item: ActivityItem;
}

/** "Maya added evidence for Luna Ramen" — the circle's lightweight activity
 * feed (PRD §7.1, FR-27). */
export function ActivityFeedItem({ item }: ActivityFeedItemProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.icon}>{ACTION_ICON[item.action]}</Text>
      <View style={styles.body}>
        <Text style={styles.detail}>{item.detail}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  icon: {
    fontSize: 16,
    width: 22,
    textAlign: 'center',
  },
  body: {
    flex: 1,
    gap: 2,
  },
  detail: {
    fontSize: 13,
    color: colors.ink,
    lineHeight: 18,
  },
  date: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: colors.muted,
  },
});
