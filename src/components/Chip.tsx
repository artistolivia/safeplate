import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

interface ChipProps {
  label: string;
  tone?: 'default' | 'emphasis';
}

export function Chip({ label, tone = 'default' }: ChipProps) {
  const isEmphasis = tone === 'emphasis';
  return (
    <View
      style={[styles.chip, isEmphasis && styles.chipEmphasis]}
      accessible
      accessibilityRole="text"
    >
      <Text style={[styles.label, isEmphasis && styles.labelEmphasis]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs / 2,
    backgroundColor: colors.white,
  },
  chipEmphasis: {
    borderColor: colors.verdant,
  },
  label: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: colors.muted,
  },
  labelEmphasis: {
    color: colors.verdant,
    fontWeight: '600',
  },
});
