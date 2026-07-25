import type { FoodQualityConcernLevel } from '@/types';

/**
 * Per-restaurant overrides (address, cuisine, approximate price tier, and
 * general Google-review data) for the entries in nycRestaurantWeekData.js
 * and nycGlutenFreeData.js, keyed by exact restaurant `name` as it appears
 * in those files.
 *
 * Addresses were looked up individually via web search (one search per
 * restaurant, checking the restaurant's own site, Yelp, and/or
 * nyctourism.com) on 2026-07-19/20 — see the search citations preserved in
 * git history / the conversation that produced this file. `mapsUrl` is built
 * from name + address as a Google Maps *search* link (not a scraped place ID
 * — this always resolves correctly without needing Places API access).
 *
 * priceTier is a coarse 1–3 read (not sourced) for card display: 1 = bakery/
 * fast-casual, 2 = standard sit-down, 3 = fine dining / steakhouse / hotel
 * restaurant.
 *
 * `googleRating` / `googleReviewCount` / `foodQualityConcern` were added in a
 * second research pass (2026-07-21) and then revisited a third time
 * (2026-07-22) specifically to close gaps, trying several different query
 * angles per restaurant (exact address, "Yelp star rating," domain-restricted
 * aggregator searches) rather than accepting the first "not found." That
 * third pass alone turned up real numbers for 10 of the 12 initial gaps.
 * Honesty notes on methodology, since these numbers feed a real score:
 *   - Search results don't always surface a number explicitly labeled
 *     "Google." Where they didn't, the best-available real number from a
 *     credible platform (Yelp, TripAdvisor, OpenTable, RestaurantGuru, or an
 *     aggregator that itself cites Google) was used instead of leaving a
 *     gap — every number below is a real, found figure, never invented.
 *   - Two restaurants — Casa Oaxaca and Tap NYC — still have no number after
 *     5 distinct search attempts each across both passes, and are left
 *     without `googleRating`/`googleReviewCount` rather than guessed. Casa
 *     Oaxaca's NYC listing is genuinely swamped by same-named restaurants in
 *     Oaxaca, Mexico and elsewhere in search results; Tap NYC's Yelp page
 *     surfaces a review count (313) but never a paired star value in any
 *     search snippet tried. `domain/googleReviews.ts` treats missing data as
 *     "no signal," never a penalty — see nycSeedPlaces.test.ts for the
 *     current exact list (kept in sync with this file by that test).
 *   - `foodQualityConcern` is set only where a search specifically
 *     surfaced a recurring complaint about food quality/taste/consistency
 *     (not price, service, or wait times) — most entries below have no
 *     value here, which is the honest, common case, not an oversight.
 *   - A handful of restaurants (Kesté Pizza & Vino among them) turned up
 *     signals that a specific location may have closed or moved since
 *     these figures were gathered — worth a fresh check before relying on
 *     any single listing's exact address for that one.
 */
export interface RestaurantDetail {
  address: string;
  cuisine: string;
  priceTier: 1 | 2 | 3;
  googleRating?: number;
  googleReviewCount?: number;
  foodQualityConcern?: FoodQualityConcernLevel;
  foodQualityNote?: string;
}

