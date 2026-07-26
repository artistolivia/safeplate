import { colors } from '@/theme/colors';
import type { GfKitchenStatus, Place, PlaceStatus } from '@/types';

import { scoreFoodQualityConcern, scoreGoogleRating } from './googleReviews';
import { computeStatus, isCommunityVerified } from './status';

/**
 * THE CELIAC FIT SCORE — rating criteria
 * ========================================
 *
 * A single 0–100 number per place, meant to answer "how well does the
 * available evidence suggest this place fits a celiac diet?" It is a
 * SUMMARY OF EVIDENCE, not a safety rating: it never sets, overrides, or
 * substitutes for `PlaceStatus` (domain/status.ts), which stays the only
 * thing that decides whether a place renders as safe.
 *
 * Two separate, separately-tested guarantees keep evidence from masquerading
 * as confirmation, one for ORDERING and one for the SCORE ITSELF:
 *
 *   - Ordering: `trustRank` (below) sorts every list by confirmation tier
 *     BEFORE it ever looks at score, so no amount of research or reviews can
 *     outrank a real celiac confirmation in a landing-page listing. This is
 *     the guarantee that failed before `trustRank` existed — `sortByFitScore`
 *     ordered by raw score alone, so a high-scoring unconfirmed place could
 *     outrank a barely-confirmed one even though the "strong" band itself was
 *     unreachable.
 *   - Banding: within a tier, `MAX_UNCONFIRMED_SCORE` caps what an
 *     unconfirmed place's score can reach, below the "strong" band threshold
 *     (see `BAND_THRESHOLDS.STRONG`) — enforced as a tested invariant, not
 *     just a comment.
 *
 * Six components, each capped, summing to 100:
 *
 * 1. Confirmed trust — 0–40 points (the dominant weight, on purpose)
 *    Read straight off the computed safety status — the same status every
 *    other screen shows. Almost entirely backed by an actual celiac-role
 *    confirmation, with one narrow exception below. Capped so that a real
 *    confirmation is always the single largest component, and so that no
 *    combination of the other five components — plus the one small
 *    exception here — can ever reach the "strong" band without one. See
 *    `MAX_UNCONFIRMED_SCORE` and its test coverage for the enforced proof.
 *      community-verified  → 40
 *      verified (single)   → 28
 *      stale                → 12  (was confirmed once; treat as unconfirmed again)
 *      unknown, dedicated GF kitchen → 8  (see note below)
 *      unknown              →  0
 *      avoid                →  0, AND forces the place's total score to 0
 *                              (a reaction report must dominate, not just
 *                              this one component)
 *
 *    The `unknown` + dedicated-GF-kitchen case is a deliberate, narrow
 *    exception to "only a real confirmation scores here": a restaurant whose
 *    entire kitchen is built around zero gluten (not just a marked menu
 *    section) is structurally different from "research says it's probably
 *    fine," so it earns a small amount of trust before any celiac has
 *    confirmed it. Kept well below `stale` (12) on purpose — a lapsed real
 *    confirmation must still outweigh a purely structural inference, and a
 *    `risky` overall research signal withholds it entirely, same as the
 *    kitchen-signal and menu-depth components.
 *
 * 2. Kitchen setup signal — 0–15 points
 *    From `place.research.gfKitchenStatus` (menu review + GF/celiac guide
 *    findings): dedicated GF kitchen/menu → 15, marked items → 9, some
 *    options → 4, none found/unclear → 0. Capped at 2 whenever that same
 *    research's overall signal is flagged `risky` (a "marked GF" menu is
 *    worth nothing if diners report the marks aren't reliable). Places with
 *    no `research` but an ally-researched draft checklist entry get a flat 6.
 *
 * 3. GF-specific review sentiment — 0–8 points
 *    From `place.research.reviewFindings`' tone mix (celiac/GF-focused
 *    findings, not general dining reviews): all-positive → 8, a genuine mix
 *    → 4, concern-only → 2, no findings → 0.
 *
 * 4. Confirmed menu depth — 0–7 points
 *    From `place.menuDepth.confirmedSafeItems` — items actually confirmed
 *    safe, not mentioned in research. Always 0 for a freshly seeded place.
 *      0 → 0   ·   1–2 → 3   ·   3–5 → 5   ·   6+ → 7
 *    Exception: a place with `menuDepth.hasDedicatedMenu` (the kitchen is a
 *    dedicated GF operation) gets the full 7 outright, even with zero
 *    confirmed items — its entire menu is GF by definition, so "how many
 *    items are available" isn't really in question the way it is at a mixed
 *    kitchen. Same `risky`-signal cap as kitchen setup signal applies: a
 *    dedicated-menu claim is worth nothing if the overall research signal
 *    says diners can't rely on it.
 *
 * 5. Google rating, credibility-weighted — 0–18 points
 *    A place's general star rating is real signal (a well-loved kitchen is
 *    more likely to be a careful one) but it says nothing celiac-specific on
 *    its own, so it's capped below half the confirmed-trust component. The
 *    rating is scaled 0–18 by star count, then multiplied by a credibility
 *    factor from the review count (domain/googleReviews.ts): a 4.8 from 6
 *    reviews counts for much less than a 4.4 from 3,000. Missing data → 0,
 *    not penalized.
 *
 * 6. Food quality concern — 0–12 points
 *    Whether reviews raise a recurring *food quality* complaint specifically
 *    (taste, consistency, temperature — not service or price). This is a
 *    qualitative read (none/some/frequent), not a computed percentage — see
 *    `FoodQualityConcernLevel` in types/index.ts for why. No signal either
 *    way → 0, not a penalty: none noted → 12, some → 5, frequent → 0.
 *
 * The six components are also exported individually as `FIT_SCORE_CRITERIA`
 * so the UI can render this whole rubric instead of just linking to it.
 */

