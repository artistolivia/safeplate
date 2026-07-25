import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { formatCurrencyShort } from '@/domain/partyMath';
import { colors, spacing, typography } from '@/theme';
import type { DemandReport } from '@/types';

interface PartyMathStripProps {
  partyMath: DemandReport['partyMath'];
  emphasisColor: string;
}

/** "The party math — why one diner is never one cover" — the report's signature
 * equation, transcribed from the .equation block in both HTML mockups. */
export function PartyMathStrip({ partyMath, emphasisColor }: PartyMathStripProps) {
  const { primaryLabel, primaryValue, avgSeats, covers, avgTicket, note } = partyMath;

  return (
    <View>
      <View style={styles.equation}>
        <Term value={String(primaryValue)} label={primaryLabel} color={emphasisColor} />
        <Text style={styles.op}>×</Text>
        <Term value={avgSeats.toFixed(1)} label="avg seats per party" />
        <Text style={styles.op}>≈</Text>
        <Term value={String(covers)} label="covers" color={emphasisColor} />
        <Text style={styles.op}>≈</Text>
        <Term
          value={formatCurrencyShort(covers * avgTicket)}
          label={`at $${avgTicket} avg ticket · est.`}
        />
      </View>
      <Text style={[typography.sub, styles.note]}>{note}</Text>
    </View>
  );
}

function Term({ value, label, color }: { value: string; label: string; color?: string }) {
  return (
    <View style={styles.term}>
      <Text style={[styles.figure, color ? { color } : null]}>{value}</Text>
      <Text style={styles.termLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  equation: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    gap: spacing.md,
  },
  term: {
    gap: 2,
    minWidth: 88,
  },
  figure: {
    fontFamily: 'monospace',
    fontSize: 28,
    fontWeight: '700',
    color: colors.ink,
  },
  termLabel: {
    fontSize: 10,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  op: {
    fontSize: 20,
    color: colors.muted,
    marginBottom: 6,
  },
  note: {
    marginTop: spacing.md,
  },
});
