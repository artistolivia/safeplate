import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import {
  AddMenuRequestForm,
  CeliacFitScoreCard,
  GoogleReviewSummary,
  MenuRequestRow,
  PlaceResearchCard,
  SaveToFolder,
} from '@/components/place';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { SafetyFieldRow } from '@/components/SafetyFieldRow';
import { StatusPill } from '@/components/StatusPill';
import { WishButton } from '@/components/WishButton';
import { WishDemand } from '@/components/WishDemand';
import { useUser } from '@/context/UserContext';
import { useRequests } from '@/context/RequestsContext';
import { useWishes } from '@/context/WishesContext';
import { APP_NOW } from '@/data/constants';
import { getPlaceById } from '@/data/places';
import { computeCeliacFitScore } from '@/domain/celiacFitScore';
import { can } from '@/domain/permissions';
import { computeStatus, isCommunityVerified, STATUS_DESCRIPTION } from '@/domain/status';
import { colors, spacing, typography } from '@/theme';

const PRICE_SYMBOL = ['$', '$$', '$$$'];

interface PlaceDetailScreenProps {
  placeId: string;
}

export function PlaceDetailScreen({ placeId }: PlaceDetailScreenProps) {
  const { currentUser } = useUser();
  const place = getPlaceById(placeId);
  const { wishesForPlace, myWishForPlace, submitWish } = useWishes();
  const { requestsForPlace, addRequest, upvote, hasUpvoted } = useRequests();

  if (!place) {
    return (
      <Screen>
        <Text style={typography.body}>We couldn&apos;t find that place.</Text>
      </Screen>
    );
  }

  const status = computeStatus(place, APP_NOW);
  const communityVerified = isCommunityVerified(place, APP_NOW);
  const fitScore = computeCeliacFitScore(place, APP_NOW);
  const requests = requestsForPlace(place.id);
  const wishes = wishesForPlace(place.id);
  const myWish = myWishForPlace(place.id, currentUser.id);
  const canWish = can(currentUser.role, 'create-wish');
  const canRequest = can(currentUser.role, 'create-menu-request');
  const canSave = can(currentUser.role, 'create-shared-list');

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={typography.title}>{place.name}</Text>
          <StatusPill status={status} communityVerified={communityVerified} />
        </View>
        <Text style={styles.statusCaption}>{STATUS_DESCRIPTION[status]}</Text>
        <Text style={typography.sub}>
          {place.cuisine} · {place.neighborhood} · {PRICE_SYMBOL[place.priceTier - 1]}
        </Text>
        <View style={styles.linkRow}>
          <Pressable
            onPress={() => Linking.openURL(place.mapsUrl)}
            accessibilityRole="link"
            testID="open-maps-link"
          >
            <Text style={styles.link}>📍 {place.address} — open in Google Maps</Text>
          </Pressable>
          {place.menuUrl ? (
            <Pressable
              onPress={() => place.menuUrl && Linking.openURL(place.menuUrl)}
              accessibilityRole="link"
              testID="open-menu-link"
            >
              <Text style={styles.link}>📋 View menu ↗</Text>
            </Pressable>
          ) : null}
        </View>
        <Text style={styles.menuDepth}>
          {place.menuDepth.confirmedSafeItems} confirmed-safe item
          {place.menuDepth.confirmedSafeItems === 1 ? '' : 's'}
          {place.menuDepth.hasDedicatedMenu ? ' · dedicated GF menu' : ''}
        </Text>
      </View>

      <Card style={styles.section}>
        <SectionTitle title="Celiac fit score" />
        <CeliacFitScoreCard result={fitScore} />
      </Card>

      <Card style={styles.section}>
        <SectionTitle
          title="Google reviews"
          subtitle="General restaurant quality, not celiac-specific — feeds the score above, but says nothing on its own about GF safety."
        />
        {place.googleReviews ? (
          <GoogleReviewSummary reviews={place.googleReviews} />
        ) : (
          <Text style={typography.sub}>No Google review data found for this place yet.</Text>
        )}
      </Card>

      <Card style={styles.section}>
        <SectionTitle
          title="Tell them what you need"
          subtitle="A wish signals demand by the table; a request says what would actually change your mind. Both turn into numbers the restaurant sees."
        />

        <Text style={styles.subheading}>Would you eat here?</Text>
        <WishDemand wishes={wishes} />
        <WishButton
          canWish={canWish}
          existingPartySize={myWish?.partySize}
          onSubmit={(partySize) => submitWish(place.id, currentUser.id, partySize)}
        />

        <View style={styles.divider} />

        <Text style={styles.subheading}>What&apos;s missing?</Text>
        {requests.length > 0 ? (
          requests.map((request) => (
            <MenuRequestRow
              key={request.id}
              request={request}
              canUpvote={canRequest}
              hasUpvoted={hasUpvoted(request.id, currentUser.id)}
              onUpvote={() => upvote(request.id, currentUser.id)}
            />
          ))
        ) : (
          <Text style={typography.sub}>No open requests for this place yet.</Text>
        )}
        {canRequest ? (
          <AddMenuRequestForm
            onSubmit={(text, tag) => addRequest(place.id, currentUser.id, text, tag)}
          />
        ) : null}
      </Card>

      {place.research ? (
        <Card style={styles.section}>
          <SectionTitle title="What research found" />
          <PlaceResearchCard research={place.research} />
        </Card>
      ) : null}

      <Card style={styles.section}>
        <SectionTitle
          title="Safety checklist"
          subtitle="Every field carries a value, a date, a source, and a trust tier — tiers never merge."
        />
        {place.checklist.length > 0 ? (
          place.checklist.map((field) => <SafetyFieldRow key={field.key} field={field} />)
        ) : (
          <Text style={typography.sub}>
            No checklist fields confirmed yet — see &quot;What research found&quot; above for a
            starting point.
          </Text>
        )}
      </Card>

      <Card style={styles.section}>
        <SectionTitle title="Save to a folder" subtitle="Folders are shared with your circle." />
        <SaveToFolder placeId={place.id} userId={currentUser.id} canSave={canSave} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 4,
    marginBottom: spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  statusCaption: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.muted,
  },
  linkRow: {
    marginTop: spacing.xs,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  link: {
    fontSize: 12,
    color: colors.verdant,
    textDecorationLine: 'underline',
  },
  menuDepth: {
    marginTop: spacing.xs,
    fontSize: 12,
    fontFamily: 'monospace',
    color: colors.verdant,
  },
  section: {
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  subheading: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
    marginTop: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
    marginVertical: spacing.xs,
  },
});