export type FitBand = 'avoid' | 'strong' | 'good' | 'promising' | 'minimal' | 'no-data';

export interface FitScoreBreakdown {
  confirmedTrust: number;
  kitchenSignal: number;
  reviewSentiment: number;
  menuDepth: number;
  googleRating: number;
  foodQuality: number;
}

export interface FitScoreResult {
  score: number;
  band: FitBand;
  breakdown: FitScoreBreakdown;
}

export const FIT_SCORE_CRITERIA: {
  key: keyof FitScoreBreakdown;
  label: string;
  maxPoints: number;
  description: string;
}[] = [
  {
    key: 'confirmedTrust',
    label: 'Confirmed trust',
    maxPoints: 40,
    description:
      'From the computed safety status — the same status shown as the trust pill everywhere else. Community-verified scores highest; zero confirmations scores zero here regardless of research, with one narrow exception — a dedicated GF kitchen earns a small amount of trust before any celiac has confirmed it, still well below even a lapsed real confirmation.',
  },
  {
    key: 'kitchenSignal',
    label: 'Kitchen setup signal',
    maxPoints: 15,
    description:
      'From research about the kitchen itself — a dedicated GF kitchen scores highest, marked menu items next. Capped near zero whenever that research is flagged risky, regardless of what the menu claims.',
  },
  {
    key: 'reviewSentiment',
    label: 'GF-specific review sentiment',
    maxPoints: 8,
    description:
      'From celiac/GF-focused findings in public reviews — all-positive scores highest, a mix of positive and cautionary scores moderately, cautionary-only scores low but non-zero, and no findings scores zero.',
  },
  {
    key: 'menuDepth',
    label: 'Confirmed menu depth',
    maxPoints: 7,
    description:
      'From the count of menu items actually confirmed safe, not just mentioned in research — except a dedicated GF kitchen, whose entire menu counts by definition and scores the full max even with zero items individually confirmed yet.',
  },
  {
    key: 'googleRating',
    label: 'Google rating (credibility-weighted)',
    maxPoints: 18,
    description:
      'The general star rating, scaled by how many reviews back it up — a high rating from a handful of reviews counts for much less than the same rating from thousands. Says nothing celiac-specific on its own, which is why it stays capped below half of confirmed trust.',
  },
  {
    key: 'foodQuality',
    label: 'Food quality concern',
    maxPoints: 12,
    description:
      'Whether reviews raise a recurring complaint about food quality specifically (taste, consistency, temperature) — not service or price. A qualitative read, not a computed percentage: no signal either way scores zero rather than being held against the place.',
  },
];

export const FIT_SCORE_MAX = FIT_SCORE_CRITERIA.reduce((sum, c) => sum + c.maxPoints, 0);

