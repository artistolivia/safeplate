import { buildMapsUrl } from './nycRestaurantDetails';
import { AREA_ORDER, NYC_SEED_PLACES } from './nycSeedPlaces';
import type { Place } from '@/types';

export const FICTIONAL_AREA = 'Elmwood Metro (fictional demo data)';

/** Landing-page section order: real NYC areas first, the fictional demo
 * metro last so it reads as a clearly separate "what a mature trust history
 * looks like" showcase rather than blending into real results. */
export const LANDING_AREA_ORDER = [...AREA_ORDER, FICTIONAL_AREA];

/**
 * Six fictional demo places covering every status + trust-tier combination
 * the app renders, so a reviewer can see the whole state space without
 * hunting, layered on top of 70 real NYC restaurants (NYC_SEED_PLACES) so the
 * app also has real, addressable content to browse:
 * - luna-ramen     → community-verified (2 corroborating celiac confirmations)
 * - copper-fig     → verified (single celiac confirmation, not yet corroborated)
 * - green-table    → unknown (ally-researched draft only, nothing confirmed)
 * - fonda-maiz     → stale (confirmation older than the 9-month decay window)
 * - bartletts-pub  → avoid (a confirmation carries `reacted: true`, frozen)
 * - sunrise-diner  → unknown (self-reported by the restaurant, zero diner confirmations)
 *
 * The 70 real restaurants all seed as `unknown`, exactly like PRD §6's OSM
 * seeding — none of them have been confirmed by an actual celiac user in
 * this app, no matter how promising their research summary reads. See
 * nycSeedPlaces.ts for that transform and PlaceResearch for why it's kept
 * structurally separate from the trust-tier checklist.
 */
