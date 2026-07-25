import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { spacing, typography } from '@/theme';

interface SectionTitleProps {
  title?: string;
  eyebrow?: string;
  subtitle?: string;
}

export function SectionTitle({ title, eyebrow, subtitle }: SectionTitleProps) {
  return (
    <View style={styles.container}>
      {eyebrow ? <Text style={typography.eyebrow}>{eyebrow}</Text> : null}
      {title ? <Text style={typography.sectionTitle}>{title}</Text> : null}
      {subtitle ? <Text style={[typography.sub, styles.subtitle]}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
    gap: 4,
  },
  subtitle: {
    marginTop: 2,
  },
});
