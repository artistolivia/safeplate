import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { FitScoreBadge } from '@/components/FitScoreBadge';
import { StatusPill } from '@/components/StatusPill';
import { APP_NOW } from '@/data/constants';
import { computeCeliacFitScore } from '@/domain/celiacFitScore';
import { computeStatus, isCommunityVerified } from '@/domain/status';
import { colors, spacing, typography } from '@/theme';
import type { Place } from '@/types';

interface PlaceCardProps {
  place: Place;
  onPress?: () => void;
}

const PRICE_SYMBOL = ['$', '$$', '$$$'];

export function PlaceCard({ place, onPress }: PlaceCardProps) {
  const status = computeStatus(place, APP_NOW);
  const communityVerified = isCommunityVerified(place, APP_NOW);
  const fitScore = computeCeliacFitScore(place, APP_NOW);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${place.name}, ${place.cuisine}`}
      testID={`place-card-${place.id}`}
    >
      <Card style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={typography.sectionTitle}>{place.name}</Text>
          <StatusPill status={status} communityVerified={communityVerified} />
        </View>
        <Text style={typography.sub}>
          {place.cuisine} · {place.neighborhood} · {PRICE_SYMBOL[place.priceTier - 1]}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.meta}>
            {place.menuDepth.confirmedSafeItems > 0
              ? `${place.menuDepth.confirmedSafeItems} confirmed-safe item${
                  place.menuDepth.confirmedSafeItems === 1 ? '' : 's'
                }`
              : 'No confirmed-safe items yet'}
          </Text>
          {place.claimed ? <Text style={styles.claimedTag}>Claimed profile</Text> : null}
        </View>
        <FitScoreBadge score={fitScore.score} band={fitScore.band} />
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  meta: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: colors.muted,
  },
  claimedTag: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: colors.verdant,
  },
});
