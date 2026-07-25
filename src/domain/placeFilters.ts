import type { Place } from '@/types';

/** Landing-page quick filter, keyed off `place.research.gfKitchenStatus` —
 * never off computed `PlaceStatus`, since that would conflate "research
 * looks good" with "a celiac confirmed this" (PRD §1 design principle 1). */
export type GfFilter = 'all' | 'dedicated' | 'marked' | 'unresearched';

export const GF_FILTER_LABEL: Record<GfFilter, string> = {
  all: 'All',
  dedicated: 'Dedicated GF kitchen',
  marked: 'GF items marked',
  unresearched: 'Not yet researched',
};

export function matchesGfFilter(place: Place, filter: GfFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'unresearched') return !place.research;
  if (!place.research) return false;
  if (filter === 'dedicated') return place.research.gfKitchenStatus === 'dedicated_menu';
  if (filter === 'marked') {
    return (
      place.research.gfKitchenStatus === 'marked_items' ||
      place.research.gfKitchenStatus === 'some_options'
    );
  }
  return true;
}

export function matchesSearch(place: Place, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    place.name.toLowerCase().includes(q) ||
    place.cuisine.toLowerCase().includes(q) ||
    place.neighborhood.toLowerCase().includes(q)
  );
}

/**
 * `place.cuisine` is free text lifted straight from the source research
 * (e.g. "Italian (dedicated GF)", "French-Indonesian", "Ethiopian-Swedish
 * Seafood") — 50+ near-unique strings across the dataset, too granular to
 * be a usable filter on their own. This buckets them into a broad category
 * for browsing, the same style as `deriveArea` in nycSeedPlaces.ts: ordered
 * keyword matches, most specific first, so a fusion label like
 * "French-Italian" still lands somewhere sensible rather than in a catch-all.
 * It's a browsing aid, not a claim of culinary precision — order ties
 * (e.g. which cuisine "wins" a fusion label) are judgment calls, not facts.
 */
const CUISINE_CATEGORY_RULES: [RegExp, string][] = [
  [/italian|pizza/i, 'Italian'],
  [/french/i, 'French'],
  [/japanese|ramen|soba|sushi/i, 'Japanese'],
  [/korean/i, 'Korean'],
  [/chinese|szechuan/i, 'Chinese'],
  [/indonesian/i, 'Indonesian'],
  [/indian/i, 'Indian'],
  [/thai/i, 'Thai'],
  [/filipino/i, 'Filipino'],
  [/turkish/i, 'Turkish'],
  [/mexican|oaxacan/i, 'Mexican'],
  [/peruvian/i, 'Peruvian'],
  [/middle eastern/i, 'Middle Eastern'],
  [/greek/i, 'Greek'],
  [/mediterranean/i, 'Mediterranean'],
  [/brazilian/i, 'Brazilian'],
  [/asian|noodle/i, 'Asian'],
  [/fusion|global/i, 'Global / Fusion'],
  [/steakhouse/i, 'Steakhouse'],
  [/seafood/i, 'Seafood'],
  [/bakery|caf[eé]|bagel/i, 'Bakery & Café'],
  [/european/i, 'European'],
  [/american|tavern|pub|diner/i, 'American'],
];

export function deriveCuisineCategory(cuisine: string): string {
  const match = CUISINE_CATEGORY_RULES.find(([pattern]) => pattern.test(cuisine));
  return match ? match[1] : 'Other';
}

/** All cuisine categories present in `places`, alphabetical — for building
 * the landing-page filter row from whatever's actually in the data instead
 * of a hardcoded list that could drift out of sync. */
export function distinctCuisineCategories(places: Place[]): string[] {
  const categories = new Set(places.map((p) => deriveCuisineCategory(p.cuisine)));
  return [...categories].sort();
}

export type CuisineFilter = 'all' | string;

export function matchesCuisineFilter(place: Place, filter: CuisineFilter): boolean {
  return filter === 'all' || deriveCuisineCategory(place.cuisine) === filter;
}

export interface PlaceSection {
  title: string;
  data: Place[];
}

/** Groups places by `area`, ordering known areas first (per `areaOrder`) and
 * appending any unlisted area alphabetically after — so a new area never
 * silently disappears from the landing page if the fixed order list drifts
 * out of sync with the data. */
export function groupByArea(places: Place[], areaOrder: string[]): PlaceSection[] {
  const byArea = new Map<string, Place[]>();
  places.forEach((place) => {
    const list = byArea.get(place.area) ?? [];
    list.push(place);
    byArea.set(place.area, list);
  });

  const extraAreas = [...byArea.keys()].filter((area) => !areaOrder.includes(area)).sort();
  const orderedAreas = [...areaOrder, ...extraAreas];

  return orderedAreas
    .filter((area) => byArea.has(area))
    .map((area) => ({ title: area, data: byArea.get(area) as Place[] }));
}
