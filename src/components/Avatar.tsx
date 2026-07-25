import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius } from '@/theme';

interface AvatarProps {
  emoji: string;
  size?: number;
}

export function Avatar({ emoji, size = 44 }: AvatarProps) {
  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: radius.pill }]}>
      <Text style={{ fontSize: size * 0.5 }}>{emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    backgroundColor: colors.field,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
