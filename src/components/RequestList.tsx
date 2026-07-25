import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { REQUEST_TAG_SHORT_LABEL } from '@/domain/requestTags';
import { colors, radius, spacing, typography } from '@/theme';
import type { RequestTag } from '@/types';

export interface RequestListItem {
  votes: number;
  ask: string;
  tag: RequestTag;
}

interface RequestListProps {
  items: RequestListItem[];
  note?: string;
}

/** Ranked, upvotable menu requests (PRD §5 "Menu request", FR-29). */
export function RequestList({ items, note }: RequestListProps) {
  return (
    <View>
      {items.map((item, index) => (
        <View
          key={`${item.ask}-${index}`}
          style={[styles.row, index === items.length - 1 && styles.rowLast]}
        >
          <Text style={styles.votes}>{item.votes}</Text>
          <Text style={[typography.body, styles.ask]}>{item.ask}</Text>
          <View style={styles.tag}>
            <Text style={styles.tagLabel}>{REQUEST_TAG_SHORT_LABEL[item.tag]}</Text>
          </View>
        </View>
      ))}
      {note ? <Text style={[typography.mono, styles.note]}>{note}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    borderStyle: 'dashed',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  votes: {
    fontFamily: 'monospace',
    fontWeight: '700',
    fontSize: 16,
    color: colors.yolk,
    minWidth: 28,
  },
  ask: {
    flex: 1,
  },
  tag: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  tagLabel: {
    fontSize: 10,
    fontFamily: 'monospace',
    color: colors.muted,
    textTransform: 'uppercase',
  },
  note: {
    marginTop: spacing.sm,
  },
});