const FICTIONAL_DEMO_PLACES: Place[] = [
  {
    id: 'luna-ramen',
    name: 'Luna Ramen',
    cuisine: 'Ramen · Japanese',
    neighborhood: 'Elmwood District',
    area: FICTIONAL_AREA,
    address: '214 Elm St, Elmwood District',
    mapsUrl: buildMapsUrl('Luna Ramen', '214 Elm St, Elmwood District'),
    priceTier: 2,
    claimed: true,
    decayMonths: 9,
    confirmations: [
      { userId: 'u-maya', date: '2026-09-14' },
      { userId: 'u-priya', date: '2026-11-20' },
      { userId: 'u-maya', date: '2027-02-22' },
    ],
    checklist: [
      {
        key: 'broth-base',
        label: 'Broth base',
        value: 'Tamari-based shoyu broth, no barley malt; dedicated GF stockpot',
        tier: 'community-verified',
        sourceUserId: 'u-maya',
        date: '2027-02-22',
      },
      {
        key: 'noodles',
        label: 'Noodles',
        value: 'Rice noodles, cooked in a separate dedicated pot',
        tier: 'community-verified',
        sourceUserId: 'u-priya',
        date: '2026-11-20',
      },
      {
        key: 'soy-sauce',
        label: 'Soy sauce alternative',
        value: 'Tamari available on request for every dish',
        tier: 'celiac-confirmed',
        sourceUserId: 'u-maya',
        date: '2026-09-14',
      },
      {
        key: 'staff-training',
        label: 'Staff trained on cross-contact',
        value: 'All kitchen staff completed protocol training, Aug 2026',
        tier: 'self-reported',
        sourceUserId: 'luna-ramen-team',
        date: '2026-07-15',
      },
    ],
    menuDepth: { confirmedSafeItems: 6, hasDedicatedMenu: true },
    googleReviews: { rating: 4.6, reviewCount: 1240, foodQualityConcern: 'none' },
  },
  {
    id: 'copper-fig',
    name: 'The Copper Fig',
    cuisine: 'New American',
    neighborhood: 'Elmwood District',
    area: FICTIONAL_AREA,
    address: '87 Copper Ave, Elmwood District',
    mapsUrl: buildMapsUrl('The Copper Fig', '87 Copper Ave, Elmwood District'),
    priceTier: 3,
    claimed: false,
    decayMonths: 9,
    confirmations: [{ userId: 'u-maya', date: '2027-01-10' }],
    checklist: [
      {
        key: 'fryer',
        label: 'Dedicated fryer',
        value: 'Yes, labeled GF fryer separate from breaded items',
        tier: 'celiac-confirmed',
        sourceUserId: 'u-maya',
        date: '2027-01-10',
      },
      {
        key: 'sauces',
        label: 'Sauce thickeners',
        value: 'Chef confirmed cornstarch, not roux, in pan sauces',
        tier: 'celiac-confirmed',
        sourceUserId: 'u-maya',
        date: '2027-01-10',
      },
    ],
    menuDepth: { confirmedSafeItems: 3, hasDedicatedMenu: false },
    googleReviews: { rating: 4.3, reviewCount: 310 },
  },
  {
    id: 'green-table',
    name: 'Green Table Cafe',
    cuisine: 'Cafe · Salads & Bowls',
    neighborhood: 'Harborview',
    area: FICTIONAL_AREA,
    address: '12 Harbor Walk, Harborview',
    mapsUrl: buildMapsUrl('Green Table Cafe', '12 Harbor Walk, Harborview'),
    priceTier: 1,
    claimed: false,
    decayMonths: 9,
    confirmations: [],
    checklist: [
      {
        key: 'gf-bread',
        label: 'GF bread source',
        value: 'Appears to be a certified GF bakery loaf — needs celiac confirmation',
        tier: 'ally-researched',
        sourceUserId: 'u-sam',
        date: '2027-03-01',
      },
      {
        key: 'shared-toaster',
        label: 'Shared toaster',
        value: 'Unclear — asked staff, got two different answers',
        tier: 'ally-researched',
        sourceUserId: 'u-jordan',
        date: '2027-03-05',
      },
    ],
    menuDepth: { confirmedSafeItems: 0, hasDedicatedMenu: false },
    googleReviews: {
      rating: 3.9,
      reviewCount: 85,
      foodQualityConcern: 'some',
      foodQualityNote:
        'A handful of reviewers describe the smoothie bowls as inconsistent visit to visit.',
    },
  },
  {
    id: 'fonda-maiz',
    name: 'Fonda Maíz',
    cuisine: 'Mexican',
    neighborhood: 'South Row',
    area: FICTIONAL_AREA,
    address: '501 South Row Blvd, South Row',
    mapsUrl: buildMapsUrl('Fonda Maíz', '501 South Row Blvd, South Row'),
    priceTier: 2,
    claimed: false,
    decayMonths: 9,
    confirmations: [{ userId: 'u-priya', date: '2026-03-01' }],
    checklist: [
      {
        key: 'corn-tortillas',
        label: 'Corn tortillas',
        value: '100% corn masa, made in-house, no shared griddle with flour',
        tier: 'celiac-confirmed',
        sourceUserId: 'u-priya',
        date: '2026-03-01',
      },
    ],
    menuDepth: { confirmedSafeItems: 4, hasDedicatedMenu: false },
    googleReviews: { rating: 4.1, reviewCount: 560, foodQualityConcern: 'none' },
  },
  {
    id: 'bartletts-pub',
    name: "Bartlett's Pub",
    cuisine: 'Gastropub',
    neighborhood: 'Elmwood District',
    area: FICTIONAL_AREA,
    address: '33 Bartlett Ln, Elmwood District',
    mapsUrl: buildMapsUrl("Bartlett's Pub", '33 Bartlett Ln, Elmwood District'),
    priceTier: 2,
    claimed: false,
    decayMonths: 9,
    confirmations: [{ userId: 'u-maya', date: '2026-06-01', reacted: true }],
    checklist: [
      {
        key: 'fryer-pub',
        label: 'Dedicated fryer',
        value: 'Shared fryer with breaded appetizers — reaction reported after visit',
        tier: 'celiac-confirmed',
        sourceUserId: 'u-maya',
        date: '2026-06-01',
      },
    ],
    menuDepth: { confirmedSafeItems: 0, hasDedicatedMenu: false },
    googleReviews: {
      rating: 3.4,
      reviewCount: 210,
      foodQualityConcern: 'frequent',
      foodQualityNote:
        'Multiple recent reviewers report inconsistent kitchen quality independent of the GF issue.',
    },
  },
  {
    id: 'sunrise-diner',
    name: 'Sunrise Diner',
    cuisine: 'Breakfast · Diner',
    neighborhood: 'Harborview',
    area: FICTIONAL_AREA,
    address: '9 Sunrise Ct, Harborview',
    mapsUrl: buildMapsUrl('Sunrise Diner', '9 Sunrise Ct, Harborview'),
    priceTier: 1,
    claimed: true,
    decayMonths: 9,
    confirmations: [],
    checklist: [
      {
        key: 'gf-pancakes',
        label: 'GF pancake mix',
        value: 'Self-reported: dedicated GF pancake mix and griddle zone',
        tier: 'self-reported',
        sourceUserId: 'sunrise-diner-team',
        date: '2027-02-01',
      },
    ],
    menuDepth: { confirmedSafeItems: 0, hasDedicatedMenu: false },
    googleReviews: { rating: 4.0, reviewCount: 45 },
  },
];

export const PLACES: Place[] = [...FICTIONAL_DEMO_PLACES, ...NYC_SEED_PLACES];

export function getPlaceById(id: string): Place | undefined {
  return PLACES.find((p) => p.id === id);
}
