import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { aggregateWishes, kAnonymize, MIN_K_ANONYMITY } from '@/domain/partyMath';
import { colors, spacing, typography } from '@/theme';
import type { Wish } from '@/types';

interface WishDemandProps {
  wishes: Wish[];
}

/**
 * Renders the wish aggregate for a place, or an honest "not enough signal yet"
 * state below the k >= 5 anonymity gate — never a raw small number (PRD §8.1,
 * §8.3, FR-34: "a demand signal of '3 people' is worse than silence").
 */
export function WishDemand({ wishes }: WishDemandProps) {
  const { parties, covers } = aggregateWishes(wishes);
  const shownParties = kAnonymize(parties);

  if (shownParties === null) {
    return (
      <View style={styles.container}>
        <Text style={typography.sub}>
          Not enough signal yet — demand shows once {MIN_K_ANONYMITY}+ parties have wished here.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.figure}>{shownParties}</Text>
      <Text style={typography.sub}>
        {/* shownParties is never < MIN_K_ANONYMITY, so "parties" is always plural here. */}
        parties have wished for safe options here (~{covers} covers)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  figure: {
    fontFamily: 'monospace',
    fontSize: 22,
    fontWeight: '700',
    color: colors.yolk,
  },
});
