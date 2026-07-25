import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DEFAULT_PARTY_SIZE, MAX_PLAUSIBLE_PARTY_SIZE, MIN_PARTY_SIZE } from '@/domain/partyMath';
import { colors, radius, spacing, typography } from '@/theme';

interface WishButtonProps {
  canWish: boolean;
  /** This user's already-submitted party size for this place, this month —
   * undefined if they haven't wished here yet this month. */
  existingPartySize?: number;
  onSubmit: (partySize: number) => void;
}

/**
 * "One tap on any unverified/thin-menu place: 'we'd eat here if it were safe
 * / had more options,' carrying party size. The atomic unit of demand."
 * (PRD §5) — party size is capped at a plausible dinner-party size and the
 * app counts at most one wish per user per place per month (PRD §14: "party
 * sizes capped at plausible values, dedupe per place per month"), so
 * demand reflects distinct households, not one enthusiastic re-tapper.
 */
export function WishButton({ canWish, existingPartySize, onSubmit }: WishButtonProps) {
  const [editing, setEditing] = useState(existingPartySize === undefined);
  const [partySize, setPartySize] = useState(existingPartySize ?? DEFAULT_PARTY_SIZE);

  if (!canWish) {
    return (
      <Text style={typography.sub}>
        Restaurants see aggregated demand here, but only diners can create a wish.
      </Text>
    );
  }

  if (!editing && existingPartySize !== undefined) {
    return (
      <View style={styles.row}>
        <Text style={styles.confirmed}>✓ Wish sent for a party of {existingPartySize}</Text>
        <Pressable
          onPress={() => {
            setPartySize(existingPartySize);
            setEditing(true);
          }}
          accessibilityRole="button"
        >
          <Text style={styles.link}>Change</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.row}>
      <View style={styles.stepper}>
        <Pressable
          onPress={() => setPartySize((n) => Math.max(MIN_PARTY_SIZE, n - 1))}
          accessibilityRole="button"
          accessibilityLabel="Decrease party size"
          testID="wish-party-decrease"
          style={styles.stepperButton}
        >
          <Text style={styles.stepperLabel}>−</Text>
        </Pressable>
        <Text style={styles.stepperValue} testID="wish-party-size">
          {partySize}
        </Text>
        <Pressable
          onPress={() => setPartySize((n) => Math.min(MAX_PLAUSIBLE_PARTY_SIZE, n + 1))}
          accessibilityRole="button"
          accessibilityLabel="Increase party size"
          testID="wish-party-increase"
          style={styles.stepperButton}
        >
          <Text style={styles.stepperLabel}>+</Text>
        </Pressable>
      </View>
      <Pressable
        onPress={() => {
          onSubmit(partySize);
          setEditing(false);
        }}
        accessibilityRole="button"
        accessibilityLabel="We'd eat here if it were safe"
        testID="wish-submit"
        style={styles.submit}
      >
        <Text style={styles.submitLabel}>We&apos;d eat here if it were safe</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flexWrap: 'wrap',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  stepperButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  stepperLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  stepperValue: {
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: '600',
    minWidth: 20,
    textAlign: 'center',
  },
  submit: {
    backgroundColor: colors.ink,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  submitLabel: {
    color: colors.paper,
    fontWeight: '600',
    fontSize: 13,
  },
  confirmed: {
    color: colors.verdant,
    fontWeight: '600',
  },
  link: {
    color: colors.muted,
    textDecorationLine: 'underline',
    fontSize: 13,
  },
});
