import {
  deriveCuisineCategory,
  distinctCuisineCategories,
  GF_FILTER_LABEL,
  groupByArea,
  matchesCuisineFilter,
  matchesGfFilter,
  matchesSearch,
} from './placeFilters';
import type { Place } from '@/types';

function place(overrides: Partial<Place> = {}): Place {
  return {
    id: 'p',
    name: 'Test Place',
    cuisine: 'Test Cuisine',
    neighborhood: 'Test Neighborhood',
    area: 'Test Area',
    address: '1 Test St',
    mapsUrl: 'https://maps.example/',
    priceTier: 2,
    claimed: false,
    confirmations: [],
    decayMonths: 9,
    checklist: [],
    menuDepth: { confirmedSafeItems: 0, hasDedicatedMenu: false },
    ...overrides,
  };
}

describe('matchesGfFilter', () => {
  it('"all" matches everything, researched or not', () => {
    expect(matchesGfFilter(place(), 'all')).toBe(true);
    expect(matchesGfFilter(place({ research: undefined }), 'all')).toBe(true);
  });

  it('"unresearched" matches only places without research', () => {
    expect(matchesGfFilter(place({ research: undefined }), 'unresearched')).toBe(true);
    expect(
      matchesGfFilter(
        place({
          research: {
            gfKitchenStatus: 'dedicated_menu',
            signal: 'promising',
            summary: '',
            gfOptions: [],
            kitchenNotes: null,
            reviewFindings: [],
            questionsToAsk: [],
            sourceLabel: '',
          },
        }),
        'unresearched',
      ),
    ).toBe(false);
  });

  it('"dedicated" matches only dedicated_menu kitchens', () => {
    const dedicated = place({
      research: {
        gfKitchenStatus: 'dedicated_menu',
        signal: 'promising',
        summary: '',
        gfOptions: [],
        kitchenNotes: null,
        reviewFindings: [],
        questionsToAsk: [],
        sourceLabel: '',
      },
    });
    const markedOnly = place({
      research: { ...dedicated.research!, gfKitchenStatus: 'marked_items' },
    });
    expect(matchesGfFilter(dedicated, 'dedicated')).toBe(true);
    expect(matchesGfFilter(markedOnly, 'dedicated')).toBe(false);
    expect(matchesGfFilter(place({ research: undefined }), 'dedicated')).toBe(false);
  });

  it('"marked" matches marked_items and some_options', () => {
    const base = {
      signal: 'promising' as const,
      summary: '',
      gfOptions: [],
      kitchenNotes: null,
      reviewFindings: [],
      questionsToAsk: [],
      sourceLabel: '',
    };
    expect(
      matchesGfFilter(place({ research: { ...base, gfKitchenStatus: 'marked_items' } }), 'marked'),
    ).toBe(true);
    expect(
      matchesGfFilter(place({ research: { ...base, gfKitchenStatus: 'some_options' } }), 'marked'),
    ).toBe(true);
    expect(
      matchesGfFilter(place({ research: { ...base, gfKitchenStatus: 'none_found' } }), 'marked'),
    ).toBe(false);
  });

  it('has a label for every filter', () => {
    (Object.keys(GF_FILTER_LABEL) as (keyof typeof GF_FILTER_LABEL)[]).forEach((key) => {
      expect(GF_FILTER_LABEL[key].length).toBeGreaterThan(0);
    });
  });
});

describe('matchesSearch', () => {
  const p = place({
    name: 'Luna Ramen',
    cuisine: 'Ramen · Japanese',
    neighborhood: 'Elmwood District',
  });

  it('matches an empty query', () => {
    expect(matchesSearch(p, '')).toBe(true);
    expect(matchesSearch(p, '   ')).toBe(true);
  });

  it('matches by name, cuisine, or neighborhood, case-insensitively', () => {
    expect(matchesSearch(p, 'luna')).toBe(true);
    expect(matchesSearch(p, 'RAMEN')).toBe(true);
    expect(matchesSearch(p, 'elmwood')).toBe(true);
  });

  it('does not match unrelated text', () => {
    expect(matchesSearch(p, 'pizza')).toBe(false);
  });
});

