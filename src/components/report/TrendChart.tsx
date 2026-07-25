import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/theme';
import type { DemandReport } from '@/types';

interface TrendChartProps {
  trend: DemandReport['trend'];
}

const CHART_HEIGHT = 110;

/** Bar chart of monthly wishing parties, or a dual wishing/visiting comparison
 * once a place has enough logged visits to plot the crossover (verified report). */
export function TrendChart({ trend }: TrendChartProps) {
  const hasVisiting = trend.some((t) => typeof t.visiting === 'number');
  const max = Math.max(...trend.map((t) => Math.max(t.wishing, t.visiting ?? 0)), 1);

  return (
    <View>
      {hasVisiting ? (
        <View style={styles.legend}>
          <LegendDot color={colors.yolk} label="Wishing parties" />
          <LegendDot color={colors.verdant} label="Parties logging safe visits" />
        </View>
      ) : null}
      <View style={styles.chart} accessibilityRole="image" accessibilityLabel="Monthly trend chart">
        {trend.map((point) => (
          <View key={point.label} style={styles.column}>
            <View style={styles.bars}>
              <Bar value={point.wishing} max={max} color={colors.yolk} muted={hasVisiting} />
              {hasVisiting ? (
                <Bar value={point.visiting ?? 0} max={max} color={colors.verdant} />
              ) : null}
            </View>
            <Text style={styles.value}>
              {point.wishing}
              {hasVisiting ? ` / ${point.visiting}` : ''}
            </Text>
            <Text style={styles.monthLabel}>{point.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function Bar({
  value,
  max,
  color,
  muted,
}: {
  value: number;
  max: number;
  color: string;
  muted?: boolean;
}) {
  const height = Math.max(4, (value / max) * CHART_HEIGHT);
  return (
    <View style={[styles.bar, { height, backgroundColor: color, opacity: muted ? 0.55 : 1 }]} />
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  legend: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 2,
  },
  legendLabel: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: colors.muted,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: CHART_HEIGHT + 36,
  },
  column: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
  },
  bars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
    height: CHART_HEIGHT,
  },
  bar: {
    width: 10,
    borderRadius: 2,
  },
  value: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: colors.muted,
  },
  monthLabel: {
    fontFamily: 'monospace',
    fontSize: 10,
    color: colors.muted,
    letterSpacing: 0.5,
  },
});
