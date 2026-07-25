import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';
import type { DemandReport } from '@/types';

interface AiTeaserProps {
  teaser: DemandReport['aiTeaser'];
}

/** Advisory framing is enforced everywhere AI touches restaurant output
 * (PRD §8.2, §8.3): "an expansion playbook, never a certification." */
export function AiTeaser({ teaser }: AiTeaserProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.badge}>{teaser.label}</Text>
      <Text style={styles.body}>{teaser.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.yolk,
    borderRadius: radius.md,
    backgroundColor: '#FFF9EE',
    padding: spacing.md,
    gap: spacing.sm,
  },
  badge: {
    alignSelf: 'flex-start',
    fontSize: 10,
    fontFamily: 'monospace',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.rust,
    borderWidth: 1,
    borderColor: colors.rust,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  body: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.ink,
  },
});
