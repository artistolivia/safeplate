import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

interface NoteBoxProps {
  label: string;
  children: string;
}

/** The dashed "freshness clock" callout on the verified report — status ages
 * by design, so the note gets its own visually loud box (PRD §10: "Unknown
 * and stale states stay visually loud"). */
export function NoteBox({ label, children }: NoteBoxProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.badge}>{label}</Text>
      <Text style={styles.body}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.rust,
    borderRadius: radius.md,
    backgroundColor: '#FDF6F0',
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
