import { NYC_RESTAURANT_WEEK_RESTAURANTS } from './nycRestaurantWeekData.js';
import { NYC_GF_RESTAURANTS } from './nycGlutenFreeData.js';
import {
  NYC_RESTAURANT_DETAILS,
  NEIGHBORHOOD_CORRECTIONS,
  buildMapsUrl,
  type RestaurantDetail,
} from './nycRestaurantDetails';
import { DRAFT_CHECKLISTS } from './draftChecklists';
import type { GfKitchenStatus, GoogleReviewData, Place, ResearchSignal } from '@/types';

/**
 * Transforms the two hand-researched source files (nycRestaurantWeekData.js —
 * NYC Restaurant Week Summer 2026 — and nycGlutenFreeData.js — a curated GF
 * guide) into real `Place` seed records, address + Google Maps link attached.
 *
 * These arrive exactly like PRD §6's "OSM seeding": `confirmations: []`, so
 * `computeStatus` reads them as `unknown` regardless of how promising the
 * research looks — the research itself lives in `place.research`, kept
 * structurally separate from the trust-tier checklist so it can never be
 * mistaken for a celiac confirmation (PRD §1 design principle 1).
 */

interface RawGfOption {
  name: string;
  note: string | null;
}

interface RawReviewFinding {
  finding: string;
  tone: 'positive' | 'negative' | 'mixed';
}

interface RawRestaurantEntry {
  name: string;
  neighborhood: string;
  menuUrl?: string | null;
  category?: string;
  gfStatus: GfKitchenStatus;
  celiacVerdict: 'promising' | 'proceed_with_caution' | 'risky' | 'unknown';
  verdictReason: string;
  gfOptions: RawGfOption[];
  kitchenNotes: string | null;
  reviewFindings: RawReviewFinding[];
  questionsToAsk: string[];
}

const VERDICT_TO_SIGNAL: Record<RawRestaurantEntry['celiacVerdict'], ResearchSignal> = {
  promising: 'promising',
  proceed_with_caution: 'proceed-with-caution',
  risky: 'risky',
  unknown: 'unknown',
};

// Unicode "Combining Diacritical Marks" block, referenced by code point
// rather than a literal character class so the source file never has to
// carry invisible combining characters.
const COMBINING_MARKS_START = 0x0300;
const COMBINING_MARKS_END = 0x036f;

function stripDiacritics(input: string): string {
  return Array.from(input.normalize('NFD'))
    .filter((ch) => {
      const code = ch.codePointAt(0) ?? 0;
      return code < COMBINING_MARKS_START || code > COMBINING_MARKS_END;
    })
    .join('');
}

function slugify(name: string): string {
  return stripDiacritics(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-+|-+$)/g, '');
}

function deriveArea(neighborhood: string): string {
  const n = neighborhood.toLowerCase();
  if (/financial district|battery park|south street seaport|wall st|world trade/.test(n)) {
    return 'Financial District / Downtown';
  }
  if (/upper east side/.test(n)) return 'Upper East Side';
  if (/upper west side/.test(n)) return 'Upper West Side';
  if (/flatiron|gramercy|midtown|hell's kitchen|nomad/.test(n)) {
    return 'Flatiron / Gramercy / Midtown';
  }
  if (/village|chelsea|soho|nolita|noho|lower east side|\bles\b/.test(n)) {
    return 'Village / Chelsea / SoHo / LES';
  }
  if (
    /brooklyn|queens|williamsburg|park slope|prospect|gowanus|greenpoint|long island city|astoria/.test(
      n,
    )
  ) {
    return 'Brooklyn / Queens';
  }
  return 'Manhattan — Other';
}

/** `googleRating`/`googleReviewCount` are only ever both present or both
 * absent in NYC_RESTAURANT_DETAILS (see its header note on the 13
 * restaurants with no defensible number) — this just turns that pair into
 * the shaped `GoogleReviewData` the rest of the app expects. */
function toGoogleReviews(detail: RestaurantDetail): GoogleReviewData | undefined {
  if (detail.googleRating === undefined || detail.googleReviewCount === undefined) {
    return undefined;
  }
  return {
    rating: detail.googleRating,
    reviewCount: detail.googleReviewCount,
    foodQualityConcern: detail.foodQualityConcern,
    foodQualityNote: detail.foodQualityNote,
  };
}

function toPlace(raw: RawRestaurantEntry, sourceLabel: string): Place {
  const detail = NYC_RESTAURANT_DETAILS[raw.name];
  if (!detail) {
    throw new Error(`nycSeedPlaces: missing address/cuisine detail for "${raw.name}"`);
  }
  const neighborhood = NEIGHBORHOOD_CORRECTIONS[raw.name] ?? raw.neighborhood;
  const id = slugify(raw.name);

  return {
    id,
    name: raw.name,
    cuisine: detail.cuisine,
    neighborhood,
    area: raw.category ?? deriveArea(neighborhood),
    address: detail.address,
    mapsUrl: buildMapsUrl(raw.name, detail.address),
    menuUrl: raw.menuUrl ?? undefined,
    priceTier: detail.priceTier,
    claimed: false,
    confirmations: [],
    decayMonths: 9,
    // A handful of real places carry an ally-researched draft checklist,
    // restructured from their own research below — see draftChecklists.ts.
    // Still zero confirmations, so status stays `unknown` regardless.
    checklist: DRAFT_CHECKLISTS[id] ?? [],
    menuDepth: {
      confirmedSafeItems: 0,
      hasDedicatedMenu: raw.gfStatus === 'dedicated_menu',
    },
    research: {
      gfKitchenStatus: raw.gfStatus,
      signal: VERDICT_TO_SIGNAL[raw.celiacVerdict],
      summary: raw.verdictReason,
      gfOptions: raw.gfOptions,
      kitchenNotes: raw.kitchenNotes,
      reviewFindings: raw.reviewFindings,
      questionsToAsk: raw.questionsToAsk,
      sourceLabel,
    },
    googleReviews: toGoogleReviews(detail),
  };
}

const RESTAURANT_WEEK_SOURCE = 'NYC Restaurant Week Summer 2026 + gluten-free review research';
const GF_GUIDE_SOURCE = 'NYC gluten-free guide research';

export const NYC_SEED_PLACES: Place[] = [
  ...(NYC_RESTAURANT_WEEK_RESTAURANTS as RawRestaurantEntry[]).map((r) =>
    toPlace(r, RESTAURANT_WEEK_SOURCE),
  ),
  ...(NYC_GF_RESTAURANTS as RawRestaurantEntry[]).map((r) => toPlace(r, GF_GUIDE_SOURCE)),
];

/** All areas present, in a fixed display order for the landing page. */
export const AREA_ORDER = [
  'Flatiron / Gramercy / Midtown',
  'Village / Chelsea / SoHo / LES',
  'Financial District / Downtown',
  'Upper East Side',
  'Upper West Side',
  'Brooklyn / Queens',
  'Manhattan — Other',
];