/** Confirmed trust for an `unknown`-status place with a dedicated GF kitchen
 * — see the class doc comment above for why this narrow exception exists.
 * Deliberately far below `stale` (12): a lapsed real confirmation must still
 * outweigh a purely structural inference from the kitchen setup alone. */
export const DEDICATED_KITCHEN_UNCONFIRMED_TRUST_POINTS = 8;

/** The highest score reachable with zero celiac confirmation — every
 * non-`confirmedTrust` component maxed out, plus the one narrow exception
 * where an unconfirmed dedicated-GF-kitchen place still earns a small amount
 * of confirmed trust (see `DEDICATED_KITCHEN_UNCONFIRMED_TRUST_POINTS`).
 * Exported (and covered by a test asserting it stays below the `strong`
 * band) so the core promise — "no amount of research or reviews can fake a
 * confirmed-safe place" — is an enforced invariant, not just a comment
 * someone can quietly break. */
export const MAX_UNCONFIRMED_SCORE =
  FIT_SCORE_CRITERIA.filter((c) => c.key !== 'confirmedTrust').reduce(
    (sum, c) => sum + c.maxPoints,
    0,
  ) + DEDICATED_KITCHEN_UNCONFIRMED_TRUST_POINTS;

/**
 * Band thresholds. `STRONG` is derived from `MAX_UNCONFIRMED_SCORE` (never
 * hardcoded alongside it) so the two can't silently drift apart the way a
 * literal "score >= 55" once did here — bumping any component's `maxPoints`
 * above automatically raises the bar an unconfirmed place would need to
 * clear, keeping "strong" reachable only with real confirmed trust involved.
 */
export const BAND_THRESHOLDS = {
  STRONG: MAX_UNCONFIRMED_SCORE + 1,
  GOOD: 25,
  PROMISING: 12,
} as const;

export const FIT_BAND_LABEL: Record<FitBand, string> = {
  avoid: 'Avoid — reaction reported',
  strong: 'Strong fit — celiac-confirmed',
  good: 'Encouraging signal',
  promising: 'Some signal, not yet confirmed',
  minimal: 'Very thin signal',
  'no-data': 'No signal yet',
};

export const FIT_BAND_COLOR: Record<FitBand, string> = {
  avoid: colors.avoid,
  strong: colors.verdant,
  good: colors.verdant,
  promising: colors.yolk,
  minimal: colors.rust,
  'no-data': colors.muted,
};

const KITCHEN_STATUS_POINTS: Record<GfKitchenStatus, number> = {
  dedicated_menu: 15,
  marked_items: 9,
  some_options: 4,
  none_found: 0,
  unclear: 0,
};

const RISKY_KITCHEN_SIGNAL_CAP = 2;
const ALLY_DRAFT_ONLY_POINTS = 6;
// Derived from FIT_SCORE_CRITERIA (not hardcoded a second time) so the two
// can never silently drift apart.
const GOOGLE_RATING_MAX_POINTS = FIT_SCORE_CRITERIA.find(
  (c) => c.key === 'googleRating',
)!.maxPoints;
const FOOD_QUALITY_MAX_POINTS = FIT_SCORE_CRITERIA.find((c) => c.key === 'foodQuality')!.maxPoints;
const MENU_DEPTH_MAX_POINTS = FIT_SCORE_CRITERIA.find((c) => c.key === 'menuDepth')!.maxPoints;

function scoreConfirmedTrust(
  place: Place,
  status: PlaceStatus,
  communityVerified: boolean,
): number {
  if (status === 'avoid') return 0;
  if (status === 'unknown') {
    const dedicatedKitchen = place.menuDepth.hasDedicatedMenu && place.research?.signal !== 'risky';
    return dedicatedKitchen ? DEDICATED_KITCHEN_UNCONFIRMED_TRUST_POINTS : 0;
  }
  if (status === 'stale') return 12;
  return communityVerified ? 40 : 28;
}

function scoreKitchenSignal(place: Place): number {
  const research = place.research;
  if (research) {
    const points = KITCHEN_STATUS_POINTS[research.gfKitchenStatus];
    return research.signal === 'risky' ? Math.min(RISKY_KITCHEN_SIGNAL_CAP, points) : points;
  }
  const hasAllyDraft = place.checklist.some((field) => field.tier === 'ally-researched');
  return hasAllyDraft ? ALLY_DRAFT_ONLY_POINTS : 0;
}

