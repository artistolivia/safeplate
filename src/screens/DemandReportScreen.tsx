import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { AiTeaser } from '@/components/report/AiTeaser';
import { FeedbackThemes } from '@/components/report/FeedbackThemes';
import { KeyValueGrid } from '@/components/report/KeyValueGrid';
import { MenuDepthList } from '@/components/report/MenuDepthList';
import { MetricGrid } from '@/components/report/MetricGrid';
import { NoteBox } from '@/components/report/NoteBox';
import { OwnerSummaryCard } from '@/components/report/OwnerSummaryCard';
import { PartyMathStrip } from '@/components/report/PartyMathStrip';
import { RequestList } from '@/components/RequestList';
import { StepList } from '@/components/report/StepList';
import { Timeline } from '@/components/report/Timeline';
import { TrendChart } from '@/components/report/TrendChart';
import { getDemandReportById } from '@/data/demandReports';
import { STATUS_LABEL } from '@/domain/status';
import { colors, spacing, typography } from '@/theme';

interface DemandReportScreenProps {
  reportId: string;
}

/**
 * Renders docs/mockups/demand-report-mockup.html (verified === false) and
 * demand-report-verified-mockup.html (verified === true) as native screens —
 * same content, same story, native layout.
 */
export function DemandReportScreen({ reportId }: DemandReportScreenProps) {
  const report = getDemandReportById(reportId);

  if (!report) {
    return (
      <Screen>
        <Text style={typography.body}>We couldn&apos;t find that report.</Text>
      </Screen>
    );
  }

  const emphasisColor = report.verified ? colors.verdant : colors.yolk;

  return (
    <Screen>
      <View style={styles.masthead}>
        <View style={styles.mastheadRow}>
          <Text style={styles.wordmark}>
            SAFE<Text style={{ color: colors.verdant }}>PLATE</Text> · FOR RESTAURANTS
          </Text>
          <Text style={styles.period}>Monthly demand report — {report.period}</Text>
        </View>
        <View style={styles.titleRow}>
          <Text style={typography.title}>
            {report.restaurantName}, {report.neighborhood}
          </Text>
          {report.verified ? (
            <View style={styles.verifiedChip}>
              <Text style={styles.verifiedChipLabel}>Community-verified</Text>
            </View>
          ) : null}
        </View>
        <Text style={[typography.sub, styles.reportSub]}>
          {report.verified
            ? 'Nine months ago, 41 parties a month were wishing from your doorstep. This is what converting them looks like.'
            : 'What gluten-free diners in your metro wanted from you last month — aggregated, anonymous, and yours to act on.'}
        </Text>
        <View style={styles.chipsRow}>
          <Chip label={`Metro: ${report.metroActiveDiners} active diners`} />
          <Chip label="Every count aggregates ≥ 5 people (k ≥ 5)" tone="emphasis" />
          <Chip label="No individual diner data is ever shown" />
        </View>
      </View>

      <Card style={styles.section}>
        <SectionTitle eyebrow="The party math — why one diner is never one cover" />
        <PartyMathStrip partyMath={report.partyMath} emphasisColor={emphasisColor} />
      </Card>

      <Card style={styles.section}>
        <SectionTitle
          title={report.verified ? 'Wishes became visits' : 'Wishing parties, last 6 months'}
        />
        <TrendChart trend={report.trend} />
      </Card>

      {report.safetyRecord ? (
        <Card style={styles.section}>
          <SectionTitle title="Your safety record — and its clock" />
          <KeyValueGrid
            accentColor={colors.verdant}
            items={[
              { label: 'Status held since', value: report.safetyRecord.statusHeldSince },
              {
                label: 'Independent celiac confirmations',
                value: `${report.safetyRecord.confirmations} · latest ${report.safetyRecord.latestConfirmationDate}`,
              },
              {
                label: 'Logged visits since verification',
                value: String(report.safetyRecord.loggedVisits),
              },
              {
                label: 'Reactions reported',
                value: String(report.safetyRecord.reactions),
                valueColor: colors.verdant,
              },
            ]}
          />
          <NoteBox label="Freshness">{report.safetyRecord.freshnessNote}</NoteBox>
        </Card>
      ) : null}

      {report.menuDepthList ? (
        <Card style={styles.section}>
          <SectionTitle
            title={`Menu depth: ${report.menuDepthList.length} confirmed-safe items — deepest in the metro`}
          />
          <MenuDepthList items={report.menuDepthList} />
        </Card>
      ) : null}

      {report.circleEffect ? (
        <Card style={styles.section}>
          <SectionTitle title="The table effect" />
          <MetricGrid metrics={report.circleEffect} />
        </Card>
      ) : null}

      <Card style={styles.section}>
        <SectionTitle
          title={report.verified ? 'Still on the wishlist' : 'What they asked for, ranked'}
        />
        <RequestList
          items={report.requests.map((r) => ({ votes: r.votes, ask: r.ask, tag: r.tag }))}
        />
        <AiTeaser teaser={report.aiTeaser} />
      </Card>

      {report.benchmark ? (
        <Card style={styles.section}>
          <SectionTitle title="How you compare" />
          <MetricGrid metrics={report.benchmark} />
          {report.benchmarkNote ? (
            <Text style={[typography.sub, styles.benchmarkNote]}>{report.benchmarkNote}</Text>
          ) : null}
        </Card>
      ) : null}

      {report.themes ? (
        <Card style={styles.section}>
          <SectionTitle
            title="Private feedback, in themes"
            subtitle="Themes appear only once five or more separate notes agree; examples are paraphrased."
          />
          <FeedbackThemes themes={report.themes} />
        </Card>
      ) : null}

      {report.listingToday ? (
        <Card style={styles.section}>
          <SectionTitle title="Your listing today" />
          <KeyValueGrid
            items={[
              {
                label: 'Status',
                value: STATUS_LABEL[report.listingToday.status],
                valueColor: colors.rust,
              },
              { label: 'Self-reported profile', value: report.listingToday.selfReportedFields },
              { label: 'Confirmed-safe items', value: String(report.listingToday.confirmedItems) },
              { label: 'Open requests', value: String(report.listingToday.openRequests) },
            ]}
          />
          <Text style={typography.sub}>{report.listingToday.note}</Text>
        </Card>
      ) : null}

      {report.nextSteps ? (
        <Card style={styles.section}>
          <SectionTitle title="Three ways to convert this demand" />
          <StepList steps={report.nextSteps} />
        </Card>
      ) : null}

      {report.timeline ? (
        <Card style={styles.section}>
          <SectionTitle title="Your year on SafePlate" />
          <Timeline items={report.timeline} />
        </Card>
      ) : null}

      <View style={styles.section}>
        <OwnerSummaryCard summary={report.ownerSummary} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.pledge}>
          SafePlate never sells placement, ranking, or safety status. Verification comes only from
          diners. Every figure on this page aggregates at least five people; no individual diner is
          ever identifiable.
        </Text>
        <Text style={styles.footerMeta}>
          Report {report.reportCode} · Generated {report.generatedOn}
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  masthead: {
    borderBottomWidth: 2,
    borderBottomColor: colors.ink,
    paddingBottom: spacing.md,
    marginBottom: spacing.lg,
    gap: spacing.xs,
  },
  mastheadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  wordmark: {
    fontWeight: '800',
    fontSize: 13,
    color: colors.ink,
  },
  period: {
    fontFamily: 'monospace',
    fontSize: 11,
    color: colors.muted,
    textTransform: 'uppercase',
  },
  titleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  verifiedChip: {
    backgroundColor: colors.verdant,
    borderRadius: 999,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  verifiedChipLabel: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  reportSub: {
    marginTop: 2,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  section: {
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  benchmarkNote: {
    marginTop: spacing.xs,
  },
  footer: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  pledge: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.ink,
    lineHeight: 17,
  },
  footerMeta: {
    fontSize: 10,
    fontFamily: 'monospace',
    color: colors.muted,
  },
});
