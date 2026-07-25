import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { ScrollView, SectionList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FilterChip } from '@/components/FilterChip';
import { PlaceCard } from '@/components/PlaceCard';
import { useUser } from '@/context/UserContext';
import { APP_NOW } from '@/data/constants';
import { LANDING_AREA_ORDER, PLACES } from '@/data/places';
import { sortByFitScore } from '@/domain/celiacFitScore';
import {
  distinctCuisineCategories,
  GF_FILTER_LABEL,
  groupByArea,
  matchesCuisineFilter,
  matchesGfFilter,
  matchesSearch,
  type CuisineFilter,
  type GfFilter,
} from '@/domain/placeFilters';
import { colors, radius, spacing, typography } from '@/theme';
import type { Place } from '@/types';

const GF_FILTERS: GfFilter[] = ['all', 'dedicated', 'marked', 'unresearched'];

/** The circle's shared map, as a categorized, searchable list (PRD §7.1
 * "Shared map & lists" — Search Mode is list/table-first; a real build
 * layers MapLibre on top, per PRD §11). 76 places (70 real NYC restaurants +
 * 6 fictional demo places) need real organization, not one long scroll. */
export function HomeScreen() {
  const router = useRouter();
  const { currentUser } = useUser();
  const [query, setQuery] = useState('');
  const [gfFilter, setGfFilter] = useState<GfFilter>('all');
  const [cuisineFilter, setCuisineFilter] = useState<CuisineFilter>('all');

  // Built from whatever cuisines are actually in the data, not a hardcoded
  // list — a new cuisine added to the source data appears here automatically.
  const cuisineOptions = useMemo<CuisineFilter[]>(
    () => ['all', ...distinctCuisineCategories(PLACES)],
    [],
  );

  const sections = useMemo(() => {
    const filtered = PLACES.filter(
      (place) =>
        matchesSearch(place, query) &&
        matchesGfFilter(place, gfFilter) &&
        matchesCuisineFilter(place, cuisineFilter),
    );
    // Best celiac fit score first within each area, so the places most
    // worth reading about surface without scrolling past thinner ones.
    return groupByArea(filtered, LANDING_AREA_ORDER).map((section) => ({
      ...section,
      data: sortByFitScore(section.data, APP_NOW),
    }));
  }, [query, gfFilter, cuisineFilter]);

  const totalCount = sections.reduce((sum, s) => sum + s.data.length, 0);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <SectionList
        sections={sections}
        keyExtractor={(place) => place.id}
        stickySectionHeadersEnabled
        // 76 lightweight cards total — cheap enough to render upfront rather
        // than tune virtualization windowing for a list this size.
        initialNumToRender={PLACES.length * 2}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }: { item: Place }) => (
          <PlaceCard place={item} onPress={() => router.push(`/place/${item.id}`)} />
        )}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{section.title}</Text>
            <View style={styles.sectionHeaderCount}>
              <Text style={styles.sectionHeaderCountText}>{section.data.length}</Text>
            </View>
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={typography.eyebrow}>Signed in as {currentUser.name}</Text>
            <Text style={typography.title}>{totalCount} places</Text>
            <Text style={[typography.sub, styles.subtitle]}>
              Search Mode — every status is computed from confirmations and evidence, never
              self-declared.
            </Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search by name, cuisine, or neighborhood"
              placeholderTextColor={colors.muted}
              style={styles.search}
              testID="home-search"
            />
            <View style={styles.filterRow}>
              {GF_FILTERS.map((filter) => (
                <FilterChip
                  key={filter}
                  label={GF_FILTER_LABEL[filter]}
                  active={gfFilter === filter}
                  onPress={() => setGfFilter(filter)}
                  testID={`gf-filter-${filter}`}
                />
              ))}
            </View>
            <Text style={styles.cuisineLabel}>Cuisine</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cuisineRow}
            >
              {cuisineOptions.map((option) => (
                <FilterChip
                  key={option}
                  label={option === 'all' ? 'All cuisines' : option}
                  active={cuisineFilter === option}
                  onPress={() => setCuisineFilter(option)}
                  testID={`cuisine-filter-${option}`}
                />
              ))}
            </ScrollView>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>No places match your search and filter.</Text>
        }
        ListFooterComponent={
          <Text style={styles.footnote}>
            Personal-research framing: dining decisions remain yours. SafePlate surfaces evidence
            and confirmations — it never guarantees safety.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  subtitle: {
    marginBottom: spacing.sm,
  },
  search: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 14,
    color: colors.ink,
    backgroundColor: colors.white,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  cuisineLabel: {
    ...typography.eyebrow,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  cuisineRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingRight: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.paper,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
  },
  sectionHeaderText: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  // A filled pill directly beside the name, not a faint number pushed to
  // the far edge of the row — the count should be the first thing a reader
  // notices about a section, not something they have to go looking for.
  sectionHeaderCount: {
    minWidth: 22,
    alignItems: 'center',
    backgroundColor: colors.field,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.xs,
    paddingVertical: 1,
  },
  sectionHeaderCountText: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'monospace',
    color: colors.ink,
  },
  empty: {
    marginTop: spacing.xl,
    textAlign: 'center',
    color: colors.muted,
    fontSize: 13,
  },
  footnote: {
    marginTop: spacing.lg,
    fontSize: 11,
    color: colors.muted,
    lineHeight: 16,
  },
});
