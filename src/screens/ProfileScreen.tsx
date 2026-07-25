import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { useUser } from '@/context/UserContext';
import { getPlaceById } from '@/data/places';
import { ALL_CAPABILITIES, CAPABILITY_LABEL, can } from '@/domain/permissions';
import { colors, radius, spacing, typography } from '@/theme';
import type { Role } from '@/types';

function homeRouteForRole(role: Role): '/' | '/dashboard' {
  return role === 'restaurant' ? '/dashboard' : '/';
}

/** Profile card for the current sample user, plus a switcher for the three
 * demo profiles (PRD §4 — Users: celiac, ally, restaurant). */
export function ProfileScreen() {
  const router = useRouter();
  const { currentUser, profiles, switchTo } = useUser();
  const restaurantPlace = currentUser.restaurantPlaceId
    ? getPlaceById(currentUser.restaurantPlaceId)
    : undefined;

  function handleSwitch(userId: string, role: Role) {
    switchTo(userId);
    router.replace(homeRouteForRole(role));
  }

  return (
    <Screen>
      <SectionTitle eyebrow="Your profile" title={currentUser.name} />

      <Card style={styles.section}>
        <View style={styles.profileHeader}>
          <Avatar emoji={currentUser.avatarEmoji} size={56} />
          <View style={styles.profileInfo}>
            <Text style={styles.role}>{currentUser.role}</Text>
            <Text style={typography.sub}>{currentUser.tagline}</Text>
          </View>
        </View>

        {currentUser.severity ? (
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Severity profile</Text>
            <Text style={styles.detailValue}>{currentUser.severity.label}</Text>
            {currentUser.severity.notes ? (
              <Text style={typography.sub}>{currentUser.severity.notes}</Text>
            ) : null}
          </View>
        ) : null}

        {restaurantPlace ? (
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Claimed restaurant</Text>
            <Text style={styles.detailValue}>{restaurantPlace.name}</Text>
          </View>
        ) : null}
      </Card>

      <Card style={styles.section}>
        <SectionTitle
          title="What this role can do"
          subtitle="Straight from the PRD's permission matrix (Appendix A)."
        />
        {ALL_CAPABILITIES.map((capability) => {
          const allowed = can(currentUser.role, capability);
          return (
            <View key={capability} style={styles.capabilityRow}>
              <Text
                style={[
                  styles.capabilitySymbol,
                  { color: allowed ? colors.verdant : colors.muted },
                ]}
              >
                {allowed ? '✓' : '✗'}
              </Text>
              <Text style={[styles.capabilityLabel, !allowed && styles.capabilityLabelMuted]}>
                {CAPABILITY_LABEL[capability]}
              </Text>
            </View>
          );
        })}
      </Card>

      <Card style={styles.section}>
        <SectionTitle title="Sign in as" subtitle="Switch between the three sample profiles." />
        {profiles.map((profile) => {
          const isActive = profile.id === currentUser.id;
          return (
            <Pressable
              key={profile.id}
              onPress={() => handleSwitch(profile.id, profile.role)}
              style={[styles.switchRow, isActive && styles.switchRowActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              testID={`switch-profile-${profile.id}`}
            >
              <Avatar emoji={profile.avatarEmoji} size={36} />
              <View style={styles.switchInfo}>
                <Text style={styles.switchName}>{profile.name}</Text>
                <Text style={styles.switchTagline}>{profile.tagline}</Text>
              </View>
              {isActive ? <Text style={styles.activeTag}>Active</Text> : null}
            </Pressable>
          );
        })}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  profileHeader: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
    gap: 2,
  },
  role: {
    fontWeight: '700',
    fontSize: 13,
    textTransform: 'capitalize',
    color: colors.verdant,
  },
  detailRow: {
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    gap: 2,
  },
  detailLabel: {
    fontSize: 10,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.muted,
    fontFamily: 'monospace',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink,
  },
  capabilityRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingVertical: 4,
  },
  capabilitySymbol: {
    fontWeight: '700',
    width: 16,
  },
  capabilityLabel: {
    flex: 1,
    fontSize: 13,
    color: colors.ink,
  },
  capabilityLabelMuted: {
    color: colors.muted,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  switchRowActive: {
    backgroundColor: colors.field,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
  },
  switchInfo: {
    flex: 1,
    gap: 2,
  },
  switchName: {
    fontWeight: '700',
    fontSize: 14,
    color: colors.ink,
  },
  switchTagline: {
    fontSize: 12,
    color: colors.muted,
  },
  activeTag: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.verdant,
  },
});
