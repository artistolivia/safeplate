import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  GF_KITCHEN_STATUS_LABEL,
  RESEARCH_GATHERED_ON,
  RESEARCH_SIGNAL_LABEL,
} from '@/domain/research';
import { colors, radius, spacing, typography } from '@/theme';
import type { PlaceResearch } from '@/types';

const SIGNAL_COLOR: Record<PlaceResearch['signal'], string> = {
  promising: colors.verdant,
  'proceed-with-caution': colors.yolk,
  risky: colors.avoid,
  unknown: colors.muted,
};

const TONE_ICON: Record<'positive' | 'negative' | 'mixed', string> = {
  positive: '👍',
  negative: '⚠️',
  mixed: '↔️',
};

interface PlaceResearchCardProps {
  research: PlaceResearch;
}

/**
 * Renders pre-confirmation research (menu review + GF/celiac review-site
 * mentions) as evidence to weigh, never a verdict — this is the one place in
 * the app deliberately styled *unlike* TrustBadge/StatusPill, so it can never
 * be mistaken for a celiac confirmation. The disclaimer is permanent, not
 * dismissible (PRD §10: "Disclaimer surface... on every safety render").
 */
export function PlaceResearchCard({ research }: PlaceResearchCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          Not verified by a celiac. This is research pulled from menus and public reviews — it never
          sets this place&apos;s status. Only a celiac-role confirmation does that.
        </Text>
      </View>

      <View style={styles.signalRow}>
        <View style={[styles.signalDot, { backgroundColor: SIGNAL_COLOR[research.signal] }]} />
        <Text style={[styles.signalLabel, { color: SIGNAL_COLOR[research.signal] }]}>
          {RESEARCH_SIGNAL_LABEL[research.signal]}
        </Text>
        <Text style={styles.kitchenStatus}>
          {GF_KITCHEN_STATUS_LABEL[research.gfKitchenStatus]}
        </Text>
      </View>

      <Text style={styles.summary}>{research.summary}</Text>

      {research.gfOptions.length > 0 ? (
        <View style={styles.block}>
          <Text style={styles.blockTitle}>GF options mentioned</Text>
          {research.gfOptions.map((opt) => (
            <Text key={opt.name} style={styles.optionRow}>
              • {opt.name}
              {opt.note ? <Text style={styles.optionNote}> — {opt.note}</Text> : null}
            </Text>
          ))}
        </View>
      ) : null}

      {research.kitchenNotes ? (
        <View style={styles.block}>
          <Text style={styles.blockTitle}>Kitchen notes</Text>
          <Text style={typography.sub}>{research.kitchenNotes}</Text>
        </View>
      ) : null}

      {research.reviewFindings.length > 0 ? (
        <View style={styles.block}>
          <Text style={styles.blockTitle}>What reviews say</Text>
          {research.reviewFindings.map((rf) => (
            <Text key={rf.finding} style={styles.findingRow}>
              {TONE_ICON[rf.tone]} {rf.finding}
            </Text>
          ))}
        </View>
      ) : null}

      {research.questionsToAsk.length > 0 ? (
        <View style={styles.block}>
          <Text style={styles.blockTitle}>Questions worth asking staff</Text>
          {research.questionsToAsk.map((q) => (
            <Text key={q} style={styles.questionRow}>
              ? {q}
            </Text>
          ))}
        </View>
      ) : null}

      <Text style={styles.sourceLabel}>
        Source: {research.sourceLabel} · gathered {RESEARCH_GATHERED_ON} — verify before you go
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  disclaimer: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.rust,
    borderRadius: radius.md,
    backgroundColor: '#FDF6F0',
    padding: spacing.sm,
  },
  disclaimerText: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.ink,
  },
  signalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  signalDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  signalLabel: {
    fontWeight: '700',
    fontSize: 13,
  },
  kitchenStatus: {
    fontSize: 12,
    color: colors.muted,
  },
  summary: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.ink,
  },
  block: {
    gap: 4,
  },
  blockTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  optionRow: {
    fontSize: 13,
    color: colors.ink,
    lineHeight: 19,
  },
  optionNote: {
    color: colors.muted,
  },
  findingRow: {
    fontSize: 13,
    color: colors.ink,
    lineHeight: 19,
  },
  questionRow: {
    fontSize: 13,
    color: colors.ink,
    lineHeight: 19,
  },
  sourceLabel: {
    fontSize: 10,
    fontFamily: 'monospace',
    color: colors.muted,
  },
});
