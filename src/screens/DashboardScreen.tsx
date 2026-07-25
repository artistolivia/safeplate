import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { DEMAND_REPORTS } from '@/data/demandReports';
import { getPlaceById } from '@/data/places';
import { useUser } from '@/context/UserContext';
import { DEFAULT_DENSITY_GATE, isDashboardUnlocked } from '@/domain/partyMath';
import { colors, radius, spacing, typography } from '@/theme';

/** Restaurant demand dashboard (PRD §8.1, FR-34): aggregate-only, density-gated
 * per metro, with a history of monthly demand reports. */
export function DashboardScreen() {
  const router = useRouter();
  const { currentUser } = useUser();
  const place = currentUser.restaurantPlaceId
    ? getPlaceById(currentUser.restaurantPlaceId)
    : undefined;
  const reports = DEMAND_REPORTS.filter(
    (r) => r.restaurantPlaceId === currentUser.restaurantPlaceId,
  );
  const latest = reports[0];

  if (!place || !latest) {
    return (
      <Screen>
        <Text style={typography.body}>No claimed restaurant profile for this account.</Text>
      </Screen>
    );
  }

  const unlocked = isDashboardUnlocked(latest.metroActiveDiners);

  return (
    <Screen>
      <SectionTitle
        eyebrow={place.claimed ? 'Claimed profile' : 'Unclaimed'}
        title={place.name}
        subtitle={place.neighborhood}
      />

      <Card style={styles.section}>
        <View style={styles.gateRow}>
          <Text style={typography.sectionTitle}>Metro density gate</Text>
          <View
            style={[styles.gateBadge, { backgroundColor: unlocked ? colors.verdant : colors.rust }]}
          >
            <Text style={styles.gateBadgeLabel}>{unlocked ? 'Unlocked' : 'Locked'}</Text>
          </View>
        </View>
        <Text style={typography.sub}>
          {latest.metroActiveDiners} active diners in your metro · unlocks at {DEFAULT_DENSITY_GATE}
          . Below the gate, no aggregate ever renders — &ldquo;a demand signal of 3 people is worse
          than silence.&rdquo;
        </Text>
      </Card>

      <Card style={styles.section}>
        <SectionTitle title="This month at a glance" subtitle={latest.period} />
        <View style={styles.statRow}>
          <Stat
            value={String(latest.partyMath.primaryValue)}
            label={latest.partyMath.primaryLabel}
          />
          <Stat value={String(latest.partyMath.covers)} label="covers" />
          <Stat value={String(latest.requests.length)} label="open requests" />
        </View>
        <Pressable
          style={styles.viewReport}
          onPress={() => router.push(`/report/${latest.id}`)}
          accessibilityRole="button"
          testID="dashboard-view-latest-report"
        >
          <Text style={styles.viewReportLabel}>View full report →</Text>
        </Pressable>
      </Card>

      <Card style={styles.section}>
        <Text style={typography.sectionTitle}>Monthly demand reports</Text>
        {reports.map((report) => (
          <Pressable
            key={report.id}
            style={styles.reportRow}
            onPress={() => router.push(`/report/${report.id}`)}
            accessibilityRole="button"
            testID={`report-row-${report.id}`}
          >
            <View>
              <Text style={styles.reportPeriod}>{report.period}</Text>
              <Text style={styles.reportCode}>{report.reportCode}</Text>
            </View>
            <View
              style={[
                styles.statusTag,
                { borderColor: report.verified ? colors.verdant : colors.rust },
              ]}
            >
              <Text
                style={[
                  styles.statusTagLabel,
                  { color: report.verified ? colors.verdant : colors.rust },
                ]}
              >
                {report.verified ? 'Community-verified' : 'Pre-verification'}
              </Text>
            </View>
          </Pressable>
        ))}
      </Card>

      <Text style={styles.pledge}>
        SafePlate never sells placement, ranking, or safety status. Every figure aggregates at least
        five people; no individual diner is ever shown.
      </Text>
    </Screen>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  gateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gateBadge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  gateBadgeLabel: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  statRow: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  stat: {
    gap: 2,
  },
  statValue: {
    fontFamily: 'monospace',
    fontSize: 22,
    fontWeight: '700',
    color: colors.ink,
  },
  statLabel: {
    fontSize: 11,
    color: colors.muted,
    maxWidth: 100,
  },
  viewReport: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
  },
  viewReportLabel: {
    color: colors.verdant,
    fontWeight: '600',
    fontSize: 13,
  },
  reportRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  reportPeriod: {
    fontWeight: '700',
    fontSize: 14,
    color: colors.ink,
  },
  reportCode: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: colors.muted,
  },
  statusTag: {
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  statusTagLabel: {
    fontSize: 10,
    fontWeight: '700',
  },
  pledge: {
    fontSize: 11,
    color: colors.muted,
    lineHeight: 16,
  },
});