function scoreReviewSentiment(place: Place): number {
  const findings = place.research?.reviewFindings ?? [];
  if (findings.length === 0) return 0;
  const positive = findings.filter((f) => f.tone === 'positive').length;
  const concerns = findings.length - positive;
  if (positive > 0 && concerns === 0) return 8;
  if (positive > 0 && concerns > 0) return 4;
  return 2;
}

function scoreMenuDepth(place: Place): number {
  if (place.menuDepth.hasDedicatedMenu && place.research?.signal !== 'risky') {
    return MENU_DEPTH_MAX_POINTS;
  }
  const n = place.menuDepth.confirmedSafeItems;
  if (n <= 0) return 0;
  if (n <= 2) return 3;
  if (n <= 5) return 5;
  return MENU_DEPTH_MAX_POINTS;
}

function bandFor(score: number, status: PlaceStatus): FitBand {
  if (status === 'avoid') return 'avoid';
  if (score >= BAND_THRESHOLDS.STRONG) return 'strong';
  if (score >= BAND_THRESHOLDS.GOOD) return 'good';
  if (score >= BAND_THRESHOLDS.PROMISING) return 'promising';
  if (score > 0) return 'minimal';
  return 'no-data';
}

export function computeCeliacFitScore(
  place: Place,
  asOfIso: string = new Date().toISOString(),
): FitScoreResult {
  const status = computeStatus(place, asOfIso);
  const communityVerified = isCommunityVerified(place, asOfIso);

  const breakdown: FitScoreBreakdown = {
    confirmedTrust: scoreConfirmedTrust(place, status, communityVerified),
    kitchenSignal: scoreKitchenSignal(place),
    reviewSentiment: scoreReviewSentiment(place),
    menuDepth: scoreMenuDepth(place),
    googleRating: scoreGoogleRating(place.googleReviews, GOOGLE_RATING_MAX_POINTS),
    foodQuality: scoreFoodQualityConcern(place.googleReviews, FOOD_QUALITY_MAX_POINTS),
  };

  const rawScore =
    breakdown.confirmedTrust +
    breakdown.kitchenSignal +
    breakdown.reviewSentiment +
    breakdown.menuDepth +
    breakdown.googleRating +
    breakdown.foodQuality;
  // A reaction report freezes the whole picture, not just one component
  // (PRD §5: "reacted freezes... overriding decay and further confirmations").
  const score = status === 'avoid' ? 0 : rawScore;

  return { score, band: bandFor(score, status), breakdown };
}

/**
 * Trust rank — the PRIMARY sort key, above fit score.
 *
 * The fit score summarises *evidence*, and 30 of its 100 points measure
 * general restaurant quality with nothing celiac-specific about it. Sorting
 * by score alone let an unconfirmed place outrank a celiac-confirmed one —
 * the exact inversion MAX_UNCONFIRMED_SCORE was meant to prevent, escaping
 * through ordering instead of banding. Ranking by tier first makes
 * confirmation lexicographically dominant: score is only ever consulted
 * *within* a tier, so no reweighting can invert it.
 */
export type TrustRank = 0 | 1 | 2 | 3 | 4;

export function trustRank(place: Place, asOfIso: string): TrustRank {
  const status = computeStatus(place, asOfIso);
  if (status === 'avoid') return 0;
  if (status === 'unknown') return 1;
  if (status === 'stale') return 2;
  return isCommunityVerified(place, asOfIso) ? 4 : 3;
}

/** Sort key for landing-page ordering: trust tier first (see `trustRank`),
 * fit score descending only within a tier, ties broken alphabetically for a
 * stable, predictable order. `avoid` places land last by construction —
 * `trustRank` gives them tier 0 — so no separate special case is needed. */
export function sortByFitScore(places: Place[], asOfIso: string): Place[] {
  const withKeys = places.map((place) => ({
    place,
    rank: trustRank(place, asOfIso),
    score: computeCeliacFitScore(place, asOfIso).score,
  }));

  withKeys.sort((a, b) => {
    if (b.rank !== a.rank) return b.rank - a.rank;
    if (b.score !== a.score) return b.score - a.score;
    return a.place.name.localeCompare(b.place.name);
  });

  return withKeys.map((w) => w.place);
}
