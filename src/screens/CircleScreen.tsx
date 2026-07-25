import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ActivityFeedItem } from '@/components/ActivityFeedItem';
import { Avatar } from '@/components/Avatar';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { CIRCLE } from '@/data/circle';
import { APP_NOW } from '@/data/constants';
import { getPlaceById, PLACES } from '@/data/places';
import { getUserById } from '@/data/users';
import { useFolders } from '@/context/FoldersContext';
import { shortlistForGroup } from '@/domain/groupPlanner';
import { colors, spacing, typography } from '@/theme';

const GROUP_PLANNER_MIN_MENU_DEPTH = 3;

/** Circle home: shared members, co-edited lists, group planner shortlist, and
 * the activity feed (PRD §7.1). Folders come from FoldersContext (not the
 * static CIRCLE.lists seed) so a folder created from a place's "Save to a
 * folder" section shows up here too — one live source, not two. */
export function CircleScreen() {
  const router = useRouter();
  const { folders } = useFolders();
  const shortlist = shortlistForGroup(PLACES, {
    minMenuDepth: GROUP_PLANNER_MIN_MENU_DEPTH,
    asOfIso: APP_NOW,
  });

  return (
    <Screen>
      <SectionTitle eyebrow="Circle" title={CIRCLE.name} />

      <Card style={styles.section}>
        <Text style={typography.sectionTitle}>Members</Text>
        <View style={styles.members}>
          {CIRCLE.memberIds.map((id) => {
            const user = getUserById(id);
            if (!user) return null;
            return (
              <View key={id} style={styles.member}>
                <Avatar emoji={user.avatarEmoji} size={36} />
                <Text style={styles.memberName}>{user.name.split(' ')[0]}</Text>
                <Text style={styles.memberRole}>{user.role}</Text>
              </View>
            );
          })}
        </View>
      </Card>

      <Card style={styles.section}>
        <SectionTitle
          title="Group planner"
          subtitle={`Verified places with ${GROUP_PLANNER_MIN_MENU_DEPTH}+ confirmed-safe items — so Maya isn't ordering the one sad salad.`}
        />
        {shortlist.length === 0 ? (
          <Text style={typography.sub}>No candidates clear the bar yet.</Text>
        ) : (
          shortlist.map((place) => (
            <Pressable
              key={place.id}
              style={styles.shortlistRow}
              onPress={() => router.push(`/place/${place.id}`)}
              accessibilityRole="button"
            >
              <Text style={styles.shortlistName}>{place.name}</Text>
              <Text style={styles.shortlistMeta}>{place.menuDepth.confirmedSafeItems} items</Text>
            </Pressable>
          ))
        )}
      </Card>

      <Card style={styles.section}>
        <Text style={typography.sectionTitle}>Shared lists</Text>
        {folders.length === 0 ? (
          <Text style={typography.sub}>No shared folders yet — save a place to start one.</Text>
        ) : null}
        {folders.map((list) => (
          <View key={list.id} style={styles.list}>
            <Text style={styles.listName}>{list.name}</Text>
            {list.items.length === 0 ? (
              <Text style={styles.listItemNote}>No places saved here yet.</Text>
            ) : null}
            {list.items.map((item) => {
              const place = getPlaceById(item.placeId);
              const addedBy = getUserById(item.addedByUserId);
              return (
                <Pressable
                  key={item.placeId}
                  onPress={() => router.push(`/place/${item.placeId}`)}
                  style={styles.listItem}
                  accessibilityRole="button"
                >
                  <Text style={styles.listItemName}>{place?.name ?? item.placeId}</Text>
                  <Text style={styles.listItemNote}>
                    added by {addedBy?.name ?? 'a circle member'}
                    {item.note ? ` · ${item.note}` : ''}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </Card>

      <Card style={styles.section}>
        <Text style={typography.sectionTitle}>Activity</Text>
        {CIRCLE.activity.map((item) => (
          <ActivityFeedItem key={item.id} item={item} />
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  members: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  member: {
    alignItems: 'center',
    width: 64,
  },
  memberName: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
    color: colors.ink,
  },
  memberRole: {
    fontSize: 10,
    color: colors.muted,
    textTransform: 'capitalize',
  },
  shortlistRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  shortlistName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink,
  },
  shortlistMeta: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: colors.verdant,
  },
  list: {
    marginTop: spacing.sm,
  },
  listName: {
    fontWeight: '700',
    fontSize: 13,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  listItem: {
    paddingVertical: spacing.xs,
  },
  listItemName: {
    fontSize: 13,
    color: colors.ink,
  },
  listItemNote: {
    fontSize: 11,
    color: colors.muted,
  },
});
