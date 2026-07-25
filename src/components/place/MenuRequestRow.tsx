import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { REQUEST_TAG_SHORT_LABEL } from '@/domain/requestTags';
import { colors, radius, spacing } from '@/theme';
import type { MenuRequest } from '@/types';

interface MenuRequestRowProps {
  request: MenuRequest;
  canUpvote: boolean;
  hasUpvoted: boolean;
  onUpvote: () => void;
}

/** A request row with a working upvote control — celiac and ally can both
 * upvote (PRD Appendix A: "Create / upvote menu requests" ✓ for both). */
export function MenuRequestRow({ request, canUpvote, hasUpvoted, onUpvote }: MenuRequestRowProps) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onUpvote}
        disabled={!canUpvote || hasUpvoted}
        accessibilityRole="button"
        accessibilityLabel={hasUpvoted ? 'Already upvoted' : 'Upvote this request'}
        testID={`upvote-${request.id}`}
        style={[styles.voteButton, hasUpvoted && styles.voteButtonActive]}
      >
        <Text style={[styles.voteCount, hasUpvoted && styles.voteCountActive]}>
          {hasUpvoted ? '✓' : '▲'} {request.upvotes}
        </Text>
      </Pressable>
      <Text style={styles.ask}>{request.text}</Text>
      <View style={styles.tag}>
        <Text style={styles.tagLabel}>{REQUEST_TAG_SHORT_LABEL[request.tag]}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    borderStyle: 'dashed',
  },
  voteButton: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    minWidth: 52,
    alignItems: 'center',
  },
  voteButtonActive: {
    borderColor: colors.verdant,
    backgroundColor: '#EAF4EE',
  },
  voteCount: {
    fontFamily: 'monospace',
    fontWeight: '700',
    fontSize: 13,
    color: colors.yolk,
  },
  voteCountActive: {
    color: colors.verdant,
  },
  ask: {
    flex: 1,
    fontSize: 13,
    color: colors.ink,
  },
  tag: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  tagLabel: {
    fontSize: 10,
    fontFamily: 'monospace',
    color: colors.muted,
    textTransform: 'uppercase',
  },
});
