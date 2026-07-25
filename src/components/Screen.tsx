import React from 'react';
import { ScrollView, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';

interface ScreenProps {
  scroll?: boolean;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/** Consistent screen chrome: safe-area, background, and padded content — scrollable
 * by default since most screens here are content-heavy (reports, checklists). */
export function Screen({ scroll = true, style, children }: ScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        testID="screen-container"
        scrollEnabled={scroll}
        contentContainerStyle={[styles.content, style]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
});