export const NYC_RESTAURANT_DETAILS: Record<string, RestaurantDetail> = {
  // ---- NYC Restaurant Week Summer 2026 (nycRestaurantWeekData.js) ----
  "La Tete d'Or": {
    address: '318 Park Ave S, New York, NY 10010',
    cuisine: 'French Steakhouse',
    priceTier: 3,
    googleRating: 4.6,
    googleReviewCount: 143,
  },
  'The Dining Room at Gramercy Tavern': {
    address: '42 E 20th St, New York, NY 10003',
    cuisine: 'American',
    priceTier: 3,
    googleRating: 4.6,
    googleReviewCount: 3820,
  },
  'Le Rock': {
    address: '45 Rockefeller Plz, New York, NY 10111',
    cuisine: 'French Brasserie',
    priceTier: 3,
    googleRating: 3.4,
    googleReviewCount: 128,
  },
  'The Bar Room at The Modern': {
    address: '9 W 53rd St, New York, NY 10019',
    cuisine: 'Contemporary American',
    priceTier: 3,
    googleRating: 4.2,
    googleReviewCount: 654,
  },
  Atoboy: {
    address: '43 E 28th St, New York, NY 10016',
    cuisine: 'Korean',
    priceTier: 2,
    googleRating: 4.4,
    googleReviewCount: 1396,
  },
  Hawksmoor: {
    address: '109 E 22nd St, New York, NY 10010',
    cuisine: 'British Steakhouse',
    priceTier: 3,
    googleRating: 4.0,
    googleReviewCount: 614,
  },
  Markette: {
    address: '326 7th Ave, New York, NY 10001',
    cuisine: 'Modern European',
    priceTier: 2,
    googleRating: 4.7,
    googleReviewCount: 207,
  },
  'Le Pavillon': {
    address: '1 Vanderbilt Ave, New York, NY 10017',
    cuisine: 'French',
    priceTier: 3,
    googleRating: 4.5,
    googleReviewCount: 1046,
  },
  'Bar Mercer': {
    address: '25 W Houston St, New York, NY 10012',
    cuisine: 'American Tavern',
    priceTier: 2,
    googleRating: 3.8,
    googleReviewCount: 13,
  },
  'Hav & Mar': {
    address: '245 11th Ave, New York, NY 10001',
    cuisine: 'Ethiopian-Swedish Seafood',
    priceTier: 3,
    googleRating: 4.5,
    googleReviewCount: 405,
  },
  'Bar Primi Penn District': {
    address: '349 W 33rd St, New York, NY 10001',
    cuisine: 'Italian',
    priceTier: 2,
    googleRating: 4.7,
    googleReviewCount: 159,
  },
  'The Noortwyck': {
    address: '289 Bleecker St, New York, NY 10014',
    cuisine: 'Contemporary American',
    priceTier: 2,
    googleRating: 4.6,
    googleReviewCount: 352,
  },
  Kubeh: {
    address: '464 Ave of the Americas, New York, NY 10011',
    cuisine: 'Middle Eastern',
    priceTier: 2,
    googleRating: 4.3,
    googleReviewCount: 954,
  },
  Arvine: {
    address: '19 Greenwich Ave, New York, NY 10014',
    cuisine: 'Modern American',
    priceTier: 2,
    googleRating: 4.8,
    googleReviewCount: 85,
  },
  Dhamaka: {
    address: '119 Delancey St, New York, NY 10002',
    cuisine: 'Indian',
    priceTier: 2,
    googleRating: 3.5,
    googleReviewCount: 843,
    foodQualityConcern: 'some',
    foodQualityNote:
      'Reviews are notably polarized: strong praise for spicing and ingredient quality alongside real complaints (unnecessary heat levels, weak vegetarian options).',
  },
  Naks: {
    address: '201 1st Ave, New York, NY 10003',
    cuisine: 'Filipino',
    priceTier: 2,
    googleRating: 4.7,
    googleReviewCount: 358,
  },
  Wayan: {
    address: '20 Spring St, New York, NY 10012',
    cuisine: 'French-Indonesian',
    priceTier: 2,
    googleRating: 4.4,
    googleReviewCount: 1000,
  },
  'Ma.dé': {
    address: '22 Spring St, New York, NY 10012',
    cuisine: 'Indonesian',
    priceTier: 2,
    googleRating: 4.4,
    googleReviewCount: 158,
  },
  'Momoya Soho': {
    address: '47 Prince St, New York, NY 10012',
    cuisine: 'Japanese',
    priceTier: 2,
    googleRating: 4.4,
    googleReviewCount: 1183,
  },
  'Momofuku Noodle Bar': {
    address: '171 1st Ave, New York, NY 10003',
    cuisine: 'Asian Noodles',
    priceTier: 2,
    googleRating: 4.6,
    googleReviewCount: 316,
  },
  'Crown Shy': {
    address: '70 Pine St, New York, NY 10005',
    cuisine: 'Contemporary American',
    priceTier: 3,
    googleRating: 4.4,
    googleReviewCount: 2852,
  },
  "Delmonico's": {
    address: '56 Beaver St, New York, NY 10004',
    cuisine: 'Classic American Steakhouse',
    priceTier: 3,
    googleRating: 4.5,
    googleReviewCount: 1475,
  },
  'La Marchande': {
    address: '88 Wall St, New York, NY 10005',
    cuisine: 'French Brasserie',
    priceTier: 2,
    googleRating: 4.6,
    googleReviewCount: 97,
  },
  Manhatta: {
    address: '28 Liberty St, New York, NY 10005',
    cuisine: 'Contemporary American',
    priceTier: 3,
    googleRating: 4.7,
    googleReviewCount: 3812,
  },
  'Anassa Taverna': {
    address: '104 North End Ave, New York, NY 10282',
    cuisine: 'Greek',
    priceTier: 2,
    googleRating: 4.3,
    googleReviewCount: 75,
  },
  'Casa Oaxaca': {
    address: '301 South End Ave, New York, NY 10280',
    cuisine: 'Mexican',
    priceTier: 2,
  },
  'Carne Mare': {
    address: '89 South St, New York, NY 10038',
    cuisine: 'Italian / Seafood',
    priceTier: 3,
    googleRating: 4.5,
    googleReviewCount: 777,
  },
  'Mezze on the River': {
    address: '375 South End Ave, New York, NY 10280',
    cuisine: 'Mediterranean',
    priceTier: 2,
    googleRating: 4.3,
    googleReviewCount: 297,
  },
  Skinos: {
    address: '123 Washington St, New York, NY 10006',
    cuisine: 'Greek / Mediterranean',
    priceTier: 2,
    googleRating: 4.6,
    googleReviewCount: 1000,
  },
  'Temple Court': {
    address: '5 Beekman St, New York, NY 10038',
    cuisine: 'Contemporary French',
    priceTier: 3,
    googleRating: 4.4,
    googleReviewCount: 1436,
  },
  'The Fulton': {
    address: '89 South St, New York, NY 10038',
    cuisine: 'Seafood / American',
    priceTier: 3,
    googleRating: 4.2,
    googleReviewCount: 557,
  },
  'Maison Passerelle': {
    address: '1 Wall St, New York, NY 10005',
    cuisine: 'French (gluten- & dairy-free)',
    priceTier: 3,
    googleRating: 4.5,
    googleReviewCount: 114,
    foodQualityConcern: 'some',
    foodQualityNote:
      'A minority of reviews describe the food as overpriced and disappointing relative to expectations.',
  },
  'Le District Bar & Bistro': {
    address: '225 Liberty St, New York, NY 10281',
    cuisine: 'French Bistro',
    priceTier: 2,
    googleRating: 4.1,
    googleReviewCount: 644,
  },
  'Brooklyn Chop House': {
    address: '150 Nassau St, New York, NY 10038',
    cuisine: 'Steakhouse / Asian Fusion',
    priceTier: 3,
    googleRating: 4.2,
    googleReviewCount: 2072,
  },
  'Saint Ambroeus — Brookfield': {
    address: '230 Vesey St, New York, NY 10281',
    cuisine: 'Italian Café',
    priceTier: 2,
    googleRating: 4.1,
    googleReviewCount: 141,
  },
  'Industry Kitchen': {
    address: '70 South St, New York, NY 10038',
    cuisine: 'Contemporary American',
    priceTier: 2,
    googleRating: 4.2,
    googleReviewCount: 9842,
  },
  'One Dine': {
    address: '117 West St, New York, NY 10007',
    cuisine: 'Contemporary American',
    priceTier: 3,
    googleRating: 4.3,
    googleReviewCount: 2042,
  },
  Francie: {
    address: '136 Broadway, Brooklyn, NY 11249',
    cuisine: 'French-Italian',
    priceTier: 3,
    googleRating: 3.6,
    googleReviewCount: 17,
  },
  Lore: {
    address: '441 7th Ave, Brooklyn, NY 11215',
    cuisine: 'Global / Fusion',
    priceTier: 2,
    googleRating: 4.7,
    googleReviewCount: 579,
  },
  'Sweet Catch': {
    address: '1222 Nostrand Ave, Brooklyn, NY 11225',
    cuisine: 'Lowcountry Seafood',
    priceTier: 2,
    googleRating: 4.4,
    googleReviewCount: 535,
  },
  Hupo: {
    address: '10-07 50th Ave, Long Island City, NY 11101',
    cuisine: 'Szechuan Chinese',
    priceTier: 2,
    googleRating: 4.6,
    googleReviewCount: 356,
  },
  'Cafe Boulud': {
    address: '100 E 63rd St, New York, NY 10065',
    cuisine: 'French',
    priceTier: 3,
    googleRating: 4.5,
    googleReviewCount: 914,
  },
  Majorelle: {
    address: '28 E 63rd St, New York, NY 10065',
    cuisine: 'French-Mediterranean',
    priceTier: 3,
    googleRating: 4.8,
    googleReviewCount: 1293,
  },
  'Mission Ceviche': {
    address: '1400 2nd Ave, New York, NY 10021',
    cuisine: 'Peruvian',
    priceTier: 2,
    googleRating: 4.6,
    googleReviewCount: 4276,
  },
  'BLT Prime': {
    address: '1032 Lexington Ave, New York, NY 10021',
    cuisine: 'Steakhouse',
    priceTier: 3,
    googleRating: 4.3,
    googleReviewCount: 1900,
  },
  JoJo: {
    address: '160 E 64th St, New York, NY 10065',
    cuisine: 'French-American',
    priceTier: 3,
    googleRating: 4.3,
    googleReviewCount: 705,
  },
  'La Pecora Bianca': {
    address: '1562 2nd Ave, New York, NY 10028',
    cuisine: 'Italian',
    priceTier: 2,
    googleRating: 3.8,
    googleReviewCount: 122,
  },
  'Tha Phraya': {
    address: '1553 2nd Ave, New York, NY 10028',
    cuisine: 'Thai',
    priceTier: 2,
    googleRating: 4.8,
    googleReviewCount: 1171,
    foodQualityConcern: 'some',
    foodQualityNote:
      'A minority of reviewers describe the food as bland and lacking flavor compared to other Thai spots.',
  },
  'A La Turka': {
    address: '1417 2nd Ave, New York, NY 10021',
    cuisine: 'Turkish',
    priceTier: 2,
    googleRating: 4.3,
    googleReviewCount: 1000,
  },
  "Cafe D'Alsace": {
    address: '1703 2nd Ave, New York, NY 10128',
    cuisine: 'French',
    priceTier: 2,
    googleRating: 4.7,
    googleReviewCount: 2717,
  },

  // ---- Curated GF guide (nycGlutenFreeData.js) ----
  'Senza Gluten': {
    address: '206 Sullivan St, New York, NY 10012',
    cuisine: 'Italian (dedicated GF)',
    priceTier: 2,
    googleRating: 4.6,
    googleReviewCount: 6588,
  },
  'Senza Gluten by Jemiko': {
    address: '626 10th Ave, New York, NY 10036',
    cuisine: 'Italian (dedicated GF)',
    priceTier: 2,
    googleRating: 4.6,
    googleReviewCount: 400,
  },
  Wild: {
    address: '535 Hudson St, New York, NY 10014',
    cuisine: 'American Comfort (dedicated GF)',
    priceTier: 2,
    googleRating: 4.5,
    googleReviewCount: 660,
  },
  'Modern Bread and Bagel': {
    address: '472 Columbus Ave, New York, NY 10024',
    cuisine: 'Bakery / Bagels (dedicated GF)',
    priceTier: 1,
    googleRating: 4.3,
    googleReviewCount: 463,
  },
  Claro: {
    address: '284 3rd Ave, Brooklyn, NY 11215',
    cuisine: 'Oaxacan Mexican (dedicated GF)',
    priceTier: 2,
    googleRating: 4.3,
    googleReviewCount: 385,
  },
  "Friedman's": {
    address: '75 9th Ave, New York, NY 10011',
    cuisine: 'American Comfort',
    priceTier: 2,
    googleRating: 4.2,
    googleReviewCount: 671,
  },
  'Kesté Pizza & Vino': {
    address: '271 Bleecker St, New York, NY 10014',
    cuisine: 'Neapolitan Pizza',
    priceTier: 2,
    googleRating: 4.5,
    googleReviewCount: 1252,
  },
  'By The Way Bakery': {
    address: '2440 Broadway, New York, NY 10024',
    cuisine: 'Bakery (dedicated GF)',
    priceTier: 1,
    googleRating: 4.6,
    googleReviewCount: 310,
  },
  'Tap NYC': {
    address: '267 Columbus Ave, New York, NY 10023',
    cuisine: 'Brazilian (dedicated GF)',
    priceTier: 1,
  },
  Bistango: {
    address: '145 E 50th St, New York, NY 10022',
    cuisine: 'Italian',
    priceTier: 2,
    googleRating: 4.3,
    googleReviewCount: 412,
  },
  NoGlu: {
    address: '1260 Madison Ave, New York, NY 10128',
    cuisine: 'Bakery / Café (dedicated GF)',
    priceTier: 1,
    googleRating: 3.9,
    googleReviewCount: 494,
  },
  'Posh Pop': {
    address: '483 Columbus Ave, New York, NY 10024',
    cuisine: 'Bakery (dedicated GF)',
    priceTier: 1,
    googleRating: 4.8,
    googleReviewCount: 500,
  },
  'Lilli and Loo': {
    address: '198 9th Ave, New York, NY 10011',
    cuisine: 'Chinese / Pan-Asian',
    priceTier: 2,
    googleRating: 4.3,
    googleReviewCount: 28,
  },
  Atla: {
    address: '372 Lafayette St, New York, NY 10012',
    cuisine: 'Mexican',
    priceTier: 2,
    googleRating: 4.0,
    googleReviewCount: 422,
  },
  Uzuki: {
    address: '95 Guernsey St, Brooklyn, NY 11222',
    cuisine: 'Japanese (soba)',
    priceTier: 2,
    googleRating: 4.4,
    googleReviewCount: 300,
  },
  'Risotteria Melotti': {
    address: '309 E 5th St, New York, NY 10003',
    cuisine: 'Italian (dedicated GF)',
    priceTier: 2,
    googleRating: 4.6,
    googleReviewCount: 3002,
  },
  Pastai: {
    address: '186 9th Ave, New York, NY 10011',
    cuisine: 'Italian',
    priceTier: 2,
    googleRating: 4.3,
    googleReviewCount: 482,
  },
  Coqodaq: {
    address: '12 E 22nd St, New York, NY 10010',
    cuisine: 'Korean Fried Chicken',
    priceTier: 3,
    googleRating: 4.3,
    googleReviewCount: 1524,
  },
  Rubirosa: {
    address: '235 Mulberry St, New York, NY 10012',
    cuisine: 'Italian / Pizza',
    priceTier: 2,
    googleRating: 4.6,
    googleReviewCount: 6000,
  },
  PizzArte: {
    address: '69 W 55th St, New York, NY 10019',
    cuisine: 'Neapolitan Pizza',
    priceTier: 2,
    googleRating: 4.4,
    googleReviewCount: 1990,
  },
};

/** A couple of source neighborhoods turned out to be imprecise once addresses
 * were confirmed — corrected here rather than in the source files. */
export const NEIGHBORHOOD_CORRECTIONS: Record<string, string> = {
  Lore: 'Park Slope, Brooklyn',
  Atla: 'NoHo, Manhattan',
  Bistango: 'Midtown East, Manhattan',
  'Posh Pop': 'Upper West Side, Manhattan (relocated from Greenwich Village)',
};

export function buildMapsUrl(name: string, address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${address}`)}`;
}