describe('groupByArea', () => {
  it('groups places under their area, ordered per areaOrder', () => {
    const places = [
      place({ id: 'a', area: 'Zone B' }),
      place({ id: 'b', area: 'Zone A' }),
      place({ id: 'c', area: 'Zone B' }),
    ];
    const sections = groupByArea(places, ['Zone A', 'Zone B']);
    expect(sections.map((s) => s.title)).toEqual(['Zone A', 'Zone B']);
    expect(sections[0].data.map((p) => p.id)).toEqual(['b']);
    expect(sections[1].data.map((p) => p.id)).toEqual(['a', 'c']);
  });

  it('appends areas not present in areaOrder, sorted, after the known ones', () => {
    const places = [place({ id: 'a', area: 'Zeta' }), place({ id: 'b', area: 'Alpha Extra' })];
    const sections = groupByArea(places, ['Known']);
    expect(sections.map((s) => s.title)).toEqual(['Alpha Extra', 'Zeta']);
  });

  it('omits empty sections entirely', () => {
    const sections = groupByArea([place({ area: 'Zone A' })], ['Zone A', 'Zone B']);
    expect(sections.map((s) => s.title)).toEqual(['Zone A']);
  });

  it('returns an empty array for no places', () => {
    expect(groupByArea([], ['Zone A'])).toEqual([]);
  });
});

describe('deriveCuisineCategory', () => {
  it.each([
    ['Italian (dedicated GF)', 'Italian'],
    ['Neapolitan Pizza', 'Italian'],
    ['French Steakhouse', 'French'],
    ['Contemporary French', 'French'],
    ['Ramen · Japanese', 'Japanese'],
    ['Japanese (soba)', 'Japanese'],
    ['Korean Fried Chicken', 'Korean'],
    ['Szechuan Chinese', 'Chinese'],
    ['Chinese / Pan-Asian', 'Chinese'],
    ['Indonesian', 'Indonesian'],
    ['Indian', 'Indian'],
    ['Thai', 'Thai'],
    ['Filipino', 'Filipino'],
    ['Turkish', 'Turkish'],
    ['Oaxacan Mexican (dedicated GF)', 'Mexican'],
    ['Peruvian', 'Peruvian'],
    ['Middle Eastern', 'Middle Eastern'],
    ['Greek / Mediterranean', 'Greek'],
    ['Mediterranean', 'Mediterranean'],
    ['Brazilian (dedicated GF)', 'Brazilian'],
    ['Asian Noodles', 'Asian'],
    ['Global / Fusion', 'Global / Fusion'],
    ['Classic American Steakhouse', 'Steakhouse'],
    ['Seafood / American', 'Seafood'],
    ['Bakery / Bagels (dedicated GF)', 'Bakery & Café'],
    ['Cafe · Salads & Bowls', 'Bakery & Café'],
    ['Modern European', 'European'],
    ['Contemporary American', 'American'],
    ['American Tavern', 'American'],
    ['Gastropub', 'American'],
    ['Breakfast · Diner', 'American'],
  ])('categorizes "%s" as %s', (cuisine, expected) => {
    expect(deriveCuisineCategory(cuisine)).toBe(expected);
  });

  it('falls back to "Other" for a cuisine matching no keyword', () => {
    expect(deriveCuisineCategory('Zzyzx Cuisine')).toBe('Other');
  });
});

describe('distinctCuisineCategories', () => {
  it('returns the alphabetized set of categories present, with no duplicates', () => {
    const places = [
      { cuisine: 'Italian' } as Place,
      { cuisine: 'Italian (dedicated GF)' } as Place,
      { cuisine: 'French' } as Place,
      { cuisine: 'Thai' } as Place,
    ];
    expect(distinctCuisineCategories(places)).toEqual(['French', 'Italian', 'Thai']);
  });

  it('returns an empty array for no places', () => {
    expect(distinctCuisineCategories([])).toEqual([]);
  });
});

describe('matchesCuisineFilter', () => {
  const italian = place({ cuisine: 'Italian (dedicated GF)' });
  const thai = place({ cuisine: 'Thai' });

  it('"all" matches every cuisine', () => {
    expect(matchesCuisineFilter(italian, 'all')).toBe(true);
    expect(matchesCuisineFilter(thai, 'all')).toBe(true);
  });

  it('matches only places in the given category', () => {
    expect(matchesCuisineFilter(italian, 'Italian')).toBe(true);
    expect(matchesCuisineFilter(thai, 'Italian')).toBe(false);
    expect(matchesCuisineFilter(thai, 'Thai')).toBe(true);
  });
});
